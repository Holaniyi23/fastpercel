/**
 * FastPercel — Google Apps Script Web App backend.
 *
 * Receives JSON (sent as text/plain to avoid CORS preflight) and:
 *   - application : validates + Turnstile, saves resume to Drive, appends to
 *                   the "Applications" sheet, emails HR + applicant.
 *   - quote       : appends to "Quotes" sheet, emails HR.
 *   - contact     : appends to "Contacts" sheet, emails HR.
 *
 * Secrets / IDs live in Script Properties (never in code):
 *   HR_EMAIL, SHEET_ID, DRIVE_FOLDER_ID, TURNSTILE_SECRET
 *
 * See docs/GOOGLE_SETUP.md for setup and deployment.
 */

var PROPERTIES = {
  HR_EMAIL: 'HR_EMAIL',
  SHEET_ID: 'SHEET_ID',
  DRIVE_FOLDER_ID: 'DRIVE_FOLDER_ID',
  TURNSTILE_SECRET: 'TURNSTILE_SECRET',
};

var MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB decoded
var ALLOWED_RESUME_EXT = ['pdf', 'doc', 'docx'];
var ALLOWED_RESUME_MIME = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream',
];
var DUPLICATE_WINDOW_DAYS = 30;
var ALLOWED_WORK_ARRANGEMENTS = ['onsite', 'hybrid', 'remote'];

var HEADERS = {
  Applications: [
    'Reference ID', 'Timestamp', 'Position', 'Position Slug', 'First Name',
    'Last Name', 'Email', 'Phone', 'City', 'State', 'Country',
    'Work Authorization', 'Work Arrangement', 'Pay Range Shown', 'Experience', 'Availability',
    'Referral Source', 'Role Question Answer', 'LinkedIn URL', 'Cover Letter',
    'Resume Link', 'Status',
  ],
  Quotes: [
    'Reference ID', 'Timestamp', 'Pickup ZIP', 'Delivery ZIP', 'Weight',
    'Length', 'Width', 'Height', 'Speed', 'Packages', 'Add-ons', 'Estimate',
    'Email', 'Status',
  ],
  Contacts: [
    'Reference ID', 'Timestamp', 'Name', 'Email', 'Phone', 'Company',
    'Interest', 'Message', 'Status',
  ],
};

function doGet() {
  return json({ ok: true, message: 'FastPercel form endpoint' });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json({ ok: false, error: 'Missing request body.' });
    }
    var data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return json({ ok: false, error: 'Invalid JSON.' });
    }

    var type = String(data.type || '').toLowerCase();
    if (type === 'application') return handleApplication(data, e);
    if (type === 'quote') return handleQuote(data);
    if (type === 'contact') return handleContact(data);
    return json({ ok: false, error: 'Unknown form type.' });
  } catch (err) {
    // Never leak stack traces.
    return json({ ok: false, error: 'Something went wrong.' });
  }
}

/* ----------------------------- Handlers ----------------------------- */

