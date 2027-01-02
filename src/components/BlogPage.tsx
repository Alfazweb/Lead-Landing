import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '../data/blogPosts';

interface BlogPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
  onBook: (interest?: string) => void;
}

export function BlogPage({ slug, onNavigate, onBook }: BlogPageProps) {
  const activePost: BlogPost | undefined = slug
    ? BLOG_POSTS.find((p) => p.slug === slug)
    : undefined;

  if (activePost) {
    return (
      <div className="ep-page">
        <section className="bp-hero">
          <div className="wrap bp-hero-row">
            <div>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/blog');
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: 'rgba(255,255,255,0.85)',
                  fontSize: 13.5,
                  fontWeight: 600,
                  textDecoration: 'none',
                  marginBottom: 10,
                }}
              >
                <ArrowLeft size={14} /> All Growthryx Playbooks
              </a>
              <h1 className="bp-title" style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)', maxWidth: 860 }}>
                {activePost.title}
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: 14, marginTop: 8 }}>
                {activePost.category} · {activePost.readTime} · Updated {activePost.updatedAt}
              </p>
            </div>
            <button type="button" className="pd-btn-white" onClick={() => onBook(activePost.title)}>
              {activePost.ctaLabel} <ArrowRight size={15} />
            </button>
          </div>
        </section>

        <section className="band-white ep-band">
          <div className="wrap" style={{ maxWidth: 840 }}>
            <div
              className="bluf-box"
              style={{
                background: '#eef4ff',
                border: '1px solid #c7dbff',
                borderRadius: 16,
                padding: '20px 24px',
                marginBottom: 28,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, color: '#0052ff', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                <Sparkles size={15} /> Executive Summary
              </div>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: '#0b0f19', fontWeight: 500 }}>
                {activePost.blufAnswer}
              </p>
            </div>

            {activePost.sections.map((sec) => (
              <article key={sec.heading} style={{ marginBottom: 28 }}>
                <h2 className="sec-h2" style={{ fontSize: 24, marginBottom: 10 }}>{sec.heading}</h2>
                <p style={{ fontSize: 16, lineHeight: 1.72, color: 'var(--ink-2)', margin: '0 0 12px' }}>
                  {sec.body}
                </p>
                {sec.bullets && (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
                    {sec.bullets.map((b) => (
                      <li key={b} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 15.5, color: 'var(--ink)' }}>
                        <CheckCircle2 size={17} color="#0052ff" style={{ flexShrink: 0, marginTop: 4 }} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}

            {activePost.faqs.length > 0 && (
              <div style={{ marginTop: 34, paddingTop: 24, borderTop: '1px solid var(--line)' }}>
                <h2 className="sec-h2" style={{ fontSize: 22, marginBottom: 14 }}>Frequently Asked Questions</h2>
                <div style={{ display: 'grid', gap: 12 }}>
                  {activePost.faqs.map((f) => (
                    <div key={f.q} style={{ background: '#f8fafc', border: '1px solid var(--line)', borderRadius: 12, padding: '16px 18px' }}>
                      <h3 style={{ margin: '0 0 6px', fontSize: 16, color: 'var(--ink)' }}>{f.q}</h3>
                      <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'var(--ink-2)' }}>{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ marginTop: 34, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
              <a
                href={activePost.ctaHref}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(activePost.ctaHref);
                }}
                className="btn-cobalt"
                style={{ textDecoration: 'none' }}
              >
                {activePost.ctaLabel} <ArrowRight size={15} />
              </a>
              <button type="button" className="btn-outline" onClick={() => onBook(activePost.title)}>
                Book 1-Day Business Kundli Call
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="ep-page">
      <section className="bp-hero">
        <div className="wrap bp-hero-row">
          <div>
            <h1 className="bp-title">Growthryx AI &amp; Automation Playbooks</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, marginTop: 6, maxWidth: 680 }}>
              Implementation blueprints for small businesses and large enterprises building 24/7 AI workforces.
            </p>
          </div>
          <button type="button" className="pd-btn-white" onClick={() => onBook('AI Strategy Briefing')}>
            Book Business Kundli Call <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <section className="band-white ep-band">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                style={{
                  border: '1px solid var(--line)',
                  borderRadius: 16,
                  padding: 24,
                  background: '#ffffff',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#0052ff', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    <BookOpen size={13} /> {post.category} · {post.readTime}
                  </span>
                  <h2 style={{ fontSize: 19, lineHeight: 1.32, margin: '10px 0 8px', color: 'var(--ink)' }}>
                    <a
                      href={post.customPath || `/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(post.customPath || `/blog/${post.slug}`);
                      }}
                      style={{ color: 'inherit', textDecoration: 'none' }}
                    >
                      {post.title}
                    </a>
                  </h2>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'var(--ink-2)' }}>
                    {post.description}
                  </p>
                </div>
                <a
                  href={post.customPath || `/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(post.customPath || `/blog/${post.slug}`);
                  }}
                  className="soft-cta-link"
                  style={{ textDecoration: 'none', marginTop: 4 }}
                >
                  Read Full Playbook <ArrowRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
