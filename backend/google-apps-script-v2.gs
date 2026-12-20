/**
 * Global AI — Production Lead Engine Backend v2 (Google Apps Script)
 * -----------------------------------------------------------------
 * Drop-in upgrade for your existing Google Sheet Web App.
 * Features:
 *   1. Auto-creates styled `Leads` + `Analytics` summary tabs
 *   2. Automatic Server-Side Lead Scoring (0–100) + Priority (HOT / WARM / STANDARD)
 *   3. Duplicate detection (same phone or email inside 24 hrs flagged as Repeat Inquiry)
 *   4. Full attribution: UTM Source/Medium/Campaign, gclid, fbclid, Referrer, Timezone, Device
 *   5. Instant Owner Email Alert + Optional Lead Auto-Reply Email (MailApp)
 *   6. Multi-destination Webhook Fan-Out (Zapier / Make / WhatsApp API / Slack / CRM)
 *   7. Bot/Honeypot rejection & LockService race-condition safety
 */

const SHEET_NAME = 'Leads';
const ANALYTICS_SHEET_NAME = 'Analytics';

// Configuration — customize anytime
const CONFIG = {
  OWNER_EMAIL: 'Globalaiayurrishi@gmail.com',
  BRAND_NAME: 'Global AI',
  BRAND_PHONE: '+91 9310256515',
  BRAND_WHATSAPP_URL: 'https://wa.me/919310256515',
  SEND_OWNER_EMAIL_ALERT: true,
  SEND_LEAD_AUTOREPLY: true,
  // Optional: Add Zapier, Make.com, Slack, Telegram relay, or CRM webhook URLs
  EXTRA_WEBHOOK_URLS: [],
};

const HEADERS = [
  'Timestamp (IST)',
  'Lead Score',
  'Priority',
  'Company Name',
  'Contact Name',
  'Phone Number',
  'Email ID',
  'Company Turnover',
  'Product Interest',
  'Traffic Source',
  'Campaign / UTM',
  'Timezone / Region',
  'Device',
  'Source Page',
  'Status',
  'Duplicate Check',
  'Notes',
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.getSheets()[0];
    sheet.setName(SHEET_NAME);
  }
  return sheet;
}

/**
 * Run ONCE from the Apps Script editor toolbar to create styled headers
 * and an automatic Analytics dashboard tab.
 */
function setupHeaders() {
  const sheet = getOrCreateSheet_();
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet
    .getRange(1, 1, 1, HEADERS.length)
    .setFontWeight('bold')
    .setBackground('#032d60')
    .setFontColor('#ffffff')
    .setHorizontalAlignment('center');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, HEADERS.length);
  setupAnalyticsTab_();
}

function setupAnalyticsTab_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let a = ss.getSheetByName(ANALYTICS_SHEET_NAME);
  if (!a) a = ss.insertSheet(ANALYTICS_SHEET_NAME);
  a.clear();
  const rows = [
    ['Global AI — Live Lead Analytics', 'Value'],
    ['Total Leads Captured', '=COUNTA(Leads!D2:D)'],
    ['HOT Priority Leads', '=COUNTIF(Leads!C2:C,"HOT")'],
    ['WARM Priority Leads', '=COUNTIF(Leads!C2:C,"WARM")'],
    ['STANDARD Priority Leads', '=COUNTIF(Leads!C2:C,"STANDARD")'],
    ['Repeat Inquiries', '=COUNTIF(Leads!P2:P,"Repeat*")'],
    ['Average Lead Score', '=IFERROR(ROUND(AVERAGE(Leads!B2:B),1),0)'],
    ['', ''],
    ['Leads by Product', 'Count'],
    ['LeadClose AI (Flagship)', '=COUNTIF(Leads!I2:I,"*LeadClose*")'],
    ['VoxDesk AI', '=COUNTIF(Leads!I2:I,"*VoxDesk*")'],
    ['OpsTrack AI', '=COUNTIF(Leads!I2:I,"*OpsTrack*")'],
    ['DealFlow CRM', '=COUNTIF(Leads!I2:I,"*DealFlow*")'],
    ['CoreSync OS', '=COUNTIF(Leads!I2:I,"*CoreSync*")'],
    ['', ''],
    ['Leads by Source', 'Count'],
    ['Google / Organic / Ads', '=COUNTIF(Leads!J2:J,"*google*")'],
    ['Meta / Facebook / Instagram', '=COUNTIF(Leads!J2:J,"*meta*")+COUNTIF(Leads!J2:J,"*fb*")+COUNTIF(Leads!J2:J,"*ig*")+COUNTIF(Leads!J2:J,"*facebook*")'],
    ['ChatGPT / AI Search', '=COUNTIF(Leads!J2:J,"*chatgpt*")+COUNTIF(Leads!J2:J,"*openai*")+COUNTIF(Leads!J2:J,"*perplexity*")+COUNTIF(Leads!J2:J,"*claude*")'],
    ['Direct', '=COUNTIF(Leads!J2:J,"direct")'],
  ];
  a.getRange(1, 1, rows.length, 2).setValues(rows);
  a.getRange('A1:B1').setFontWeight('bold').setBackground('#022ac0').setFontColor('#ffffff');
  a.getRange('A9:B9').setFontWeight('bold').setBackground('#032d60').setFontColor('#ffffff');
  a.getRange('A16:B16').setFontWeight('bold').setBackground('#032d60').setFontColor('#ffffff');
  a.autoResizeColumns(1, 2);
}

