import { useState } from 'react';
import { ArrowUpRight, TrendingUp } from 'lucide-react';

interface ChartDataset {
  key: string;
  label: string;
  headline: string;
  delta: string;
  sub: string;
  points: number[];
  labels: string[];
  unit: string;
  breakdown: { name: string; value: string; share: number }[];
}

const DATASETS: ChartDataset[] = [
  {
    key: 'revenue',
    label: 'Revenue Velocity',
    headline: '₹42.8 Cr',
    delta: '+184% YoY',
    sub: 'Projected annualized run rate after deploying Growthryx systems',
    points: [18, 26, 33, 45, 58, 72, 86, 98],
    labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q1+', 'Q2+', 'Q3+', 'Q4+'],
    unit: 'Cr',
    breakdown: [
      { name: 'Direct Inbound', value: '₹19.4 Cr', share: 78 },
      { name: 'AI Recovered Deals', value: '₹14.2 Cr', share: 64 },
      { name: 'Expansion & Repeat', value: '₹9.2 Cr', share: 48 },
    ],
  },
  {
    key: 'conversion',
    label: 'Pipeline Conversion',
    headline: '34.6%',
    delta: '+14.2 pts',
    sub: 'Lead-to-close conversion with automated qualification & follow-up',
    points: [22, 28, 36, 44, 54, 65, 76, 89],
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
    unit: '%',
    breakdown: [
      { name: 'Under-60s Response', value: '96.4%', share: 96 },
      { name: 'Meeting Show-Up', value: '71.8%', share: 72 },
      { name: 'Offer Acceptance', value: '34.6%', share: 52 },
    ],
  },
  {
    key: 'recovery',
    label: 'AI Recovery Rate',
    headline: '₹1.86 Cr',
    delta: '3.4× Lift',
    sub: 'Dormant & failed-payment revenue recovered autonomously each quarter',
    points: [12, 24, 38, 46, 61, 70, 82, 95],
    labels: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'],
    unit: 'L',
    breakdown: [
      { name: 'Voice AI Callbacks', value: '₹84 L', share: 82 },
      { name: 'WhatsApp Pay Links', value: '₹68 L', share: 68 },
      { name: 'Human Escalations', value: '₹34 L', share: 40 },
    ],
  },
  {
    key: 'economics',
    label: 'Unit Economics',
    headline: '6.2×',
    delta: 'LTV : CAC',
    sub: 'Operating margin expansion when manual follow-up overhead is removed',
    points: [25, 34, 42, 52, 64, 75, 84, 94],
    labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q1+', 'Q2+', 'Q3+', 'Q4+'],
    unit: 'x',
    breakdown: [
      { name: 'Gross Margin', value: '78.4%', share: 78 },
      { name: 'CAC Payback', value: '2.1 mo', share: 66 },
      { name: 'Team Leverage', value: '3.8×', share: 85 },
    ],
  },
];

function buildSmoothPath(points: number[], w: number, h: number, padX: number, padY: number) {
  const usableW = w - padX * 2;
  const usableH = h - padY * 2;
  const coords = points.map((p, i) => ({
    x: padX + (i / (points.length - 1)) * usableW,
    y: h - padY - (p / 100) * usableH,
  }));

  let d = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const cx = (prev.x + curr.x) / 2;
    d += ` C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  const area = `${d} L ${coords[coords.length - 1].x} ${h - padY} L ${coords[0].x} ${h - padY} Z`;
  return { line: d, area, coords };
}

export function GrowthChartSection({ onOpenInquiry }: { onOpenInquiry: (interest?: string) => void }) {
  const [activeKey, setActiveKey] = useState(DATASETS[0].key);
  const ds = DATASETS.find((d) => d.key === activeKey) || DATASETS[0];
  const { line, area, coords } = buildSmoothPath(ds.points, 640, 260, 24, 24);

  return (
    <section id="platform" className="gx3-section-soft">
      <div className="container">
        <div className="gx3-section-head">
          <span className="gx3-kicker">EXECUTIVE INTELLIGENCE</span>
          <h2 className="gx3-h2">
            Every business plan, modeled in <em>real time.</em>
          </h2>
          <p className="gx3-sub">
            Interactive growth telemetry that replaces lagging spreadsheets with live board-ready
            forecasts across revenue, conversion, recovery, and unit economics.
          </p>
        </div>

        <div className="gx3-chart-tabs" role="tablist">
          {DATASETS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={activeKey === item.key}
              className={`gx3-chart-tab ${activeKey === item.key ? 'active' : ''}`}
              onClick={() => setActiveKey(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="gx3-chart-shell">
          <div className="gx3-chart-main">
            <div className="gx3-chart-kpi-row">
              <div>
                <span className="gx3-chart-label">{ds.label.toUpperCase()}</span>
                <div className="gx3-chart-big">{ds.headline}</div>
                <p>{ds.sub}</p>
              </div>
              <span className="gx3-delta-pill">
                <TrendingUp size={14} /> {ds.delta}
              </span>
            </div>

            <div className="gx3-svg-wrap">
              <svg viewBox="0 0 640 260" className="gx3-svg-chart" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="gx3AreaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[0.25, 0.5, 0.75, 1].map((g) => (
                  <line
                    key={g}
                    x1="24"
                    x2="616"
                    y1={236 - g * 212}
                    y2={236 - g * 212}
                    stroke="#e6eaf2"
                    strokeDasharray="4 4"
                  />
                ))}

                <path d={area} fill="url(#gx3AreaFill)" />
                <path
                  d={line}
                  fill="none"
                  stroke="#1d4ed8"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />

                {coords.map((pt, i) => (
                  <g key={ds.labels[i]}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={i === coords.length - 1 ? 6 : 4}
                      fill={i === coords.length - 1 ? '#1d4ed8' : '#ffffff'}
                      stroke="#1d4ed8"
                      strokeWidth="2.4"
                    />
                    <text
                      x={pt.x}
                      y="255"
                      textAnchor="middle"
                      fontSize="11"
                      fill="#64748b"
                      fontWeight="600"
                    >
                      {ds.labels[i]}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <aside className="gx3-chart-aside">
            <div className="gx3-aside-title">Forecast Breakdown</div>
            <div className="gx3-breakdown-list">
              {ds.breakdown.map((b) => (
                <div key={b.name} className="gx3-breakdown-item">
                  <div className="gx3-breakdown-top">
                    <span>{b.name}</span>
                    <strong>{b.value}</strong>
                  </div>
                  <div className="gx3-bar-track">
                    <div className="gx3-bar-fill" style={{ width: `${b.share}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="gx3-aside-note">
              <span>Illustrative executive model • Live connected via API</span>
            </div>

            <button
              type="button"
              className="gx3-btn-navy gx3-btn-full"
              onClick={() => onOpenInquiry('Executive Forecast Demo')}
            >
              Build Your Growth Plan <ArrowUpRight size={16} />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
