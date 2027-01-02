import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bot,
  Building2,
  CalendarCheck,
  Car,
  CheckCircle2,
  CreditCard,
  Factory,
  FileCheck2,
  Globe,
  GraduationCap,
  Hotel,
  Landmark,
  Mail,
  MessageSquare,
  PhoneCall,
  QrCode,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Truck,
  Users,
  Video,
  Webhook,
  Workflow,
  Zap,
} from 'lucide-react';

type PlanCategory = 'all' | 'commerce' | 'services' | 'b2b' | 'finance';
type MapTopology = 'classic' | 'mirrored' | 'topdown' | 'zigzag' | 'radial';

interface MapInput {
  label: string;
  sub: string;
  color: string;
  icon: typeof Globe;
}

interface MapLane {
  color: string;
  midLabel: string;
  midSub: string;
  midIcon: typeof CheckCircle2;
  outLabel: string;
  outSub: string;
  outIcon: typeof BarChart3;
}

interface CompanyBlueprint {
  id: string;
  name: string;
  industry: string;
  category: Exclude<PlanCategory, 'all'>;
  region: string;
  accent: string;
  accentSoft: string;
  roi: string;
  roiLabel: string;
  brainName: string;
  brainSub: string;
  speed: string;
  routedCount: number;
  summary: string;
  topology: MapTopology;
  icon: typeof ShoppingBag;
  inputs: MapInput[];
  lanes: MapLane[];
}