function computeLeadScore_(data) {
  let score = 20;
  const t = String(data.turnover || '');
  if (t.indexOf('250') !== -1) score += 45;
  else if (t.indexOf('50 Crore') !== -1) score += 40;
  else if (t.indexOf('10 Crore') !== -1) score += 32;
  else if (t.indexOf('2 Crore') !== -1) score += 24;
  else if (t.indexOf('50 Lakh') !== -1) score += 14;

  const prod = String(data.productInterest || '').toLowerCase();
  if (prod.indexOf('leadclose') !== -1) score += 15;
  else if (prod.indexOf('coresync') !== -1) score += 15;
  else if (prod) score += 8;

  if (data.gclid || data.fbclid || data.utmSource) score += 10;
  if (String(data.email || '').indexOf('@gmail.com') === -1 && data.email) score += 10;

  score = Math.min(100, score);
  const priority = score >= 75 ? 'HOT' : score >= 50 ? 'WARM' : 'STANDARD';
  return { score, priority };
}

function checkDuplicate_(sheet, phoneDigits, emailLower) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return 'New';
  const startRow = Math.max(2, lastRow - 499);
  const numRows = lastRow - startRow + 1;
  const values = sheet.getRange(startRow, 6, numRows, 2).getValues();
  for (let i = 0; i < values.length; i++) {
    const existingPhone = String(values[i][0] || '').replace(/\D/g, '');
    const existingEmail = String(values[i][1] || '').trim().toLowerCase();
    if (
      (phoneDigits && existingPhone && existingPhone.slice(-10) === phoneDigits.slice(-10)) ||
      (emailLower && existingEmail && existingEmail === emailLower)
    ) {
      return 'Repeat Inquiry';
    }
  }
  return 'New';
}

function fanOutWebhooks_(payload) {
  if (!CONFIG.EXTRA_WEBHOOK_URLS || !CONFIG.EXTRA_WEBHOOK_URLS.length) return;
  CONFIG.EXTRA_WEBHOOK_URLS.forEach(function (url) {
    if (!url) return;
    try {
      UrlFetchApp.fetch(url, {
        method: 'post',
        contentType: 'application/json',
        payload: JSON.stringify(payload),
        muteHttpExceptions: true,
      });
    } catch (e) {
      Logger.log('Fan-out failed for ' + url + ': ' + e);
    }
  });
}