function handleApplication(data, e) {
  // Honeypot: silently accept without storing.
  if (clean(data.website)) {
    return json({ ok: true, referenceId: 'FP-APP-0' });
  }

  var required = ['positionSlug', 'firstName', 'lastName', 'email', 'phone', 'city', 'state'];
  for (var i = 0; i < required.length; i++) {
    if (!clean(data[required[i]])) {
      return json({ ok: false, error: 'Missing required field: ' + required[i] });
    }
  }
  if (!isEmail(data.email)) return json({ ok: false, error: 'Invalid email.' });
  if (data.authorized !== 'yes' && data.authorized !== 'no') {
    return json({ ok: false, error: 'Work authorization is required.' });
  }
  if (data.consent !== true) {
    return json({ ok: false, error: 'Consent is required.' });
  }
  if (
    data.workArrangement &&
    ALLOWED_WORK_ARRANGEMENTS.indexOf(String(data.workArrangement).toLowerCase()) === -1
  ) {
    return json({ ok: false, error: 'Invalid work arrangement.' });
  }
  if (!verifyTurnstile(data.turnstileToken, e && e.parameter && e.parameter.remoteAddress)) {
    return json({ ok: false, error: 'Verification failed. Please try again.' });
  }

  var resume = data.resume;
  if (!resume || !resume.base64) {
    return json({ ok: false, error: 'Resume is required.' });
  }
  var ext = extension(resume.name);
  if (ALLOWED_RESUME_EXT.indexOf(ext) === -1) {
    return json({ ok: false, error: 'Resume must be PDF, DOC or DOCX.' });
  }
  var bytes = base64ByteLength(resume.base64);
  if (bytes > MAX_RESUME_BYTES) {
    return json({ ok: false, error: 'Resume must be 5 MB or smaller.' });
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var sheet = getSheet('Applications');

    // Duplicate protection: same email + position within 30 days.
    if (hasRecentDuplicate(sheet, data.email, data.positionSlug)) {
      return json({ ok: false, error: 'You already applied for this role in the last 30 days.' });
    }

    var referenceId = nextReference('Applications', 'APP');
    var resumeLink = '';
    try {
      resumeLink = saveResume(resume, referenceId);
    } catch (driveErr) {
      return json({ ok: false, error: 'Could not save resume. Please try again.' });
    }

    var positionTitle = clean(data.positionTitle) || clean(data.positionSlug);
    appendRow(sheet, [
      referenceId,
      nowIso(),
      safe(positionTitle),
      safe(data.positionSlug),
      safe(data.firstName),
      safe(data.lastName),
      safe(data.email),
      safe(data.phone),
      safe(data.city),
      safe(data.state),
      safe(data.country),
      safe(data.authorized),
      safe(data.workArrangement),
      safe(data.payRangeShown),
      safe(data.experience),
      safe(data.availability),
      safe(data.source),
      safe(data.roleQuestion),
      safe(data.portfolioUrl),
      safe(data.coverLetter),
      safe(resumeLink),
      'New',
    ]);

    var hrEmail = prop(PROPERTIES.HR_EMAIL);
    if (hrEmail) {
      sendMail(hrEmail, 'New application ' + referenceId + ' — ' + positionTitle,
        'New application ' + referenceId + '\nRole: ' + positionTitle +
        '\nApplicant: ' + clean(data.firstName) + ' ' + clean(data.lastName) +
        '\nEmail: ' + clean(data.email) + '\nPhone: ' + clean(data.phone) +
        '\nLocation: ' + clean(data.city) + ', ' + clean(data.state) +
        '\nWork arrangement: ' + clean(data.workArrangement) +
        '\nPay range shown: ' + clean(data.payRangeShown) +
        '\nExperience: ' + clean(data.experience) +
        '\n\nResume: ' + resumeLink +
        '\n\nCover letter:\n' + clean(data.coverLetter),
        clean(data.email));
    }
    if (isEmail(data.email)) {
      sendMail(clean(data.email), 'We received your application — ' + referenceId,
        'Hi ' + clean(data.firstName) + ',\n\nThanks for applying to FastPercel for the ' +
        positionTitle + ' role.\nYour reference is ' + referenceId +
        '.\nWork arrangement: ' + clean(data.workArrangement) +
        '\nPay range shown: ' + clean(data.payRangeShown) +
        '.\n\nOur recruiting team will review your application and contact you about next steps.\n\n' +
        'FastPercel never asks applicants for payment or sensitive personal information.',
        hrEmail || undefined);
    }

    return json({ ok: true, referenceId: referenceId });
  } finally {
    lock.releaseLock();
  }
}

function handleQuote(data) {
  if (clean(data.website)) return json({ ok: true, referenceId: 'FP-QTE-0' });

  if (!/^\d{5}$/.test(clean(data.pickupZip))) return json({ ok: false, error: 'Invalid pickup ZIP.' });
  if (!/^\d{5}$/.test(clean(data.deliveryZip))) return json({ ok: false, error: 'Invalid delivery ZIP.' });
  if (!(Number(data.weight) > 0)) return json({ ok: false, error: 'Invalid weight.' });
  if (!(Number(data.packages) >= 1)) return json({ ok: false, error: 'Invalid package count.' });
  if (!isEmail(data.email)) return json({ ok: false, error: 'Invalid email.' });
  if (!verifyTurnstile(data.turnstileToken)) return json({ ok: false, error: 'Verification failed.' });

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var sheet = getSheet('Quotes');
    var referenceId = nextReference('Quotes', 'QTE');
    appendRow(sheet, [
      referenceId, nowIso(), safe(data.pickupZip), safe(data.deliveryZip),
      safe(data.weight), safe(data.length), safe(data.width), safe(data.height),
      safe(data.speed), safe(data.packages), safe(data.addons), safe(data.estimate),
      safe(data.email), 'New',
    ]);
    var hrEmail = prop(PROPERTIES.HR_EMAIL);
    if (hrEmail) {
      sendMail(hrEmail, 'New quote request ' + referenceId,
        'Quote ' + referenceId + '\nFrom ' + clean(data.pickupZip) + ' to ' + clean(data.deliveryZip) +
        '\nWeight ' + clean(data.weight) + ' lb, ' + clean(data.packages) + ' package(s)' +
        '\nSpeed ' + clean(data.speed) + '\nEstimate $' + clean(data.estimate) +
        '\nEmail ' + clean(data.email), clean(data.email));
    }
    return json({ ok: true, referenceId: referenceId });
  } finally {
    lock.releaseLock();
  }
}

