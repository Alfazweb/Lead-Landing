import { SITE_CONFIG } from '../data/siteConfig';

export interface LeadSubmissionPayload {
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  turnover: string;
  productInterest: string;
  sourcePage: string;
  honeypot?: string;
}

export interface LeadSubmitResult {
  ok: boolean;
  deliveredToSheet: boolean;
  message?: string;
}

interface TrafficMeta {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  gclid: string;
  fbclid: string;
  referrer: string;
  timezone: string;
  language: string;
  deviceType: string;
  landingUrl: string;
  summary: string;
}

function captureTrafficMeta(): TrafficMeta {
  let utmSource = '';
  let utmMedium = '';
  let utmCampaign = '';
  let utmTerm = '';
  let gclid = '';
  let fbclid = '';
  let referrer = '';
  let timezone = '';
  let language = '';
  let deviceType = 'Desktop';
  let landingUrl = '';

  try {
    const params = new URLSearchParams(window.location.search);
    utmSource = params.get('utm_source') || '';
    utmMedium = params.get('utm_medium') || '';
    utmCampaign = params.get('utm_campaign') || '';
    utmTerm = params.get('utm_term') || '';
    gclid = params.get('gclid') || '';
    fbclid = params.get('fbclid') || '';
    referrer = document.referrer || '';
    landingUrl = window.location.href;
    language = navigator.language || '';
    deviceType = window.innerWidth <= 768 ? 'Mobile' : 'Desktop';
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    // Ignore browser API errors in restricted contexts.
  }

  const parts: string[] = [];
  if (utmSource) parts.push(`src=${utmSource}`);
  if (utmMedium) parts.push(`med=${utmMedium}`);
  if (utmCampaign) parts.push(`cmp=${utmCampaign}`);
  if (gclid) parts.push('gclid');
  if (fbclid) parts.push('fbclid');
  if (!parts.length && referrer) parts.push(`ref=${referrer}`);

  return {
    utmSource,
    utmMedium,
    utmCampaign,
    utmTerm,
    gclid,
    fbclid,
    referrer,
    timezone,
    language,
    deviceType,
    landingUrl,
    summary: parts.length ? parts.join(' | ') : 'direct',
  };
}

/**
 * Multi-signal backend lead dispatcher.
 * Sends full attribution, region/timezone, device, and silent honeypot fields
 * while staying 100% compatible with both Apps Script v1 and v2 webhooks.
 */
export async function submitLeadToSheet(
  payload: LeadSubmissionPayload
): Promise<LeadSubmitResult> {
  // Silent bot trap
  if (payload.honeypot && payload.honeypot.trim() !== '') {
    return { ok: true, deliveredToSheet: false };
  }

  const webhookUrl = SITE_CONFIG.brand.googleSheetWebhookUrl.trim();
  const meta = captureTrafficMeta();
  const sourceWithMeta =
    meta.summary !== 'direct'
      ? `${payload.sourcePage} [${meta.summary}]`
      : payload.sourcePage;

  const enrichedPayload = {
    companyName: payload.companyName,
    contactName: payload.contactName,
    phone: payload.phone,
    email: payload.email,
    turnover: payload.turnover,
    productInterest: payload.productInterest,
    sourcePage: sourceWithMeta,
    website: payload.honeypot || '',
    utmSource: meta.utmSource,
    utmMedium: meta.utmMedium,
    utmCampaign: meta.utmCampaign,
    utmTerm: meta.utmTerm,
    gclid: meta.gclid,
    fbclid: meta.fbclid,
    referrer: meta.referrer,
    timezone: meta.timezone,
    language: meta.language,
    deviceType: meta.deviceType,
    landingUrl: meta.landingUrl,
    submittedAt: new Date().toISOString(),
  };

  const body = JSON.stringify(enrichedPayload);

  // Always retain a local backup log so zero leads are lost on flaky mobile networks.
  try {
    const existing = JSON.parse(localStorage.getItem('gaa_recent_leads') || '[]');
    existing.unshift(enrichedPayload);
    localStorage.setItem('gaa_recent_leads', JSON.stringify(existing.slice(0, 25)));
  } catch {
    // Ignore storage quota or private mode errors.
  }

  if (!webhookUrl) {
    return {
      ok: true,
      deliveredToSheet: false,
      message: 'Request saved. Connect your Google Sheet Webhook URL in siteConfig.ts to auto-sync live rows.',
    };
  }

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body,
    });

    return { ok: true, deliveredToSheet: true };
  } catch {
    try {
      if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
        const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
        const queued = navigator.sendBeacon(webhookUrl, blob);
        if (queued) return { ok: true, deliveredToSheet: true };
      }
    } catch {
      // Fallback exhausted
    }
    return {
      ok: false,
      deliveredToSheet: false,
      message: 'Unable to submit right now. Please call or WhatsApp +91 9310256515.',
    };
  }
}
