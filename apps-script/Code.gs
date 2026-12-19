/**
 * Gabriel Rodriguez — free lead system for the portfolio contact form
 * Google Sheet + Apps Script. No GoHighLevel needed.
 *
 * What it does for every enquiry:
 *  1. Saves the lead to the "Leads" sheet (a mini CRM with a Status pipeline)
 *  2. Emails the lead an instant, personal-sounding reply
 *  3. Emails you a new-lead alert with everything they typed
 *  4. Day-2 follow-up: if Status is still "New" after 2 days, sends one friendly check-in
 *
 * Setup (about 10 minutes): see SETUP at the bottom of this file.
 */

const OWNER_EMAIL = 'gabriel.rodrigueztoto@gmail.com';
const OWNER_NAME = 'Gabriel Rodriguez';
const WHATSAPP = 'https://wa.me/639304969165';
const PORTFOLIO = 'https://gabrd.com/';
const SHEET_NAME = 'Leads';
const FOLLOW_UP_AFTER_DAYS = 2;

const HEADERS = ['Date', 'Name', 'Email', 'Business', 'Phone', 'Needs', 'Message', 'Source', 'Status', 'Follow-up sent', 'Notes'];
const STATUSES = ['New', 'Contacted', 'Call booked', 'Proposal sent', 'Won', 'Lost'];

/* ---------- receives the form ---------- */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return ok_();                                  // spam trap field was filled
    const email = String(p.email || '').trim();
    const name = clean_(p.name, 80) || 'there';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return ok_();  // ignore junk

    const sh = sheet_();
    sh.appendRow([new Date(), name, email, clean_(p.business, 120), clean_(p.phone, 40), clean_(p.needs, 200),
                  clean_(p.message, 3000), clean_(p.source, 60) || 'Portfolio website', 'New', '', '']);

    sendReply_(name, email, p);
    MailApp.sendEmail({
      to: OWNER_EMAIL,
      subject: 'New lead: ' + name + (p.business ? ' · ' + clean_(p.business, 80) : ''),
      body: ['Name: ' + name, 'Email: ' + email, 'Business: ' + (p.business || '-'), 'Phone: ' + (p.phone || '-'),
             'Needs: ' + (p.needs || '-'), '', 'Message:', clean_(p.message, 3000), '', 'Open the sheet: ' + SpreadsheetApp.getActive().getUrl()].join('\n'),
      replyTo: email
    });
    return ok_();
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return ContentService.createTextOutput('Lead system is running.'); }

/* ---------- instant reply to the lead ---------- */
function sendReply_(name, email, p) {
  const first = name.split(' ')[0];
  const needs = p.needs && p.needs !== 'Not specified' ? ' about <b>' + esc_(p.needs) + '</b>' : '';
  const html =
    '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#1b2333;max-width:560px">' +
    '<p>Hi ' + esc_(first) + ',</p>' +
    '<p>Thanks for reaching out' + needs + '. Your message came through, and this reply was sent automatically by the same kind of lead system I build for clients.</p>' +
    '<p>I\'ll read it properly and get back to you personally within 24 hours (Mon–Sat). If it\'s urgent, message me on WhatsApp:</p>' +
    '<p><a href="' + WHATSAPP + '" style="display:inline-block;background:#25d366;color:#04121a;padding:10px 18px;border-radius:99px;text-decoration:none;font-weight:bold">Chat on WhatsApp</a></p>' +
    '<p>Talk soon,<br><b>' + OWNER_NAME + '</b><br>GoHighLevel Specialist · Websites, funnels, CRM & automation<br>' +
    '<a href="' + PORTFOLIO + '">' + PORTFOLIO.replace(/^https?:\/\//, '') + '</a></p></div>';
  MailApp.sendEmail({ to: email, subject: 'Got your message, ' + first + ' ✓', htmlBody: html, name: OWNER_NAME, replyTo: OWNER_EMAIL });
}

/* ---------- day-2 follow-up (runs every few hours via trigger) ---------- */
function followUp() {
  const sh = sheet_(), rows = sh.getDataRange().getValues(), now = Date.now();
  for (let r = 1; r < rows.length; r++) {
    const [date, name, email, , , , , , status, sent] = rows[r];
    if (status !== 'New' || sent || !email) continue;
    if (now - new Date(date).getTime() < FOLLOW_UP_AFTER_DAYS * 864e5) continue;
    const first = String(name).split(' ')[0];
    MailApp.sendEmail({
      to: email, name: OWNER_NAME, replyTo: OWNER_EMAIL,
      subject: 'Quick follow-up, ' + first,
      htmlBody: '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#1b2333;max-width:560px">' +
        '<p>Hi ' + esc_(first) + ',</p><p>Just checking in on your message from a couple of days ago. Would a quick 20-minute call this week help? Reply with a time that suits you, or message me on <a href="' + WHATSAPP + '">WhatsApp</a>.</p>' +
        '<p>Thanks,<br><b>' + OWNER_NAME + '</b></p></div>'
    });
    sh.getRange(r + 1, 10).setValue(new Date());
  }
}

/* ---------- one-time setup: run this once from the editor ---------- */
function setup() {
  const sh = sheet_();
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#0a1029').setFontColor('#ffffff');
  sh.setFrozenRows(1);
  sh.getRange('I2:I').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  const rules = [['New', '#dbeafe'], ['Contacted', '#fef3c7'], ['Call booked', '#e0e7ff'], ['Proposal sent', '#fae8ff'], ['Won', '#d1fae5'], ['Lost', '#f3f4f6']]
    .map(([t, c]) => SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(t).setBackground(c).setRanges([sh.getRange('I2:I')]).build());
  sh.setConditionalFormatRules(rules);
  sh.setColumnWidth(7, 380);
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'followUp') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('followUp').timeBased().everyHours(6).create();
}

/* ---------- helpers ---------- */
function sheet_() { const ss = SpreadsheetApp.getActive(); return ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME); }
function clean_(v, max) { return String(v || '').replace(/^[=+\-@]/, "'$&").trim().slice(0, max); }   // blocks spreadsheet formula injection
function esc_(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function ok_() { return ContentService.createTextOutput('ok'); }

/*
 SETUP
 1. Create a new Google Sheet called "Portfolio Leads".
 2. Extensions → Apps Script. Delete the sample code and paste this whole file. Save.
 3. Choose the function "setup" in the toolbar and press Run. Allow the permissions it asks for
    (it needs your Sheet, Gmail sending and triggers). This builds the headers, Status dropdown and day-2 follow-up.
 4. Deploy → New deployment → type "Web app". Execute as: Me. Who has access: Anyone. Deploy.
 5. Copy the Web app URL (ends in /exec) and paste it into LEADS_URL in app.js.
 6. Test: send the form on your live site with your own second email. You should get the reply in under a minute
    and see a new row in the sheet.
 If you edit this code later: Deploy → Manage deployments → Edit → Version: New version, so the same URL updates.
 Free Gmail accounts can send about 100 emails a day through Apps Script, which is plenty for a portfolio.
*/
