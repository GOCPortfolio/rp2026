/**
 * Prince Richard & Princess Precious | Royal Day — RSVP + QR entry-pass verification
 *
 * What this does
 *  1. doPost  : receives RSVPs from the website and appends a row to the "RSVPs" sheet.
 *               Attending guests arrive with a unique entry code (the QR code on the website encodes it).
 *  2. doGet   : the page a staff member sees when they scan a guest's QR code at the gate.
 *               It shows who the pass belongs to, how many guests it admits, and lets staff
 *               tap "Check in" (protected by the STAFF_PIN below). A second scan shows "Already checked in".
 *
 * IMPORTANT: after pasting this file you must set STAFF_PIN and then
 * Deploy > Manage deployments > (pencil) > Version: New version > Deploy.
 * The /exec URL stays the same.
 */

var SHEET_NAME = 'RSVPs';
var STAFF_PIN = 'CHANGE-ME';              // <-- choose a PIN (4+ characters) and give it only to gate staff
var CODE_RE = /^RP26-[A-HJKMNP-Z2-9]{8}$/; // must match codePrefix in script.js
var HEADERS = ['Timestamp', 'Entry code', 'Name', 'Phone', 'Attending', 'Guests', 'Message', 'Checked in', 'Checked-in at', 'Guests admitted'];
var COL = { TS: 1, CODE: 2, NAME: 3, PHONE: 4, ATT: 5, GUESTS: 6, MSG: 7, IN: 8, INAT: 9, ADM: 10 };

/* ---------------- helpers ---------------- */
function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#f1e3b5');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Stops spreadsheet formula injection: a leading = + - @ (or tab/CR) is neutralised.
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max || 200);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

// Phone numbers: keep exactly what the guest typed (leading zeros, a leading +).
function phone_(v) {
  var s = String(v == null ? '' : v).replace(/[^0-9+()\-\s]/g, '').trim().slice(0, 25);
  return s;
}

function newCode_() {
  var A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', out = '';
  for (var i = 0; i < 8; i++) out += A.charAt(Math.floor(Math.random() * A.length));
  return 'RP26-' + out;
}