const BLUEPRINTS: CompanyBlueprint[] = [
  {
    id: 'northstar-retail',
    name: 'Northstar Retail Group',
    industry: 'Omnichannel E-Commerce',
    category: 'commerce',
    region: 'New York & London',
    accent: '#0052ff',
    accentSoft: '#eef4ff',
    roi: '3.8×',
    roiLabel: 'Checkout Recovery ROI',
    brainName: 'NORTHSTAR AI',
    brainSub: 'Revenue Routing Brain',
    speed: '0.3s LIVE',
    routedCount: 2841,
    summary: 'Unified 14 storefronts, abandoned cart recovery, AI voice nudges, and ERP warehouse sync into one live automated map.',
    topology: 'classic',
    icon: ShoppingBag,
    inputs: [
      { label: 'Paid Ad Campaigns', sub: 'Social & Display', color: '#0052ff', icon: Globe },
      { label: 'Search & Shopping', sub: 'High-Intent Clicks', color: '#d97706', icon: Activity },
      { label: 'Abandoned Carts', sub: 'Web & App Checkout', color: '#059669', icon: ShoppingBag },
      { label: 'Payment Gateway', sub: 'Failed & Paid Sync', color: '#0284c7', icon: CreditCard },
      { label: 'VIP Repeat Buyers', sub: 'CRM Reorder Triggers', color: '#7c3aed', icon: Users },
      { label: 'Marketplace API', sub: 'Orders & Stock Sync', color: '#e11d48', icon: Webhook },
    ],
    lanes: [
      { color: '#0052ff', midLabel: 'Verified Sale', midSub: 'Invoice & net check', midIcon: CheckCircle2, outLabel: 'Live ERP Log', outSub: 'True ROAS dashboard', outIcon: BarChart3 },
      { color: '#d97706', midLabel: 'AI Voice Recovery', midSub: '24/7 cart callback', midIcon: PhoneCall, outLabel: '1-Tap Pay Link', outSub: '+41% carts saved', outIcon: MessageSquare },
      { color: '#059669', midLabel: 'Dispatch Alerts', midSub: 'Warehouse + courier', midIcon: Truck, outLabel: 'Repeat Order Loop', outSub: '30-day refill nudge', outIcon: Zap },
      { color: '#7c3aed', midLabel: 'Daily Brief · 9 AM', midSub: 'PDF + margin email', midIcon: Mail, outLabel: 'Owner AI Assistant', outSub: 'Instant stock Q&A', outIcon: Bot },
    ],
  },
  {
    id: 'apex-dental',
    name: 'Apex Dental Collective',
    industry: 'Multi-Clinic Healthcare',
    category: 'services',
    region: 'Toronto & Chicago',
    accent: '#0d9488',
    accentSoft: '#f0fdfa',
    roi: '4.1×',
    roiLabel: 'Chair Utilization Lift',
    brainName: 'APEX CONCIERGE',
    brainSub: 'Patient Triage Brain',
    speed: '0.4s LIVE',
    routedCount: 1194,
    summary: 'Reverse-flow intake across 22 clinics: patient bookings stream from the right into triage AI and fan out to chair scheduling & recall.',
    topology: 'mirrored',
    icon: Stethoscope,
    inputs: [
      { label: 'Clinic Search Ads', sub: 'Local Intent Leads', color: '#0d9488', icon: Globe },
      { label: 'Missed Call IVR', sub: 'Auto Callback Flow', color: '#e11d48', icon: PhoneCall },
      { label: 'Booking Portal', sub: 'Online Chair Pick', color: '#0284c7', icon: CalendarCheck },
      { label: 'Insurance Desk', sub: 'Eligibility API Check', color: '#7c3aed', icon: ShieldCheck },
      { label: 'Walk-In / QR Check', sub: 'Front-Desk Sync', color: '#059669', icon: QrCode },
      { label: 'Hygiene Recall', sub: '6-Month Due List', color: '#d97706', icon: Users },
    ],
    lanes: [
      { color: '#0d9488', midLabel: 'Chair Confirmed', midSub: '22-clinic live sync', midIcon: CheckCircle2, outLabel: 'Patient CRM Log', outSub: '86% utilization', outIcon: BarChart3 },
      { color: '#d97706', midLabel: 'No-Show Rescue', midSub: '48h & 4h smart ping', midIcon: PhoneCall, outLabel: 'Waitlist Backfill', outSub: '−63% missed slots', outIcon: MessageSquare },
      { color: '#059669', midLabel: 'Recall Campaigns', midSub: '2-way chat booking', midIcon: CalendarCheck, outLabel: '5-Star Reviews', outSub: 'Auto post-visit link', outIcon: Zap },
      { color: '#7c3aed', midLabel: 'Clinic Daily Brief', midSub: 'Revenue per doctor', midIcon: Mail, outLabel: 'Owner AI Assistant', outSub: 'Ask chair occupancy', outIcon: Bot },
    ],
  },
  {
    id: 'veridian-estates',
    name: 'Veridian Estates',
    industry: 'Luxury Real Estate',
    category: 'services',
    region: 'Dubai & Miami',
    accent: '#d97706',
    accentSoft: '#fffbeb',
    roi: '3.5×',
    roiLabel: 'Site-Visit Conversion',
    brainName: 'VERIDIAN AI',
    brainSub: 'Top-Down Buyer Qualifier',
    speed: '0.3s LIVE',
    routedCount: 742,
    summary: 'Waterfall qualification tree: property inquiries drop from top channels through AI buyer scoring straight into broker tour dispatch.',
    topology: 'topdown',
    icon: Building2,
    inputs: [
      { label: 'Property Portals', sub: 'Global Listing Leads', color: '#d97706', icon: Building2 },
      { label: 'Video Campaigns', sub: 'Tour Walkthrough Ads', color: '#0052ff', icon: Video },
      { label: 'WhatsApp Desk', sub: 'Brochure Requests', color: '#059669', icon: MessageSquare },
      { label: 'Broker Referrals', sub: 'VIP Private Intros', color: '#7c3aed', icon: Users },
    ],
    lanes: [
      { color: '#d97706', midLabel: 'AI Qualification', midSub: 'Budget & timeline', midIcon: CheckCircle2, outLabel: 'Hot Buyer CRM', outSub: '38s qualification', outIcon: BarChart3 },
      { color: '#0052ff', midLabel: 'Broker Dispatch', midSub: 'Senior round-robin', midIcon: PhoneCall, outLabel: 'Private Tour Lock', outSub: 'Driver + calendar', outIcon: CalendarCheck },
      { color: '#059669', midLabel: 'Floorplan Drip', midSub: 'Custom unit PDF', midIcon: MessageSquare, outLabel: 'Higher Show-Up', outSub: '34.2% visit rate', outIcon: Zap },
      { color: '#7c3aed', midLabel: 'Executive Brief', midSub: 'Pipeline value 9 AM', midIcon: Mail, outLabel: 'Owner AI Assistant', outSub: 'Live tower velocity', outIcon: Bot },
    ],
  },
  {
    id: 'ironclad-industrial',
    name: 'Ironclad Industrial',
    industry: 'B2B Manufacturing',
    category: 'b2b',
    region: 'Berlin & Pune',
    accent: '#4f46e5',
    accentSoft: '#eef2ff',
    roi: '2.9×',
    roiLabel: 'RFQ Win Velocity',
    brainName: 'IRONCLAD ENGINE',
    brainSub: 'Quote & ERP S-Pipeline',
    speed: '0.5s LIVE',
    routedCount: 916,
    summary: 'Staggered S-curve manufacturing line: BOMs & RFQs enter upper-left, route diagonally through pricing AI, and ship live ERP schedules.',
    topology: 'zigzag',
    icon: Factory,
    inputs: [
      { label: 'RFQ Email Inbox', sub: 'PDF & Excel BOMs', color: '#4f46e5', icon: Mail },
      { label: 'Dealer Portal', sub: 'Bulk Reorders', color: '#0284c7', icon: Workflow },
      { label: 'Trade Show Scans', sub: 'Instant Badge Sync', color: '#059669', icon: QrCode },
      { label: 'Key Account API', sub: 'Contract Schedules', color: '#7c3aed', icon: Webhook },
    ],
    lanes: [
      { color: '#4f46e5', midLabel: 'Auto PDF Quote', midSub: 'Live margin check', midIcon: FileCheck2, outLabel: '12-Min Turnaround', outSub: 'Down from 48 hrs', outIcon: BarChart3 },
      { color: '#d97706', midLabel: 'Procurement Ping', midSub: 'Day 2/5/9 follow-up', midIcon: PhoneCall, outLabel: 'Won PO Pipeline', outSub: '+37% RFQ win rate', outIcon: MessageSquare },
      { color: '#059669', midLabel: 'Plant ERP Sync', midSub: 'Raw material reserve', midIcon: Factory, outLabel: 'Dispatch Alerts', outSub: '99.4% accuracy', outIcon: Zap },
      { color: '#7c3aed', midLabel: 'Plant Daily Brief', midSub: 'Backlog & margin PDF', midIcon: Mail, outLabel: 'Owner AI Assistant', outSub: 'Instant SKU Q&A', outIcon: Bot },
    ],
  },
  {
    id: 'velox-logistics',
    name: 'Velox Logistics',
    industry: 'Freight & Cold-Chain',
    category: 'b2b',
    region: 'Singapore & Rotterdam',
    accent: '#0284c7',
    accentSoft: '#f0f9ff',
    roi: '3.3×',
    roiLabel: 'Lane Dispatch Margin',
    brainName: 'VELOX HUB',
    brainSub: '360° Orbital Control',
    speed: '0.2s LIVE',
    routedCount: 3420,
    summary: 'Orbital command tower: circular dispatch core simultaneously coordinates carrier APIs, cold-chain IoT sensors, and shipper alerts.',
    topology: 'radial',
    icon: Truck,
    inputs: [
      { label: 'Lane Quote Forms', sub: 'Weight & Cold Specs', color: '#0284c7', icon: Truck },
      { label: 'Carrier API Feed', sub: 'Live Capacity Rates', color: '#4f46e5', icon: Workflow },
      { label: 'IoT Temp Sensors', sub: 'Cold-Chain Alerts', color: '#059669', icon: ShieldCheck },
      { label: 'Shipper Hotline', sub: 'Status & POD Calls', color: '#e11d48', icon: PhoneCall },
    ],
    lanes: [
      { color: '#0284c7', midLabel: '1.4s Lane Quote', midSub: 'Fuel + margin calc', midIcon: CheckCircle2, outLabel: 'Auto Carrier Lock', outSub: 'Instant dispatch', outIcon: BarChart3 },
      { color: '#d97706', midLabel: 'Delay Prediction', midSub: '4.5h early warning', midIcon: PhoneCall, outLabel: 'Backup Carrier', outSub: '−58% late loads', outIcon: MessageSquare },
      { color: '#059669', midLabel: 'Signed e-POD Scan', midSub: 'Delivery proof sync', midIcon: FileCheck2, outLabel: 'Same-Day Invoice', outSub: '−11 days DSO', outIcon: Zap },
      { color: '#7c3aed', midLabel: 'Fleet Daily Brief', midSub: 'Lane margin report', midIcon: Mail, outLabel: 'Owner AI Assistant', outSub: 'Live route SLA', outIcon: Bot },
    ],
  },
  {
    id: 'luminary-academy',
    name: 'Luminary Academy',
    industry: 'EdTech & Executive Coaching',
    category: 'services',
    region: 'London & New Delhi',
    accent: '#7c3aed',
    accentSoft: '#f5f3ff',
    roi: '4.4×',
    roiLabel: 'Cohort Enrollment Lift',
    brainName: 'LUMINARY AI',
    brainSub: 'Cohort Growth Brain',
    speed: '0.4s LIVE',
    routedCount: 1988,
    summary: 'Drives webinar attendance to 68%, runs AI callback recovery for missed attendees, and maps every paid tuition back to its ad ID.',
    topology: 'topdown',
    icon: GraduationCap,
    inputs: [
      { label: 'Workshop Funnels', sub: 'Live Cohort Signups', color: '#7c3aed', icon: GraduationCap },
      { label: 'Video Ad Leads', sub: 'Masterclass Traffic', color: '#0052ff', icon: Video },
      { label: 'Missed Live List', sub: 'Replay Triggers', color: '#d97706', icon: Activity },
      { label: 'Payment Gateway', sub: 'Installment Plans', color: '#0284c7', icon: CreditCard },
    ],
    lanes: [
      { color: '#7c3aed', midLabel: 'Verified Tuition', midSub: 'Net fee attributed', midIcon: CheckCircle2, outLabel: 'True Ad ROAS', outSub: 'Campaign ID mapped', outIcon: BarChart3 },
      { color: '#d97706', midLabel: 'Missed-Live Call', midSub: 'Replay + AI nudge', midIcon: PhoneCall, outLabel: '2-Way Checkout', outSub: '+44% enrollments', outIcon: MessageSquare },
      { color: '#059669', midLabel: 'Show-Up Engine', midSub: 'T-1h & T-10m ping', midIcon: Video, outLabel: '68% Attendance', outSub: 'Auto re-join link', outIcon: Zap },
      { color: '#0052ff', midLabel: 'Founder Brief', midSub: 'Seats & refunds PDF', midIcon: Mail, outLabel: 'Owner AI Assistant', outSub: 'Instant cohort Q&A', outIcon: Bot },
    ],
  },
  {
    id: 'meridian-finserve',
    name: 'Meridian FinServe',
    industry: 'Wealth & Lending Advisory',
    category: 'finance',
    region: 'New York & Zurich',
    accent: '#059669',
    accentSoft: '#ecfdf5',
    roi: '3.6×',
    roiLabel: 'Funded Application Rate',
    brainName: 'MERIDIAN CORE',
    brainSub: 'Risk & Compliance Brain',
    speed: '0.3s LIVE',
    routedCount: 1524,
    summary: 'Pre-qualifies inbound borrowers with full audit logging, matches advisors by ticket size, and cuts application drop-offs by 47%.',
    topology: 'mirrored',
    icon: Landmark,
    inputs: [
      { label: 'Eligibility Forms', sub: 'Verified Inquiries', color: '#059669', icon: FileCheck2 },
      { label: 'Partner Banks', sub: 'API Lead Syndication', color: '#0284c7', icon: Landmark },
      { label: 'Wealth Referrals', sub: 'Private Client Intros', color: '#7c3aed', icon: Users },
      { label: 'Paid Search Ads', sub: 'High-Value Borrowers', color: '#0052ff', icon: Globe },
      { label: 'Recorded Hotline', sub: 'Compliance IVR', color: '#e11d48', icon: PhoneCall },
      { label: 'Doc Upload API', sub: 'KYC Webhooks', color: '#d97706', icon: ShieldCheck },
    ],
    lanes: [
      { color: '#059669', midLabel: 'KYC Pre-Screen', midSub: 'OCR + risk tiering', midIcon: ShieldCheck, outLabel: 'Audit-Ready CRM', outSub: '94% clean files', outIcon: BarChart3 },
      { color: '#0284c7', midLabel: 'Advisor Match', midSub: 'Ticket-size routing', midIcon: PhoneCall, outLabel: 'Discovery Lock', outSub: '2.8× close rate', outIcon: CalendarCheck },
      { color: '#d97706', midLabel: 'Drop-Off Rescue', midSub: 'Doc reminder bot', midIcon: MessageSquare, outLabel: '−47% Drop-Offs', outSub: 'Auto e-sign link', outIcon: Zap },
      { color: '#7c3aed', midLabel: 'Board Daily Brief', midSub: 'Funded volume PDF', midIcon: Mail, outLabel: 'Owner AI Assistant', outSub: 'Compliance Q&A', outIcon: Bot },
    ],
  },
  {
    id: 'solstice-hospitality',
    name: 'Solstice Hospitality',
    industry: 'Boutique Hotel Group',
    category: 'commerce',
    region: 'Sydney & Bali',
    accent: '#e11d48',
    accentSoft: '#fff1f2',
    roi: '3.2×',
    roiLabel: 'Direct Booking Share',
    brainName: 'SOLSTICE AI',
    brainSub: 'Guest Concierge Hub',
    speed: '0.3s LIVE',
    routedCount: 1640,
    summary: 'Shifts guests away from high-fee OTAs to direct bookings, automates pre-arrival suite upgrades, and captures 4.9★ guest reviews.',
    topology: 'radial',
    icon: Hotel,
    inputs: [
      { label: 'Direct Web Stays', sub: 'Suite & Villa Leads', color: '#e11d48', icon: Hotel },
      { label: 'OTA Win-Back', sub: 'Repeat Guest Data', color: '#0052ff', icon: Users },
      { label: 'Social DM Desk', sub: 'Concierge Inquiries', color: '#7c3aed', icon: MessageSquare },
      { label: 'In-Room QR', sub: 'Spa & Dining Upsell', color: '#059669', icon: QrCode },
    ],
    lanes: [
      { color: '#e11d48', midLabel: 'Direct Win-Back', midSub: 'Zero-fee VIP perk', midIcon: CheckCircle2, outLabel: '+39% Direct Share', outSub: '−28% OTA fees', outIcon: BarChart3 },
      { color: '#d97706', midLabel: 'Pre-Arrival Upsell', midSub: 'Suite & spa offer', midIcon: Sparkles, outLabel: '+$145 / Guest', outSub: 'PMS auto-updated', outIcon: CreditCard },
      { color: '#059669', midLabel: 'Review Engine', midSub: 'Checkout pulse check', midIcon: MessageSquare, outLabel: '4.9★ Reputation', outSub: 'Issue → GM alert', outIcon: Zap },
      { color: '#7c3aed', midLabel: 'GM Daily Brief', midSub: 'Occupancy + RevPAR', midIcon: Mail, outLabel: 'Owner AI Assistant', outSub: 'Live property view', outIcon: Bot },
    ],
  },
  {
    id: 'kinetix-autocare',
    name: 'Kinetix AutoCare',
    industry: 'Multi-City Service Network',
    category: 'commerce',
    region: 'Austin & Mumbai',
    accent: '#ea580c',
    accentSoft: '#fff7ed',
    roi: '3.4×',
    roiLabel: 'Bay Revenue Lift',
    brainName: 'KINETIX BRAIN',
    brainSub: 'Bay & Parts S-Line',
    speed: '0.4s LIVE',
    routedCount: 2105,
    summary: 'Predicts vehicle maintenance intervals, books bays via AI voice, reserves VIN-matched parts, and speeds digital gate-pass checkout.',
    topology: 'zigzag',
    icon: Car,
    inputs: [
      { label: 'Service Due Alerts', sub: 'Mileage Triggers', color: '#ea580c', icon: Car },
      { label: 'Local Repair Ads', sub: 'Emergency Searches', color: '#0052ff', icon: Globe },
      { label: 'Fleet Contracts', sub: 'Bulk Bay Scheduling', color: '#0284c7', icon: Truck },
      { label: 'Parts Inventory', sub: 'Live VIN Lookup', color: '#059669', icon: Webhook },
    ],
    lanes: [
      { color: '#ea580c', midLabel: 'AI Bay Scheduler', midSub: 'Voice slot booking', midIcon: CalendarCheck, outLabel: '91% Bays Full', outSub: '+48% repeat visits', outIcon: BarChart3 },
      { color: '#0284c7', midLabel: 'Parts Reserve', midSub: 'VIN-matched stock', midIcon: CheckCircle2, outLabel: '−54% Wait Time', outSub: 'Auto vendor PO', outIcon: Truck },
      { color: '#059669', midLabel: 'Video Approval', midSub: 'Inspect + 1-tap pay', midIcon: Video, outLabel: '−82% Pay Delay', outSub: 'Digital gate pass', outIcon: Zap },
      { color: '#7c3aed', midLabel: 'Center Daily Brief', midSub: 'Bay profit & SLA', midIcon: Mail, outLabel: 'Owner AI Assistant', outSub: 'Ask parts status', outIcon: Bot },
    ],
  },
  {
    id: 'stratagem-legal',
    name: 'Stratagem Legal',
    industry: 'Corporate Law & Compliance',
    category: 'finance',
    region: 'London & New York',
    accent: '#1e3a8a',
    accentSoft: '#eff6ff',
    roi: '3.0×',
    roiLabel: 'Retainer Close Rate',
    brainName: 'STRATAGEM AI',
    brainSub: 'Intake & Conflict Brain',
    speed: '0.3s LIVE',
    routedCount: 518,
    summary: 'Replaces slow manual intake with instant encrypted screening, automated conflict checks, partner matching, and retainer billing.',
    topology: 'classic',
    icon: Scale,
    inputs: [
      { label: 'Matter Intake Web', sub: 'Encrypted NDA Flow', color: '#1e3a8a', icon: Scale },
      { label: 'Partner Referrals', sub: 'Cross-Border Cases', color: '#7c3aed', icon: Users },
      { label: 'Compliance Alerts', sub: 'Regulatory Leads', color: '#059669', icon: ShieldCheck },
      { label: 'Executive Email', sub: 'Priority Triage', color: '#0284c7', icon: Mail },
      { label: 'Client Hotline', sub: 'Recorded Intake', color: '#e11d48', icon: PhoneCall },
      { label: 'Billing System', sub: 'Escrow & Retainers', color: '#d97706', icon: CreditCard },
    ],
    lanes: [
      { color: '#1e3a8a', midLabel: 'Conflict Check AI', midSub: '2-min auto screen', midIcon: ShieldCheck, outLabel: '4× Faster Intake', outSub: '−61% cycle time', outIcon: BarChart3 },
      { color: '#7c3aed', midLabel: 'Partner Routing', midSub: 'Jurisdiction match', midIcon: Users, outLabel: 'Case Dossier Ready', outSub: '14 hrs/wk saved', outIcon: FileCheck2 },
      { color: '#059669', midLabel: 'Retainer E-Sign', midSub: 'Engagement + escrow', midIcon: CheckCircle2, outLabel: 'Active Billing', outSub: 'Zero manual chase', outIcon: Zap },
      { color: '#0284c7', midLabel: 'Managing Brief', midSub: 'Matter pipeline PDF', midIcon: Mail, outLabel: 'Owner AI Assistant', outSub: 'Partner utilization', outIcon: Bot },
    ],
  },
];