function handleContact(data) {
  if (clean(data.website)) return json({ ok: true, referenceId: 'FP-MSG-0' });

  if (!clean(data.name)) return json({ ok: false, error: 'Name is required.' });
  if (!isEmail(data.email)) return json({ ok: false, error: 'Invalid email.' });
  if (!clean(data.interest)) return json({ ok: false, error: 'Interest is required.' });
  if (!clean(data.message)) return json({ ok: false, error: 'Message is required.' });
  if (!verifyTurnstile(data.turnstileToken)) return json({ ok: false, error: 'Verification failed.' });

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var sheet = getSheet('Contacts');
    var referenceId = nextReference('Contacts', 'MSG');
    appendRow(sheet, [
      referenceId, nowIso(), safe(data.name), safe(data.email), safe(data.phone),
      safe(data.company), safe(data.interest), safe(data.message), 'New',
    ]);
    var hrEmail = prop(PROPERTIES.HR_EMAIL);
    if (hrEmail) {
      sendMail(hrEmail, 'New contact message ' + referenceId + ' (' + clean(data.interest) + ')',
        'Contact ' + referenceId + '\nName: ' + clean(data.name) +
        '\nEmail: ' + clean(data.email) + '\nPhone: ' + clean(data.phone) +
        '\nCompany: ' + clean(data.company) + '\nInterest: ' + clean(data.interest) +
        '\n\n' + clean(data.message), clean(data.email));
    }
    return json({ ok: true, referenceId: referenceId });
  } finally {
    lock.releaseLock();
  }
}

/* ----------------------------- Helpers ----------------------------- */

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function prop(key) {
  return PropertiesService.getScriptProperties().getProperty(key) || '';
}

function clean(value) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
}

function safe(value) {
  var v = clean(value);
  // Guard against spreadsheet formula injection.
  if (/^[=+\-@]/.test(v)) return "'" + v;
  return v;
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(value));
}

function extension(name) {
  var parts = clean(name).split('.');
  return parts.length > 1 ? parts.pop().toLowerCase() : '';
}

function base64ByteLength(b64) {
  var s = String(b64 || '');
  var padding = s.endsWith('==') ? 2 : s.endsWith('=') ? 1 : 0;
  return Math.floor((s.length * 3) / 4) - padding;
}

function nowIso() {
  return new Date().toISOString();
}

function verifyTurnstile(token, remoteIp) {
  var secret = prop(PROPERTIES.TURNSTILE_SECRET);
  if (!secret || !clean(token)) return false;
  try {
    var payload = { secret: secret, response: clean(token) };
    if (remoteIp) payload.remoteip = remoteIp;
    var res = UrlFetchApp.fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'post',
        payload: payload,
        muteHttpExceptions: true,
      }
    );
    var body = JSON.parse(res.getContentText());
    return body && body.success === true;
  } catch (err) {
    return false;
  }
}

function getSheet(name) {
  var ss = SpreadsheetApp.openById(prop(PROPERTIES.SHEET_ID));
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS[name]);
    sheet.setFrozenRows(1);
  } else {
    // Migrate existing sheets: append any missing headers without breaking data.
    var expected = HEADERS[name];
    var existing = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var missing = expected.filter(function (h) {
      return existing.indexOf(h) === -1;
    });
    if (missing.length > 0) {
      var lastCol = sheet.getLastColumn() + 1;
      sheet.getRange(1, lastCol, 1, missing.length).setValues([missing]);
    }
  }
  return sheet;
}

function appendRow(sheet, row) {
  sheet.appendRow(row);
}

function nextReference(sheetName, prefix) {
  var sheet = getSheet(sheetName);
  var count = Math.max(0, sheet.getLastRow() - 1); // minus header
  var year = new Date().getFullYear();
  var seq = ('000000' + (count + 1)).slice(-6);
  return 'FP-' + prefix + '-' + year + '-' + seq;
}

function hasRecentDuplicate(sheet, email, positionSlug) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;
  var values = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getValues();
  var threshold = new Date().getTime() - DUPLICATE_WINDOW_DAYS * 24 * 60 * 60 * 1000;
  var targetEmail = clean(email).toLowerCase();
  var targetSlug = clean(positionSlug);
  for (var i = 0; i < values.length; i++) {
    var row = values[i];
    var rowEmail = clean(row[6]).toLowerCase();
    var rowSlug = clean(row[3]);
    var rowTime = new Date(row[1]).getTime();
    if (rowEmail === targetEmail && rowSlug === targetSlug && rowTime >= threshold) {
      return true;
    }
  }
  return false;
}

function saveResume(resume, referenceId) {
  var folder = DriveApp.getFolderById(prop(PROPERTIES.DRIVE_FOLDER_ID));
  var ext = extension(resume.name) || 'pdf';
  var mime = ALLOWED_RESUME_MIME.indexOf(resume.mimeType) !== -1 ? resume.mimeType : 'application/octet-stream';
  var bytes = Utilities.base64Decode(resume.base64);
  var blob = Utilities.newBlob(bytes, mime, referenceId + '-' + Utilities.getUuid().slice(0, 8) + '.' + ext);
  var file = folder.createFile(blob);
  // The folder is already private; setSharing can throw on restricted/Workspace
  // Drive accounts, so treat it as best-effort and never block the save.
  try {
    file.setSharing(DriveApp.Access.PRIVATE);
  } catch (shareErr) {
    // ignore — file inherits the folder's private access
  }
  return file.getUrl();
}

function sendMail(to, subject, body, replyTo) {
  try {
    MailApp.sendEmail({ to: to, subject: subject, body: body, replyTo: replyTo || undefined });
  } catch (err) {
    // Email failures must not break the submission.
  }
}