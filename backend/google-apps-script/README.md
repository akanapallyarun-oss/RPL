# Google Sheets Backend

This Apps Script writes player records to the linked Google Sheet and uploads submitted photographs/documents to Google Drive.

## Sheet

Spreadsheet: https://docs.google.com/spreadsheets/d/1WpNKBRJMDO9G7pZibPZiL9mtPv7fJnVSDX4u5LYgrrY/edit

## Deployment

1. Open the spreadsheet.
2. Select **Extensions > Apps Script**.
3. Delete the sample code and paste `Code.gs`.
4. Save the project as `Cricket Player Registration API`.
5. Select **Deploy > New deployment**.
6. Choose **Web app**.
7. Set **Execute as** to `Me` and **Who has access** to `Anyone`.
8. Deploy and copy the `/exec` Web app URL.

For production, use **Anyone** access only if the app can tolerate public access. A separate token or Google authentication is recommended to restrict admin actions.

## Configure React

Create `.env.local`:

```env
VITE_GOOGLE_SHEETS_API=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
```

Then restart `npm run dev` or rebuild for Vercel.

The backend uses the fixed spreadsheet ID and creates a `Players` tab automatically.
