const PUBLIC_GOOGLE_SHEETS_API = 'https://script.google.com/macros/s/AKfycbx5y8DhVn0bHBnKhGaM4-HYbC4ek3m49CwdAp2avnr8JNiJNDiLadDW4LyhdfktPqIvlw/exec';
const API_BASE_URL = import.meta.env.VITE_GOOGLE_SHEETS_API || import.meta.env.VITE_API_BASE_URL || PUBLIC_GOOGLE_SHEETS_API;

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({
      name: file.name,
      mimeType: file.type,
      base64: String(reader.result).split(',')[1] || ''
    });
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function serializeBody(body) {
  const result = {};
  for (const [key, value] of Object.entries(body || {})) {
    if (value instanceof File) result[key] = await readFile(value);
    else result[key] = value;
  }
  return result;
}

async function request(method, path, body) {
  if (!API_BASE_URL) throw new Error('BACKEND_NOT_CONFIGURED');

  let response;
  if (method === 'GET') {
    response = await fetch(`${API_BASE_URL}?path=${encodeURIComponent(path)}`);
  } else {
    const serializedBody = await serializeBody(body);
    response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ method, path, body: serializedBody })
    });
  }

  if (!response.ok) throw new Error(`Google Sheets request failed (${response.status})`);
  const contentType = response.headers.get('content-type') || '';
  const text = await response.text();
  if (!contentType.includes('application/json') && text.includes('<!doctype html')) {
    throw new Error('The Google Apps Script deployment is private or requires sign-in. Redeploy it with “Who has access: Anyone”.');
  }
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    throw new Error('The Google Sheets endpoint returned an invalid response. Redeploy the Apps Script Web App.');
  }
  if (!payload.success) throw new Error(payload.error || 'Google Sheets request failed');
  return payload.data;
}

export const api = {
  configured: Boolean(API_BASE_URL),
  get: (path) => request('GET', path),
  post: (path, body) => request('POST', path, body),
  put: (path, body) => request('PUT', path, body),
  delete: (path) => request('DELETE', path)
};
