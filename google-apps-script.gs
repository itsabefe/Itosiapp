// Paste into Extensions > Apps Script in your Google Sheet, then Deploy > New deployment > Web app.
const COLS = ['received_at','type','business_name','category','area','years_operating','contact_name','whatsapp','email','social_handle','channels','challenge','willing_to_pay','consent_given'];
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const d = JSON.parse(e.postData.contents);
  if (sheet.getLastRow() === 0) sheet.appendRow(COLS);
  sheet.appendRow(COLS.map(c => c === 'received_at' ? new Date() : String(d[c] || '').slice(0, 500)));
  return ContentService.createTextOutput(JSON.stringify({ result: 'success' })).setMimeType(ContentService.MimeType.JSON);
}
