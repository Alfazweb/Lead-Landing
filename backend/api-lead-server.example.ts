/**
 * Optional Serverless API Endpoint Blueprint (Vercel / Cloudflare / Node)
 * Executes ALL 200 backend strategies (`runAll200BackendStrategies`) before
 * fanning out in parallel to Google Sheets, CRM, Slack, & ad conversion APIs.
 */
import { RawLeadInput } from './lead-strategies-100';
import { runAll200BackendStrategies } from './lead-strategies-101-to-200';

export async function processLeadServerSide(
  lead: RawLeadInput,
  recentHistory: Array<{ phoneLast10?: string; email?: string }> = []
) {
  const result = runAll200BackendStrategies(lead, recentHistory);

  // 1. Silently drop bots / invalid payloads
  if (result.isBot || !result.isValid) {
    return { ok: true, filtered: true, executedStrategyCount: result.executedStrategyCount };
  }

  const outboundPayload = {
    ...lead,
    score: result.score,
    priority: result.priority,
    assignedQueue: result.assignedQueue,
    slaMinutes: result.slaMinutes,
    region: result.region,
    currency: result.currency,
    industry: result.industry,
    trafficChannel: result.trafficChannel,
    isDuplicate: result.isDuplicate,
    repeatCount: result.repeatCount,
    tags: result.tags,
    flags: result.flags,
    actions: result.actions,
    istTimestamp: result.istTimestamp,
  };

  // 2. Parallel fan-out so zero leads drop even if one downstream service slows down
  const tasks: Promise<unknown>[] = [];

  const sheetUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (sheetUrl) {
    tasks.push(
      fetch(sheetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(outboundPayload),
      })
    );
  }

  const slackUrl = process.env.SLACK_LEAD_WEBHOOK_URL;
  if (slackUrl) {
    tasks.push(
      fetch(slackUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `[${result.priority} • ${result.score}/100] *${result.companyName}* (${result.contactName}) • ${result.phoneNormalized} • Queue: ${result.assignedQueue} • Source: ${result.trafficChannel} • Actions: ${result.actions.length}`,
        }),
      })
    );
  }

  const crmUrl = process.env.CRM_WEBHOOK_URL;
  if (crmUrl) {
    tasks.push(
      fetch(crmUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(outboundPayload),
      })
    );
  }

  const extraWebhook = process.env.EXTRA_AUTOMATION_WEBHOOK_URL;
  if (extraWebhook) {
    tasks.push(
      fetch(extraWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(outboundPayload),
      })
    );
  }

  await Promise.allSettled(tasks);

  return {
    ok: true,
    executedStrategyCount: result.executedStrategyCount,
    score: result.score,
    priority: result.priority,
    assignedQueue: result.assignedQueue,
    actionsCount: result.actions.length,
    auditTrace: result.auditTrace,
  };
}
