import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { ProductItem, SITE_CONFIG } from '../data/siteConfig';

interface ProductDetailViewProps {
  product: ProductItem;
  onBack: () => void;
  onSelectProduct: (slug: string) => void;
  onBookDemo: (productName: string) => void;
}

export function ProductDetailView({
  product,
  onBack,
  onSelectProduct,
  onBookDemo,
}: ProductDetailViewProps) {
  const others = SITE_CONFIG.products.filter((p) => p.slug !== product.slug);

  return (
    <div className="pd-wrap">
      {/* Cobalt Hero Banner */}
      <section className="pd-hero">
        <div className="wrap">
          <button type="button" className="pd-back-btn" onClick={onBack}>
            <ArrowLeft size={15} /> All Products
          </button>

          <div className="pd-hero-grid">
            <div>
              <span className="pd-badge">
                {product.isFlagship ? '★ FLAGSHIP · ' : ''}
                {product.badge}
              </span>
              <h1>{product.name}</h1>
              <p className="pd-tagline">{product.tagline}</p>
              <p className="pd-summary">{product.description}</p>

              <div className="pd-hero-ctas">
                <button
                  type="button"
                  className="pd-btn-white"
                  onClick={() => onBookDemo(product.name)}
                >
                  Book Live Demo <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="pd-visual-card">
              <div className="pd-visual-top">
                <Layers size={15} />
                <span>{product.visualTitle}</span>
                <b className="pd-live-pill">● LIVE</b>
              </div>
              <div className="pd-visual-rows">
                {product.visualRows.map((row) => (
                  <div key={row.label} className="pd-vrow">
                    <div>
                      <small>{row.label}</small>
                      <strong>{row.value}</strong>
                    </div>
                    <span className="pd-vstatus">{row.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="pd-metrics-band">
        <div className="wrap pd-metrics-grid">
          {product.metrics.map((m) => (
            <div key={m.label} className="pd-metric-tile">
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="band-white">
        <div className="wrap">
          <span className="sec-tag">▲ Workflow</span>
          <h2 className="sec-h2">How {product.name} works.</h2>
          <div className="steps-3">
            {product.steps.map((step, i) => (
              <div key={step.title} className="step-box">
                <span className="step-num">0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities + Ideal For */}
      <section className="band-mist">
        <div className="wrap">
          <span className="sec-tag">▲ Capabilities</span>
          <h2 className="sec-h2">Everything built inside {product.name}.</h2>
          <div className="pd-cap-grid">
            {product.capabilities.map((cap) => (
              <div key={cap.title} className="pd-cap-card">
                <CheckCircle2 size={18} />
                <div>
                  <h3>{cap.title}</h3>
                  <p>{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pd-meta-split">
            <div className="pd-meta-box">
              <h3>Ideal For</h3>
              <div className="pd-chips">
                {product.idealFor.map((ind) => (
                  <span key={ind}>{ind}</span>
                ))}
              </div>
            </div>
            <div className="pd-meta-box">
              <h3>Connected Capabilities</h3>
              <div className="pd-chips">
                {product.highlights.map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Products */}
      <section className="band-white">
        <div className="wrap">
          <span className="sec-tag">▲ More Engines</span>
          <h2 className="sec-h2">Explore the rest of the suite.</h2>
          <div className="pd-others-grid">
            {others.map((o) => (
              <button
                key={o.slug}
                type="button"
                className="pd-other-card"
                onClick={() => onSelectProduct(o.slug)}
              >
                <small>{o.badge}</small>
                <strong>{o.name}</strong>
                <span>{o.tagline}</span>
                <b>
                  View Product <ArrowRight size={14} />
                </b>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