const CATEGORIES: { key: PlanCategory; label: string }[] = [
  { key: 'all', label: 'All 10 Sections' },
  { key: 'commerce', label: 'Commerce & Retail' },
  { key: 'services', label: 'Services & Health' },
  { key: 'b2b', label: 'B2B & Industrial' },
  { key: 'finance', label: 'Finance & Legal' },
];

const TOPOLOGY_LABELS: Record<MapTopology, string> = {
  classic: 'Left → Core → Dual Stage',
  mirrored: 'Reverse Intake → Core',
  topdown: 'Top-Down Waterfall Tree',
  zigzag: 'Staggered S-Curve Pipeline',
  radial: '360° Orbital Control Hub',
};

function BlueprintNode({
  label,
  sub,
  color,
  icon: Icon,
  style,
  className = '',
}: {
  label: string;
  sub: string;
  color: string;
  icon: typeof Globe;
  style: React.CSSProperties;
  className?: string;
}) {
  return (
    <div className={`bpm-node ${className}`} style={style}>
      <span className="bpm-node-ic" style={{ background: color }}>
        <Icon size={16} color="#fff" />
      </span>
      <div className="bpm-node-txt">
        <strong>{label}</strong>
        <span>{sub}</span>
      </div>
    </div>
  );
}

function BlueprintMapDiagram({ bp }: { bp: CompanyBlueprint }) {
  const { id, accent, inputs, lanes, topology } = bp;

  // 1) CLASSIC: Left 6 inputs -> Center Brain -> Right 4x2 lanes + bottom emerald feedback loop
  if (topology === 'classic') {
    const inY = [52, 124, 196, 268, 340, 412];
    const laneY = [78, 182, 286, 390];
    return (
      <div className="bpm-canvas">
        <svg className="bpm-svg" viewBox="0 0 1160 500" preserveAspectRatio="none" aria-hidden="true">
          {inputs.map((inp, i) => {
            const p = `p-${id}-i-${i}`;
            const d = `M 234 ${inY[i]} C 320 ${inY[i]}, 332 232, 416 232`;
            return (
              <g key={p}>
                <path id={p} d={d} fill="none" stroke={inp.color} strokeWidth="2.1" strokeDasharray="6 6" strokeOpacity="0.85" />
                <circle r="4.3" fill={inp.color}><animateMotion dur={`${2 + (i % 3) * 0.4}s`} repeatCount="indefinite"><mpath href={`#${p}`} /></animateMotion></circle>
              </g>
            );
          })}
          {lanes.map((l, i) => {
            const p1 = `p-${id}-m-${i}`;
            const p2 = `p-${id}-o-${i}`;
            return (
              <g key={p1}>
                <path id={p1} d={`M 616 232 C 676 232, 682 ${laneY[i]}, 728 ${laneY[i]}`} fill="none" stroke={l.color} strokeWidth="2.1" strokeDasharray="6 6" strokeOpacity="0.9" />
                <circle r="4.3" fill={l.color}><animateMotion dur={`${1.8 + i * 0.25}s`} repeatCount="indefinite"><mpath href={`#${p1}`} /></animateMotion></circle>
                <path id={p2} d={`M 918 ${laneY[i]} L 954 ${laneY[i]}`} fill="none" stroke={l.color} strokeWidth="2.1" strokeDasharray="5 5" strokeOpacity="0.9" />
                <circle r="4" fill={l.color}><animateMotion dur="1.5s" repeatCount="indefinite"><mpath href={`#${p2}`} /></animateMotion></circle>
              </g>
            );
          })}
          <path id={`p-${id}-loop`} d="M 1048 424 L 1048 466 Q 1048 476 1038 476 L 526 476 Q 516 476 516 466 L 516 340" fill="none" stroke="#10b981" strokeWidth="2.4" strokeDasharray="7 7" />
          <circle r="5" fill="#10b981"><animateMotion dur="4.1s" repeatCount="indefinite"><mpath href={`#p-${id}-loop`} /></animateMotion></circle>
        </svg>
        {inputs.map((inp, i) => <BlueprintNode key={inp.label} {...inp} style={{ left: 20, top: inY[i] - 28, width: 214, height: 56 }} />)}
        <div className="bpm-brain" style={{ left: 416, top: 124, width: 200, height: 216, background: `linear-gradient(155deg, ${accent}, #0b1739)`, boxShadow: `0 26px 58px -18px ${accent}99` }}>
          <div className="bpm-brain-logo"><img src="/images/growthryx-emblem.jpg" alt="Growthryx" /></div>
          <strong className="bpm-brain-name">{bp.brainName}</strong>
          <span className="bpm-brain-sub">{bp.brainSub}</span>
          <div className="bpm-live-pill"><span className="bp-live-dot" /> {bp.speed}</div>
          <div className="bpm-counter">{bp.routedCount.toLocaleString()} routed today</div>
        </div>
        {lanes.map((l, i) => (
          <div key={l.midLabel}>
            <BlueprintNode label={l.midLabel} sub={l.midSub} color={l.color} icon={l.midIcon} style={{ left: 728, top: laneY[i] - 31, width: 190, height: 62 }} />
            <BlueprintNode label={l.outLabel} sub={l.outSub} color={l.color} icon={l.outIcon} style={{ left: 954, top: laneY[i] - 31, width: 188, height: 62 }} />
          </div>
        ))}
      </div>
    );
  }

  // 2) MIRRORED: Right 6 inputs -> Center Brain -> Left 4x2 outcomes + TOP emerald feedback arc
  if (topology === 'mirrored') {
    const inY = [78, 148, 218, 288, 358, 428];
    const laneY = [96, 198, 300, 402];
    return (
      <div className="bpm-canvas">
        <svg className="bpm-svg" viewBox="0 0 1160 500" preserveAspectRatio="none" aria-hidden="true">
          {inputs.map((inp, i) => {
            const p = `p-${id}-i-${i}`;
            const d = `M 926 ${inY[i]} C 838 ${inY[i]}, 826 252, 744 252`;
            return (
              <g key={p}>
                <path id={p} d={d} fill="none" stroke={inp.color} strokeWidth="2.1" strokeDasharray="6 6" strokeOpacity="0.85" />
                <circle r="4.3" fill={inp.color}><animateMotion dur={`${2 + (i % 3) * 0.4}s`} repeatCount="indefinite"><mpath href={`#${p}`} /></animateMotion></circle>
              </g>
            );
          })}
          {lanes.map((l, i) => {
            const p1 = `p-${id}-m-${i}`;
            const p2 = `p-${id}-o-${i}`;
            return (
              <g key={p1}>
                <path id={p1} d={`M 544 252 C 488 252, 476 ${laneY[i]}, 432 ${laneY[i]}`} fill="none" stroke={l.color} strokeWidth="2.1" strokeDasharray="6 6" strokeOpacity="0.9" />
                <circle r="4.3" fill={l.color}><animateMotion dur={`${1.8 + i * 0.25}s`} repeatCount="indefinite"><mpath href={`#${p1}`} /></animateMotion></circle>
                <path id={p2} d={`M 242 ${laneY[i]} L 206 ${laneY[i]}`} fill="none" stroke={l.color} strokeWidth="2.1" strokeDasharray="5 5" strokeOpacity="0.9" />
                <circle r="4" fill={l.color}><animateMotion dur="1.5s" repeatCount="indefinite"><mpath href={`#${p2}`} /></animateMotion></circle>
              </g>
            );
          })}
          <path id={`p-${id}-top`} d="M 112 64 L 112 30 Q 112 20 122 20 L 634 20 Q 644 20 644 30 L 644 146" fill="none" stroke="#10b981" strokeWidth="2.4" strokeDasharray="7 7" />
          <circle r="5" fill="#10b981"><animateMotion dur="4.2s" repeatCount="indefinite"><mpath href={`#p-${id}-top`} /></animateMotion></circle>
        </svg>
        {lanes.map((l, i) => (
          <div key={l.midLabel}>
            <BlueprintNode label={l.outLabel} sub={l.outSub} color={l.color} icon={l.outIcon} style={{ left: 18, top: laneY[i] - 31, width: 188, height: 62 }} />
            <BlueprintNode label={l.midLabel} sub={l.midSub} color={l.color} icon={l.midIcon} style={{ left: 242, top: laneY[i] - 31, width: 190, height: 62 }} />
          </div>
        ))}
        <div className="bpm-brain" style={{ left: 544, top: 146, width: 200, height: 212, background: `linear-gradient(155deg, ${accent}, #063b38)`, boxShadow: `0 26px 58px -18px ${accent}99` }}>
          <div className="bpm-brain-logo"><img src="/images/growthryx-emblem.jpg" alt="Growthryx" /></div>
          <strong className="bpm-brain-name">{bp.brainName}</strong>
          <span className="bpm-brain-sub">{bp.brainSub}</span>
          <div className="bpm-live-pill"><span className="bp-live-dot" /> {bp.speed}</div>
          <div className="bpm-counter">{bp.routedCount.toLocaleString()} routed today</div>
        </div>
        {inputs.map((inp, i) => <BlueprintNode key={inp.label} {...inp} style={{ left: 926, top: inY[i] - 28, width: 214, height: 56 }} />)}
      </div>
    );
  }

  // 3) TOPDOWN: Top 4 source nodes -> Wide Horizontal Brain -> Bottom 4 columns (mid -> out) + right wrap feedback
  if (topology === 'topdown') {
    const colX = [148, 436, 724, 1012];
    return (
      <div className="bpm-canvas">
        <svg className="bpm-svg" viewBox="0 0 1160 500" preserveAspectRatio="none" aria-hidden="true">
          {inputs.map((inp, i) => {
            const p = `p-${id}-i-${i}`;
            const d = `M ${colX[i]} 92 C ${colX[i]} 132, 580 118, 580 156`;
            return (
              <g key={p}>
                <path id={p} d={d} fill="none" stroke={inp.color} strokeWidth="2.2" strokeDasharray="6 6" />
                <circle r="4.3" fill={inp.color}><animateMotion dur={`${1.8 + i * 0.25}s`} repeatCount="indefinite"><mpath href={`#${p}`} /></animateMotion></circle>
              </g>
            );
          })}
          {lanes.map((l, i) => {
            const p1 = `p-${id}-m-${i}`;
            const p2 = `p-${id}-o-${i}`;
            return (
              <g key={p1}>
                <path id={p1} d={`M 580 258 C 580 294, ${colX[i]} 278, ${colX[i]} 312`} fill="none" stroke={l.color} strokeWidth="2.2" strokeDasharray="6 6" />
                <circle r="4.3" fill={l.color}><animateMotion dur={`${2 + i * 0.2}s`} repeatCount="indefinite"><mpath href={`#${p1}`} /></animateMotion></circle>
                <path id={p2} d={`M ${colX[i]} 376 L ${colX[i]} 404`} fill="none" stroke={l.color} strokeWidth="2.2" strokeDasharray="5 5" />
                <circle r="4" fill={l.color}><animateMotion dur="1.4s" repeatCount="indefinite"><mpath href={`#${p2}`} /></animateMotion></circle>
              </g>
            );
          })}
          <path id={`p-${id}-arc`} d="M 1114 436 L 1138 436 Q 1146 436 1146 426 L 1146 206 Q 1146 196 1136 196 L 832 196" fill="none" stroke="#10b981" strokeWidth="2.3" strokeDasharray="7 7" />
          <circle r="5" fill="#10b981"><animateMotion dur="3.8s" repeatCount="indefinite"><mpath href={`#p-${id}-arc`} /></animateMotion></circle>
        </svg>
        {inputs.map((inp, i) => <BlueprintNode key={inp.label} {...inp} style={{ left: colX[i] - 114, top: 30, width: 228, height: 62 }} />)}
        <div className="bpm-brain bpm-brain-wide" style={{ left: 328, top: 156, width: 504, height: 102, background: `linear-gradient(125deg, ${accent}, #0f172a)`, boxShadow: `0 22px 48px -18px ${accent}99` }}>
          <div className="bpm-brain-logo" style={{ marginBottom: 0, width: 52, height: 52, flexShrink: 0 }}><img src="/images/growthryx-emblem.jpg" alt="Growthryx" /></div>
          <div style={{ textAlign: 'left' }}>
            <strong className="bpm-brain-name" style={{ display: 'block', fontSize: 18 }}>{bp.brainName}</strong>
            <span className="bpm-brain-sub">{bp.brainSub} · {bp.routedCount.toLocaleString()} routed today</span>
          </div>
          <div className="bpm-live-pill" style={{ marginTop: 0, marginLeft: 'auto' }}><span className="bp-live-dot" /> {bp.speed}</div>
        </div>
        {lanes.map((l, i) => (
          <div key={l.midLabel}>
            <BlueprintNode label={l.midLabel} sub={l.midSub} color={l.color} icon={l.midIcon} style={{ left: colX[i] - 114, top: 312, width: 228, height: 64 }} />
            <BlueprintNode label={l.outLabel} sub={l.outSub} color={l.color} icon={l.outIcon} style={{ left: colX[i] - 114, top: 404, width: 228, height: 64 }} />
          </div>
        ))}
      </div>
    );
  }

  // 4) ZIGZAG: Upper-left 4 inputs -> Upper AI Brain -> diagonal S-curve pipe -> Lower 4 outputs
  if (topology === 'zigzag') {
    const inY = [54, 130, 206, 282];
    const outY = [88, 192, 296, 400];
    return (
      <div className="bpm-canvas">
        <svg className="bpm-svg" viewBox="0 0 1160 500" preserveAspectRatio="none" aria-hidden="true">
          {inputs.map((inp, i) => {
            const p = `p-${id}-i-${i}`;
            const d = `M 244 ${inY[i]} C 318 ${inY[i]}, 318 164, 372 164`;
            return (
              <g key={p}>
                <path id={p} d={d} fill="none" stroke={inp.color} strokeWidth="2.2" strokeDasharray="6 6" />
                <circle r="4.3" fill={inp.color}><animateMotion dur={`${1.9 + i * 0.22}s`} repeatCount="indefinite"><mpath href={`#${p}`} /></animateMotion></circle>
              </g>
            );
          })}
          {/* Dramatic diagonal S-curve spine connecting Brain -> Lower Relay -> Right lanes */}
          <path id={`p-${id}-spine`} d="M 472 260 C 472 355, 622 250, 622 364" fill="none" stroke={accent} strokeWidth="3.2" strokeDasharray="8 6" />
          <circle r="5.5" fill={accent}><animateMotion dur="2.2s" repeatCount="indefinite"><mpath href={`#p-${id}-spine`} /></animateMotion></circle>
          {lanes.map((l, i) => {
            const p1 = `p-${id}-m-${i}`;
            const p2 = `p-${id}-o-${i}`;
            return (
              <g key={p1}>
                <path id={p1} d={`M 656 364 C 708 364, 678 ${outY[i]}, 730 ${outY[i]}`} fill="none" stroke={l.color} strokeWidth="2.1" strokeDasharray="6 6" />
                <circle r="4.2" fill={l.color}><animateMotion dur={`${2 + i * 0.25}s`} repeatCount="indefinite"><mpath href={`#${p1}`} /></animateMotion></circle>
                <path id={p2} d={`M 918 ${outY[i]} L 952 ${outY[i]}`} fill="none" stroke={l.color} strokeWidth="2.1" strokeDasharray="5 5" />
                <circle r="4" fill={l.color}><animateMotion dur="1.5s" repeatCount="indefinite"><mpath href={`#${p2}`} /></animateMotion></circle>
              </g>
            );
          })}
          <path id={`p-${id}-back`} d="M 372 418 L 136 418 Q 124 418 124 406 L 124 318" fill="none" stroke="#10b981" strokeWidth="2.3" strokeDasharray="7 7" />
          <circle r="4.8" fill="#10b981"><animateMotion dur="3.4s" repeatCount="indefinite"><mpath href={`#p-${id}-back`} /></animateMotion></circle>
        </svg>
        {inputs.map((inp, i) => <BlueprintNode key={inp.label} {...inp} style={{ left: 26, top: inY[i] - 28, width: 218, height: 56 }} />)}
        <div className="bpm-brain" style={{ left: 372, top: 68, width: 202, height: 192, background: `linear-gradient(155deg, ${accent}, #0f172a)`, boxShadow: `0 26px 56px -18px ${accent}99` }}>
          <div className="bpm-brain-logo"><img src="/images/growthryx-emblem.jpg" alt="Growthryx" /></div>
          <strong className="bpm-brain-name">{bp.brainName}</strong>
          <span className="bpm-brain-sub">{bp.brainSub}</span>
          <div className="bpm-live-pill"><span className="bp-live-dot" /> {bp.speed}</div>
        </div>
        <div className="bpm-relay" style={{ left: 372, top: 332, width: 284, height: 74, borderColor: accent }}>
          <span className="bpm-node-ic" style={{ background: accent }}><Workflow size={18} color="#fff" /></span>
          <div>
            <strong>Automated Execution Bus</strong>
            <span>{bp.routedCount.toLocaleString()} live jobs synced across 4 lanes</span>
          </div>
        </div>
        {lanes.map((l, i) => (
          <div key={l.midLabel}>
            <BlueprintNode label={l.midLabel} sub={l.midSub} color={l.color} icon={l.midIcon} style={{ left: 730, top: outY[i] - 31, width: 188, height: 62 }} />
            <BlueprintNode label={l.outLabel} sub={l.outSub} color={l.color} icon={l.outIcon} style={{ left: 952, top: outY[i] - 31, width: 188, height: 62 }} />
          </div>
        ))}
      </div>
    );
  }

  // 5) RADIAL: Circular Center Orbital Hub surrounded by curved satellite nodes on all 4 quadrants!
  const leftNodes = [
    { x: 24, y: 46, ...inputs[0] },
    { x: 24, y: 156, ...inputs[1] },
    { x: 24, y: 274, ...inputs[2] },
    { x: 24, y: 384, ...inputs[3] },
  ];
  const rightNodes = [
    { x: 912, y: 46, label: lanes[0].outLabel, sub: lanes[0].outSub, color: lanes[0].color, icon: lanes[0].outIcon },
    { x: 912, y: 156, label: lanes[1].outLabel, sub: lanes[1].outSub, color: lanes[1].color, icon: lanes[1].outIcon },
    { x: 912, y: 274, label: lanes[2].outLabel, sub: lanes[2].outSub, color: lanes[2].color, icon: lanes[2].outIcon },
    { x: 912, y: 384, label: lanes[3].outLabel, sub: lanes[3].outSub, color: lanes[3].color, icon: lanes[3].outIcon },
  ];
  return (
    <div className="bpm-canvas">
      <svg className="bpm-svg" viewBox="0 0 1160 500" preserveAspectRatio="none" aria-hidden="true">
        {/* Orbital rings around center */}
        <circle cx="580" cy="248" r="154" fill="none" stroke={accent} strokeWidth="1.4" strokeDasharray="6 6" strokeOpacity="0.32" />
        <circle cx="580" cy="248" r="206" fill="none" stroke={accent} strokeWidth="1.2" strokeDasharray="4 8" strokeOpacity="0.2" />
        {leftNodes.map((n, i) => {
          const p = `p-${id}-rl-${i}`;
          const cy = n.y + 32;
          const d = `M 244 ${cy} Q 370 ${cy}, 468 248`;
          return (
            <g key={p}>
              <path id={p} d={d} fill="none" stroke={n.color} strokeWidth="2.2" strokeDasharray="6 6" />
              <circle r="4.5" fill={n.color}><animateMotion dur={`${2.1 + i * 0.3}s`} repeatCount="indefinite"><mpath href={`#${p}`} /></animateMotion></circle>
            </g>
          );
        })}
        {rightNodes.map((n, i) => {
          const p = `p-${id}-rr-${i}`;
          const cy = n.y + 32;
          const d = `M 692 248 Q 790 ${cy}, 912 ${cy}`;
          return (
            <g key={p}>
              <path id={p} d={d} fill="none" stroke={n.color} strokeWidth="2.2" strokeDasharray="6 6" />
              <circle r="4.5" fill={n.color}><animateMotion dur={`${2 + i * 0.25}s`} repeatCount="indefinite"><mpath href={`#${p}`} /></animateMotion></circle>
            </g>
          );
        })}
        {/* Dual top & bottom status pills connected smoothly */}
        <circle r="5" fill="#10b981">
          <animateMotion dur="7s" repeatCount="indefinite" path="M 580 94 A 154 154 0 1 1 579.9 94" />
        </circle>
      </svg>
      {leftNodes.map((n) => <BlueprintNode key={n.label} label={n.label} sub={n.sub} color={n.color} icon={n.icon} style={{ left: n.x, top: n.y, width: 220, height: 64 }} />)}
      {/* Top & bottom satellite action pills */}
      <div className="bpm-sat-pill" style={{ left: 468, top: 28, borderColor: accent }}>
        <span className="bp-live-dot" /> {lanes[0].midLabel} · {lanes[0].midSub}
      </div>
      <div className="bpm-sat-pill" style={{ left: 468, top: 432, borderColor: '#10b981' }}>
        <span style={{ color: '#059669' }}>↻</span> {lanes[3].midLabel} · {lanes[3].midSub}
      </div>
      <div className="bpm-brain bpm-brain-circle" style={{ left: 466, top: 134, width: 228, height: 228, background: `radial-gradient(circle at 32% 28%, ${accent}, #081229)`, boxShadow: `0 28px 64px -16px ${accent}bb` }}>
        <div className="bpm-brain-logo"><img src="/images/growthryx-emblem.jpg" alt="Growthryx" /></div>
        <strong className="bpm-brain-name">{bp.brainName}</strong>
        <span className="bpm-brain-sub">{bp.brainSub}</span>
        <div className="bpm-live-pill"><span className="bp-live-dot" /> {bp.speed}</div>
        <div className="bpm-counter">{bp.routedCount.toLocaleString()} live</div>
      </div>
      {rightNodes.map((n) => <BlueprintNode key={n.label} label={n.label} sub={n.sub} color={n.color} icon={n.icon} style={{ left: n.x, top: n.y, width: 222, height: 64 }} />)}
    </div>
  );
}

