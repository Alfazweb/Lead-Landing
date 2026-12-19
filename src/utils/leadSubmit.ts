import { SITE_CONFIG } from '../data/siteConfig';

export interface LeadSubmissionPayload {
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  turnover: string;
  productInterest: string;
  sourcePage: string;
}

export interface LeadSubmitResult {
  ok: boolean;
  deliveredToSheet: boolean;
  message?: string;
}

/**
 * Sends lead details to the configured Google Apps Script Web App webhook.
 * Uses text/plain to avoid CORS preflight issues with Google Apps Script.
 */
export async function submitLeadToSheet(
  payload: LeadSubmissionPayload
): Promise<LeadSubmitResult> {
  const webhookUrl = SITE_CONFIG.brand.googleSheetWebhookUrl.trim();

  const body = JSON.stringify({
    ...payload,
    submittedAt: new Date().toISOString(),
  });

  // Always keep a local backup log so no submission is ever lost during setup/testing.
  try {
    const existing = JSON.parse(localStorage.getItem('gaa_recent_leads') || '[]');
    existing.unshift({ ...payload, submittedAt: new Date().toISOString() });
    localStorage.setItem('gaa_recent_leads', JSON.stringify(existing.slice(0, 20)));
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
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body,
    });

    return { ok: true, deliveredToSheet: true };
  } catch {
    return {
      ok: false,
      deliveredToSheet: false,
      message: 'Unable to submit right now. Please call or WhatsApp +91 9310256515.',
    };
  }
}