function findRow_(sh, code) {
  var last = sh.getLastRow();
  if (last < 2) return 0;
  var vals = sh.getRange(2, COL.CODE, last - 1, 1).getValues();
  for (var i = 0; i < vals.length; i++) {
    if (String(vals[i][0]) === code) return i + 2;
  }
  return 0;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function esc_(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

/* ---------------- RSVP from the website ---------------- */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return json_({ ok: true });                 // honeypot filled: bot
    var name = clean_(d.name, 80);
    var phone = phone_(d.phone);
    if (!name || !phone) return json_({ ok: false, error: 'missing' });

    var accepting = d.attending === 'Joyfully accept';
    var guests = accepting ? Math.max(1, Math.min(10, parseInt(d.guests, 10) || 1)) : 0;
    var code = '';
    if (accepting) {
      code = String(d.code || '');
      if (!CODE_RE.test(code)) code = newCode_();
    }

    var sh = getSheet_();
    if (code && findRow_(sh, code)) return json_({ ok: true, duplicate: true });

    var row = sh.getLastRow() + 1;
    var rng = sh.getRange(row, 1, 1, HEADERS.length);
    rng.setNumberFormat('@');                                  // text, so leading zeros survive
    rng.setValues([[
      Utilities.formatDate(new Date(), 'Africa/Lagos', 'yyyy-MM-dd HH:mm:ss'),
      code, name, phone,
      accepting ? 'Joyfully accept' : 'Regretfully decline',
      String(guests), clean_(d.message, 400), '', '', ''
    ]]);
    return json_({ ok: true, code: code });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/* ---------------- gate verification (staff scans the QR) ---------------- */
function doGet(e) {
  var p = (e && e.parameter) || {};
  var url = ScriptApp.getService().getUrl();

  if (p.mode === 'summary') return summaryPage_(p, url);
  if (!p.code) return page_('RSVP service', '<p class="ok">The RSVP service is running.</p>', '#2b6b3a');

  var code = String(p.code).toUpperCase().trim();
  if (!CODE_RE.test(code)) return page_('Invalid pass', '<p class="big">NOT VALID</p><p>This code is not a valid entry pass.</p>', '#a3302b');

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = getSheet_();
    var r = findRow_(sh, code);
    if (!r) return page_('Pass not found', '<p class="big">NOT FOUND</p><p>No RSVP matches this pass.</p>', '#a3302b');

    var row = sh.getRange(r, 1, 1, HEADERS.length).getValues()[0];
    var name = row[COL.NAME - 1], guests = row[COL.GUESTS - 1], phone = row[COL.PHONE - 1];
    var checkedIn = String(row[COL.IN - 1]).toLowerCase() === 'yes';
    var info = '<p class="name">' + esc_(name) + '</p><p>Admits <b>' + esc_(guests) + '</b> guest' + (String(guests) === '1' ? '' : 's') +
      '</p><p class="sm">Phone on RSVP: ' + esc_(phone) + '<br>Code: ' + esc_(code) + '</p>';

    var pinSet = STAFF_PIN && STAFF_PIN !== 'CHANGE-ME';

    // Staff pressed "Check in"
    if (p.action === 'checkin') {
      if (!pinSet) return page_('Setup needed', '<p class="big">SET STAFF_PIN</p><p>Open the Apps Script and change STAFF_PIN first.</p>', '#a36b00');
      if (String(p.pin) !== STAFF_PIN) return page_('Wrong PIN', info + '<p class="big">WRONG PIN</p>' + form_(url, code, 'Try again'), '#a3302b');
      if (checkedIn) return page_('Already checked in', info + '<p class="big">ALREADY CHECKED IN</p><p>at ' + esc_(row[COL.INAT - 1]) + '</p>', '#a36b00');
      var now = Utilities.formatDate(new Date(), 'Africa/Lagos', 'yyyy-MM-dd HH:mm:ss');
      sh.getRange(r, COL.IN, 1, 3).setValues([['Yes', now, String(guests)]]);
      return page_('Checked in', info + '<p class="big">WELCOME!</p><p>Checked in at ' + esc_(now) + '</p>', '#2b6b3a');
    }

    // Just scanned
    if (String(row[COL.ATT - 1]) !== 'Joyfully accept') return page_('Not attending', info + '<p class="big">DECLINED</p>', '#a3302b');
    if (checkedIn) return page_('Already checked in', info + '<p class="big">ALREADY CHECKED IN</p><p>at ' + esc_(row[COL.INAT - 1]) + '</p>', '#a36b00');
    return page_('Valid pass', info + '<p class="big">VALID PASS</p>' + (pinSet ? form_(url, code, 'Check in') : '<p class="sm">Set STAFF_PIN in the script to enable check-in.</p>'), '#2b6b3a');
  } finally {
    lock.releaseLock();
  }
}

function form_(url, code, label) {
  return '<form method="get" action="' + esc_(url) + '" target="_top">' +
    '<input type="hidden" name="code" value="' + esc_(code) + '"><input type="hidden" name="action" value="checkin">' +
    '<input type="password" name="pin" placeholder="Staff PIN" autocomplete="off" required>' +
    '<button type="submit">' + esc_(label) + '</button></form>';
}

// Open  <exec URL>?mode=summary&pin=YOURPIN  to see headcounts at the gate.
function summaryPage_(p, url) {
  if (!STAFF_PIN || STAFF_PIN === 'CHANGE-ME' || String(p.pin) !== STAFF_PIN) {
    return page_('Summary', '<p>Enter the staff PIN.</p><form method="get" action="' + esc_(url) + '" target="_top"><input type="hidden" name="mode" value="summary"><input type="password" name="pin" placeholder="Staff PIN" required><button type="submit">Show</button></form>', '#444');
  }
  var sh = getSheet_(), last = sh.getLastRow(), rsvps = 0, accepted = 0, declined = 0, expected = 0, inParties = 0, inGuests = 0;
  if (last > 1) {
    var vals = sh.getRange(2, 1, last - 1, HEADERS.length).getValues();
    vals.forEach(function (r) {
      rsvps++;
      if (r[COL.ATT - 1] === 'Joyfully accept') { accepted++; expected += parseInt(r[COL.GUESTS - 1], 10) || 0; } else declined++;
      if (String(r[COL.IN - 1]).toLowerCase() === 'yes') { inParties++; inGuests += parseInt(r[COL.ADM - 1], 10) || 0; }
    });
  }
  return page_('Summary', '<p>RSVPs: <b>' + rsvps + '</b></p><p>Accepting: <b>' + accepted + '</b> (' + expected + ' guests)</p><p>Declined: <b>' + declined + '</b></p><p class="big">' + inGuests + ' in</p><p>' + inParties + ' of ' + accepted + ' parties checked in</p>', '#2b6b3a');
}

function page_(title, body, colour) {
  var html = '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><base target="_top">' +
    '<style>body{margin:0;font-family:Georgia,serif;background:' + colour + ';color:#fff;text-align:center;padding:28px 18px}' +
    '.card{background:#fff;color:#1d1a14;border-radius:14px;padding:24px 18px;max-width:420px;margin:18px auto;box-shadow:0 8px 30px rgba(0,0,0,.3)}' +
    '.big{font-size:30px;font-weight:700;letter-spacing:.06em;margin:14px 0;color:' + colour + '}.name{font-size:26px;font-weight:700;margin:6px 0}' +
    '.sm{font-size:14px;color:#555}.ok{font-size:20px}' +
    'input,button{font-size:18px;padding:12px;border-radius:8px;border:1.5px solid #999;margin:6px 0;width:100%;box-sizing:border-box}' +
    'button{background:' + colour + ';color:#fff;border:0;font-weight:700}</style></head><body>' +
    '<h2 style="margin:0">Prince Richard &amp; Princess Precious · Royal Day</h2><div class="card">' + body + '</div></body></html>';
  return HtmlService.createHtmlOutput(html).setTitle(title).addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