export function BusinessPlansPage({
  onBook,
  initialBlueprintId,
}: {
  onBook: () => void;
  initialBlueprintId?: string;
}) {
  const [category, setCategory] = useState<PlanCategory>('all');

  const filtered = useMemo(() => {
    if (initialBlueprintId) {
      const match = BLUEPRINTS.filter((b) => b.id === initialBlueprintId);
      if (match.length > 0) return match;
    }
    return category === 'all' ? BLUEPRINTS : BLUEPRINTS.filter((b) => b.category === category);
  }, [category, initialBlueprintId]);

  return (
    <div className="bp-page">
      {/* Compact Title-Only Cobalt Header */}
      <section className="bp-hero">
        <div className="wrap bp-hero-row">
          <h1 className="bp-title">Business Plans</h1>
          <div className="bp-cats">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                className={`bp-cat-btn ${category === c.key ? 'active' : ''}`}
                onClick={() => setCategory(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 10 SEPARATE FULL-WIDTH SECTIONS — EACH WITH ITS OWN DISTINCT PIPE TOPOLOGY */}
      {filtered.map((bp, idx) => {
        const Icon = bp.icon;
        const globalIdx = BLUEPRINTS.findIndex((b) => b.id === bp.id) + 1;
        return (
          <section
            key={bp.id}
            className={idx % 2 === 0 ? 'band-white bp-section' : 'band-mist bp-section'}
          >
            <div className="wrap">
              <div className="bp-board-head" style={{ marginBottom: 18 }}>
                <div className="bp-board-id">
                  <span className="bp-icon-box" style={{ background: bp.accent }}>
                    <Icon size={22} color="#fff" />
                  </span>
                  <div>
                    <div className="bp-board-eyebrow" style={{ color: bp.accent }}>
                      PLAN {String(globalIdx).padStart(2, '0')} · {bp.industry} · {bp.region} · {TOPOLOGY_LABELS[bp.topology]}
                    </div>
                    <h2 className="bp-board-title">{bp.name}</h2>
                  </div>
                </div>
                <div className="bp-roi-card" style={{ background: `linear-gradient(135deg, ${bp.accent}, #0b0f19)` }}>
                  <span className="bp-roi-label">{bp.roiLabel}</span>
                  <strong className="bp-roi-val">{bp.roi}</strong>
                </div>
              </div>

              <div className="bpm-outer">
                <div className="bpm-scroll">
                  <BlueprintMapDiagram bp={bp} />
                </div>
                <div className="bpm-foot">
                  <div className="bpm-foot-note">
                    <span style={{ color: '#059669', fontWeight: 800 }}>↻</span>
                    <span>{bp.summary}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-cobalt"
                    style={{ background: bp.accent, flexShrink: 0 }}
                    onClick={onBook}
                  >
                    Build a Map Like This <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
