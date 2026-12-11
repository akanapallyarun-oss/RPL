// Google Apps Script backend for the Cricket Player Registration app.
// 1. Open Extensions > Apps Script in your Google Sheet.
// 2. Paste this file, save, then Deploy > New deployment > Web app.
// 3. Set Execute as: Me; Who has access: Anyone.

const SPREADSHEET_ID = '1WpNKBRJMDO9G7pZibPZiL9mtPv7fJnVSDX4u5LYgrrY';
const SHEET_NAME = 'Players';

const HEADERS = [
  'id','firstName','surname','fullName','jerseyName','jerseyNumber','role','battingStyle','bowlingPreference','tShirtSize','contactNumber','email','paymentScreenshotUrl','playerPhotoUrl','additionalField1','additionalField2','confirmation','status','createdAt','updatedAt'
];

function getSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  } else {
    const existingHeaders = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
    if (existingHeaders.join('|') !== HEADERS.join('|')) {
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    }
  }
  return sheet;
}

function jsonOutput(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function parseRequest(e) {
  if (!e || !e.postData || !e.postData.contents) return null;
  return JSON.parse(e.postData.contents);
}

function saveFile(fileData, prefix) {
  if (!fileData || !fileData.base64) return '';
  const bytes = Utilities.base64Decode(fileData.base64);
  const blob = Utilities.newBlob(bytes, fileData.mimeType || 'application/octet-stream', fileData.name || prefix);
  const file = DriveApp.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return file.getUrl();
}

function getPlayers() {
  const sheet = getSheet();
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values.shift().map(String);
  return values.filter(row => row.some(v => v !== '')).map(row => {
    const player = {};
    headers.forEach((header, i) => player[header] = row[i] instanceof Date ? Utilities.formatDate(row[i], Session.getScriptTimeZone(), 'yyyy-MM-dd') : row[i]);
    return player;
  });
}

function nextPlayerId(players) {
  const max = players.reduce((highest, player) => {
    const number = Number(String(player.id || '').replace(/\D/g, ''));
    return Math.max(highest, number || 0);
  }, 0);
  return 'CR' + String(max + 1).padStart(3, '0');
}

function findRowById(sheet, id) {
  const values = sheet.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(id)) return i + 1;
  }
  return -1;
}

function rowFromPlayer(player) {
  return HEADERS.map(header => player[header] === undefined || player[header] === null ? '' : player[header]);
}

function doGet(e) {
  try {
    const path = (e.parameter.path || '').replace(/^\//, '').toLowerCase();
    if (path === 'players' || path === '') return jsonOutput({ success: true, data: getPlayers() });
    return jsonOutput({ success: false, error: 'Unknown endpoint' });
  } catch (error) {
    return jsonOutput({ success: false, error: error.message });
  }
}

function doPost(e) {
  try {
    const request = parseRequest(e);
    if (!request) throw new Error('Invalid request');

    const method = String(request.method || 'POST').toUpperCase();
    const path = String(request.path || '/players').replace(/^\//, '').toLowerCase();
    const sheet = getSheet();

    if (method === 'POST' && path === 'players') {
      const players = getPlayers();
      const payload = request.body || {};
      const duplicate = players.find(player =>
        (payload.contactNumber && String(player.contactNumber).replace(/\D/g, '').slice(-10) === String(payload.contactNumber).replace(/\D/g, '').slice(-10)) ||
        (payload.email && String(player.email || '').trim().toLowerCase() === String(payload.email).trim().toLowerCase()) ||
        (payload.jerseyNumber && String(player.jerseyNumber) === String(payload.jerseyNumber))
      );
      if (duplicate) throw new Error('A player with this email, contact number, or jersey number is already registered');

      const now = new Date().toISOString();
      const player = Object.assign({}, payload, {
        id: payload.id || nextPlayerId(players),
        fullName: [payload.firstName, payload.surname].filter(Boolean).join(' '),
        paymentScreenshotUrl: saveFile(payload.paymentScreenshot, 'payment-screenshot'),
        playerPhotoUrl: saveFile(payload.playerPhoto, 'player-photo'),
        confirmation: payload.confirmation ? 'Yes' : 'No',
        status: 'Pending',
        createdAt: now,
        updatedAt: now
      });

      sheet.appendRow(rowFromPlayer(player));
      return jsonOutput({ success: true, data: player });
    }

    const idMatch = path.match(/^players\/([^/]+)$/);
    if (idMatch) {
      const id = decodeURIComponent(idMatch[1]);
      const row = findRowById(sheet, id);
      if (row < 0) throw new Error('Player not found');

      if (method === 'PUT') {
        const players = getPlayers();
        const existing = players.find(player => String(player.id) === id);
        const payload = request.body || {};
        const duplicate = players.find(player => String(player.id) !== id &&
          ((payload.contactNumber && String(player.contactNumber).replace(/\D/g, '').slice(-10) === String(payload.contactNumber).replace(/\D/g, '').slice(-10)) ||
           (payload.email && String(player.email || '').trim().toLowerCase() === String(payload.email).trim().toLowerCase()) ||
           (payload.jerseyNumber && String(player.jerseyNumber) === String(payload.jerseyNumber)))
        );
        if (duplicate) throw new Error('Another player already uses this email, contact number, or jersey number');

        const updated = Object.assign({}, existing, payload, {
          id,
          fullName: [payload.firstName || existing.firstName, payload.surname || existing.surname].filter(Boolean).join(' '),
          updatedAt: new Date().toISOString()
        });
        sheet.getRange(row, 1, 1, HEADERS.length).setValues([rowFromPlayer(updated)]);
        return jsonOutput({ success: true, data: updated });
      }

      if (method === 'DELETE') {
        sheet.deleteRow(row);
        return jsonOutput({ success: true, data: null });
      }
    }

    throw new Error('Unknown endpoint or method');
  } catch (error) {
    return jsonOutput({ success: false, error: error.message });
  }
}