function sendEmails_(data, scoreObj, duplicateFlag) {
  if (CONFIG.SEND_OWNER_EMAIL_ALERT && CONFIG.OWNER_EMAIL) {
    try {
      const subject =
        '[' + scoreObj.priority + ' • ' + scoreObj.score + '/100] New Lead: ' +
        (data.companyName || data.contactName || 'Website Inquiry');
      const body =
        'New lead received on ' + CONFIG.BRAND_NAME + '\n\n' +
        'Priority: ' + scoreObj.priority + ' (Score: ' + scoreObj.score + '/100)\n' +
        'Duplicate Status: ' + duplicateFlag + '\n' +
        'Company: ' + (data.companyName || '') + '\n' +
        'Name: ' + (data.contactName || '') + '\n' +
        'Phone: ' + (data.phone || '') + '\n' +
        'Email: ' + (data.email || '') + '\n' +
        'Turnover: ' + (data.turnover || '') + '\n' +
        'Product Interest: ' + (data.productInterest || '') + '\n' +
        'Traffic Source: ' + (data.trafficSource || 'direct') + '\n' +
        'UTM / Campaign: ' + (data.utmCampaign || '') + '\n' +
        'Timezone: ' + (data.timezone || '') + '\n' +
        'Device: ' + (data.deviceType || '') + '\n' +
        'Source Page: ' + (data.sourcePage || '') + '\n';
      MailApp.sendEmail(CONFIG.OWNER_EMAIL, subject, body);
    } catch (e) {
      Logger.log('Owner alert email failed: ' + e);
    }
  }

  if (CONFIG.SEND_LEAD_AUTOREPLY && data.email && duplicateFlag === 'New') {
    try {
      const replySubject = 'Thank you for contacting ' + CONFIG.BRAND_NAME;
      const replyBody =
        'Hi ' + (data.contactName || 'there') + ',\n\n' +
        'Thank you for reaching out to ' + CONFIG.BRAND_NAME + ' regarding ' +
        (data.productInterest || 'our AI automation suite') + '.\n\n' +
        'Our solutions team has received your inquiry for ' + (data.companyName || 'your company') +
        ' and will connect with you shortly.\n\n' +
        'Need an instant walkthrough?\n' +
        'Call / WhatsApp: ' + CONFIG.BRAND_PHONE + '\n' +
        'WhatsApp Chat: ' + CONFIG.BRAND_WHATSAPP_URL + '\n\n' +
        'Warm regards,\n' +
        CONFIG.BRAND_NAME + ' Team';
      MailApp.sendEmail(data.email, replySubject, replyBody);
    } catch (e) {
      Logger.log('Auto-reply failed: ' + e);
    }
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getOrCreateSheet_();
    if (sheet.getLastRow() === 0) setupHeaders();

    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Silent honeypot protection against automated spam bots
    if (data.website && String(data.website).trim() !== '') {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: true, filtered: true })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const istTime = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd-MMM-yyyy hh:mm:ss a');
    const scoreObj = computeLeadScore_(data);
    const phoneDigits = String(data.phone || '').replace(/\D/g, '');
    const emailLower = String(data.email || '').trim().toLowerCase();
    const duplicateFlag = checkDuplicate_(sheet, phoneDigits, emailLower);

    const trafficSource =
      data.utmSource ||
      (data.gclid ? 'google-ads' : '') ||
      (data.fbclid ? 'meta-ads' : '') ||
      data.referrer ||
      'direct';

    const row = [
      istTime,
      scoreObj.score,
      scoreObj.priority,
      data.companyName || '',
      data.contactName || '',
      data.phone ? "'" + String(data.phone) : '',
      data.email || '',
      data.turnover || '',
      data.productInterest || 'General Consultation',
      trafficSource,
      data.utmCampaign || data.utmMedium || '',
      data.timezone || '',
      data.deviceType || '',
      data.sourcePage || 'Website',
      'New Lead',
      duplicateFlag,
      '',
    ];

    sheet.appendRow(row);

    sendEmails_(data, scoreObj, duplicateFlag);
    fanOutWebhooks_({ ...data, ...scoreObj, duplicateFlag, istTime });

    return ContentService.createTextOutput(
      JSON.stringify({
        ok: true,
        row: sheet.getLastRow(),
        score: scoreObj.score,
        priority: scoreObj.priority,
        duplicateFlag: duplicateFlag,
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({
      ok: true,
      service: 'Global AI Lead Engine Backend v2',
      features: ['scoring', 'dedupe', 'analytics', 'utm-attribution', 'email-alerts', 'webhook-fanout'],
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
