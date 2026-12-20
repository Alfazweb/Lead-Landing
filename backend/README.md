# Global AI — 200-Strategy Backend Lead Engine

All backend lead automation logic lives cleanly inside `backend/` (separate from the React frontend).

## Total: **200 Counted, Executable Server-Side Rules**
1. **`lead-strategies-100.ts` (`#001–#100`)** — 10 core operational pillars × 10 rules:
   - `01–10` Multi-Channel Inbound Capture
   - `11–20` Validation, Normalization & Anti-Spam
   - `21–30` Deduplication & Identity Resolution
   - `31–40` Enrichment & Region Detection
   - `41–50` Smart Lead Scoring (`0–100`)
   - `51–60` Intelligent Routing & SLA Assignment
   - `61–70` Instant First-Touch Automation
   - `71–80` Google Meet Tracking, Payment Recovery & Drip Cadence
   - `81–90` Multi-Destination Sync & Resilience
   - `91–100` Analytics, Attribution & Compliance Governance

2. **`lead-strategies-101-to-200.ts` (`#101–#200`)** — 10 acquisition & growth pillars × 10 rules:
   - `101–110` Organic Search & IndexNow Automation
   - `111–120` AI Answer-Engine (ChatGPT / Perplexity / Claude / Gemini) Feeds
   - `121–130` Paid Ad Lead Webhook Ingestion
   - `131–140` Inbound Email, Calendar & Chat Parsing
   - `141–150` Partner, Affiliate & Referral Growth Engine
   - `151–160` Opt-In Database Reactivation & Re-Engagement
   - `161–170` Webinar, Google Meet & Live Event Funnel
   - `171–180` Payment Gateway (Razorpay / Stripe) & Checkout Recovery
   - `181–190` International & Multilingual Expansion (India, US/CA, UK, MENA, APAC)
   - `191–200` Closed-Loop Attribution & Scaling Telemetry

3. **`api-lead-server.example.ts`** — Serverless relay running `runAll200BackendStrategies()` and fanning out in parallel (`Promise.allSettled`) to Google Sheets, Slack, CRM, and extra webhooks.
4. **`google-apps-script-v2.gs`** — Drop-in Google Sheet Web App backend with scoring, deduplication, live `Analytics` tab, owner alert emails, auto-reply, and outbound webhook fan-out.
