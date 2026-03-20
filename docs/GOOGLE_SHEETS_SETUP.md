# Google Sheets integration (private)

Demo form submissions are sent to a Netlify Function, which forwards data to a **Google Apps Script Web App**. Your sheet stays private; only the script can write to it.

## 1. Create a Google Sheet

1. Create a new Google Sheet.
2. Add a first row (headers): `Name` | `Phone` | `Company` | `Role` | `Date`
3. Keep the sheet **private** (do not share publicly).

## 2. Apps Script Web App

1. In the sheet: **Extensions → Apps Script**.
2. Replace the script with:

```javascript
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    sheet.appendRow([
      data.name || '',
      data.phone || '',
      data.company || '',
      data.role || '',
      data.date || new Date().toISOString()
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. **Deploy → New deployment**:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone** (so Netlify’s server can call it; the sheet itself stays private)
4. Copy the **Web app URL** (e.g. `https://script.google.com/macros/s/.../exec`).

## 3. Netlify environment variable

1. Netlify dashboard → Your site → **Site configuration → Environment variables**.
2. Add:
   - **Key:** `GOOGLE_SHEETS_WEBHOOK_URL`
   - **Value:** the Web app URL from step 2.
3. Redeploy the site so the function picks up the variable.

After this, demo requests will be appended to your private Google Sheet.
