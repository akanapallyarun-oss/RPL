
const PUBLIC_GOOGLE_SHEETS_API =
  'https://script.google.com/macros/s/AKfycbx5y8DhVn0bHBnKhGaM4-HYbC4ek3m49CwdAp2avnr8JNiJNDiLadDW4LyhdfktPqIvlw/exec';

const API_BASE_URL =
  import.meta.env.VITE_GOOGLE_SHEETS_API ||
  import.meta.env.VITE_API_BASE_URL ||
  PUBLIC_GOOGLE_SHEETS_API;

const REQUEST_TIMEOUT_MS = 120000;

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const result = String(reader.result || '');

      resolve({
        name: file.name,
        mimeType: file.type || 'application/octet-stream',
        base64: result.split(',')[1] || ''
      });
    };

    reader.onerror = () => {
      reject(reader.error || new Error('File reading failed'));
    };

    reader.onabort = () => {
      reject(new Error('File reading cancelled'));
    };

    reader.readAsDataURL(file);
  });
}

async function serializeBody(body) {
  const entries = await Promise.all(
    Object.entries(body || {}).map(async ([key, value]) => {
      if (typeof File !== 'undefined' && value instanceof File) {
        return [key, await readFile(value)];
      }

      return [key, value];
    })
  );

  return Object.fromEntries(entries);
}

async function request(method, path, body) {
  if (!API_BASE_URL) {
    throw new Error('BACKEND_NOT_CONFIGURED');
  }

  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    let response;

    if (method === 'GET') {
      response = await fetch(
        `${API_BASE_URL}?path=${encodeURIComponent(path)}`,
        {
          signal: controller.signal
        }
      );
    } else {
      const serializedBody = await serializeBody(body);

      response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify({
          method,
          path,
          body: serializedBody
        }),
        signal: controller.signal
      });
    }

    if (!response.ok) {
      throw new Error(
        `Google Sheets request failed (${response.status})`
      );
    }

    const contentType =
      response.headers.get('content-type') || '';

    const text = await response.text();

    if (
      !contentType.includes('application/json') &&
      /<!doctype html|<html/i.test(text)
    ) {
      throw new Error(
        'Google Apps Script requires sign-in or public access. ' +
        'Check deployment permissions.'
      );
    }

    let payload;

    try {
      payload = JSON.parse(text);
    } catch {
      throw new Error(
        'Google Sheets returned an invalid response.'
      );
    }

    if (!payload.success) {
      throw new Error(
        payload.error || 'Google Sheets request failed'
      );
    }

    return payload.data;

  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(
        'Request timed out after 120 seconds. ' +
        'Please check registration status before retrying.'
      );
    }

    throw error;

  } finally {
    clearTimeout(timeoutId);
  }
}

export const api = {
  configured: Boolean(API_BASE_URL),

  get: (path) => request('GET', path),

  post: (path, body) => request('POST', path, body),

  put: (path, body) => request('PUT', path, body),

  delete: (path) => request('DELETE', path)
};
