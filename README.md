# Cricket Player Registration Management System

A complete responsive React application for cricket player registration and tournament administration.

## Features

- Multi-section player registration form with validation and duplicate prevention
- Automatic age and CR-prefixed Player ID generation
- Admin login and protected management routes
- Dashboard metrics, search, role/category filters, pagination
- View, edit, approve, reject and delete player records
- Excel export (`.xlsx`) and print-friendly player profiles
- Responsive cricket-themed green and navy interface
- Mock data mode for development, with a replaceable secure API service layer

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown by Vite (usually `http://localhost:5173`).

Admin demo login: use any valid email and a password of at least 4 characters.

## Production build

```bash
npm run build
npm run preview
```

## Vercel deployment

1. Import the repository in Vercel.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. `vercel.json` includes the SPA rewrite rule for React Router.

## Data storage

### Current behavior

Without configuration, `src/services/playerService.js` uses temporary in-memory mock data. Refreshing or restarting the app resets registrations.

### Google Sheets storage (recommended)

The supplied spreadsheet is:

https://docs.google.com/spreadsheets/d/1WpNKBRJMDO9G7pZibPZiL9mtPv7fJnVSDX4u5LYgrrY/edit

A ready-to-deploy backend is provided in `backend/google-apps-script/Code.gs`.

1. Open the spreadsheet.
2. Select **Extensions > Apps Script**.
3. Paste `Code.gs` into the editor and save.
4. Choose **Deploy > New deployment > Web app**.
5. Set **Execute as: Me** and **Who has access: Anyone**.
6. Copy the generated `/exec` URL.
7. Create `.env.local` in the project root:

```env
VITE_GOOGLE_SHEETS_API=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
```

8. Restart Vite. The dashboard will change to **API Connected**.

The Apps Script automatically creates a `Players` worksheet. It stores text fields in that sheet and uploads player photographs and documents to Google Drive with shareable read URLs. The spreadsheet ID is fixed in the script, so no Google API credentials need to be stored in React.

For public/admin security, the demo login is frontend-only. Restrict administrative actions with a real authentication system and token before production use.

### Alternative REST backend

Set `VITE_API_BASE_URL` for another secure API. The player service expects:

- `GET /players`
- `POST /players`
- `PUT /players/:id`
- `DELETE /players/:id`

Never place API keys or service-account credentials in React code.
