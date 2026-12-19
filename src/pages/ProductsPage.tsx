import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { ProductIcon } from '../components/ProductIcon';

interface ProductsPageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (productInterest?: string) => void;
}

export function ProductsPage({ onNavigate, onOpenInquiry }: ProductsPageProps) {
  return (
    <div className="inner-page-wrap">
      <section className="inner-hero-band">
        <div className="container">
          <div className="hero-eyebrow-pill">
            <Sparkles size={14} />
            <span>{SITE_CONFIG.brand.name} • Complete 5-Product AI Suite</span>
          </div>
          <h1 className="inner-hero-title">
            5 Unique AI Products Built for Real Business Growth
          </h1>
          <p className="inner-hero-sub">
            Start with our flagship LeadClose AI lead-to-payment engine or deploy the full 5-product
            suite across Voice, Workforce Tracking, CRM, and ERP operations. Click any product to
            explore its complete workflow.
          </p>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="products-hub-grid">
            {SITE_CONFIG.products.map((product) => (
              <article
                key={product.id}
                className={`product-hub-card ${product.isFlagship ? 'is-flagship' : ''}`}
              >
                <div className="product-hub-card-top" style={{ background: product.gradient }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                    <span className="product-hub-badge">
                      {product.isFlagship ? '★ FLAGSHIP • ' : ''}
                      {product.badge}
                    </span>
                    <ProductIcon name={product.iconKey} variant="glass" size="lg" />
                  </div>
                  <h2 style={{ color: '#fff', fontSize: 28, marginTop: 14 }}>{product.name}</h2>
                  <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: 14.5, margin: '6px 0 0' }}>
                    {product.tagline}
                  </p>
                </div>

                <div className="product-hub-card-body">
                  <p style={{ color: '#445468', fontSize: 15, margin: '0 0 18px' }}>
                    {product.summary}
                  </p>

                  <div className="hub-highlights-list">
                    {product.highlights.map((h) => (
                      <div key={h} className="hub-highlight-item">
                        <CheckCircle2 size={15} color="#2e844a" style={{ flexShrink: 0 }} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="hub-card-actions">
                    <button
                      type="button"
                      className="btn btn-pill-blue btn-sm"
                      onClick={() => onNavigate(`/products/${product.slug}`)}
                    >
                      Read Full Details <ArrowRight size={15} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => onOpenInquiry(product.name)}
                    >
                      Request Consultation
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
