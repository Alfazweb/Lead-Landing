import { useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { WORKSHOP_DATA, VideoPreviewCard } from '../data/workshopData';
import { BookingWidget } from '../components/BookingWidget';

interface WorkshopPageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (productInterest?: string) => void;
}

export function WorkshopPage({ onNavigate }: WorkshopPageProps) {
  const [activeVideo, setActiveVideo] = useState<VideoPreviewCard | null>(null);
  const [heroVideoOpen, setHeroVideoOpen] = useState(false);
  const [carouselIdx, setCarouselIdx] = useState(0);

  const testiVideos = WORKSHOP_DATA.testimonialVideos;
  const visibleTestis = [
    testiVideos[carouselIdx % testiVideos.length],
    testiVideos[(carouselIdx + 1) % testiVideos.length],
    testiVideos[(carouselIdx + 2) % testiVideos.length],
  ];

  const scrollToBooking = () => {
    const el = document.getElementById('workshop-booking');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="gx-workshop-page">
      {/* 1. Hero with Video */}
      <section className="gx-hero-band">
        <div className="container">
          <div className="gx-hero-inner">
            <span className="gx-eyebrow">{WORKSHOP_DATA.eyebrow}</span>
            <h1 className="gx-hero-title">{WORKSHOP_DATA.heroHeadline}</h1>
            <p className="gx-hero-sub">{WORKSHOP_DATA.heroSub}</p>
            <div className="gx-hero-actions" style={{ marginBottom: 38 }}>
              <button type="button" className="gx-btn-primary" onClick={scrollToBooking}>
                Reserve Your Seat <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="gx-btn-secondary"
                onClick={() => onNavigate('/products')}
              >
                Explore Our 5 AI Systems
              </button>
            </div>

            <button
              type="button"
              className="gx-hero-video-card"
              onClick={() => setHeroVideoOpen(true)}
            >
              <img src={WORKSHOP_DATA.heroVideoPoster} alt="Growthryx Scaling Workshop" />
              <div className="gx-hero-video-overlay">
                <div className="gx-play-circle">
                  <Play size={28} fill="#ffffff" color="#ffffff" style={{ marginLeft: 3 }} />
                </div>
                <div className="gx-hero-video-caption">
                  <strong>{WORKSHOP_DATA.heroVideoTitle}</strong>
                  <span>{WORKSHOP_DATA.heroVideoDuration} • Click to watch preview</span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 2. You're still the best operator... */}
      <section className="gx-section-cream">
        <div className="container">
          <div className="gx-problem-grid">
            <div>
              <img
                src={WORKSHOP_DATA.problemImage}
                alt="Founders in Growthryx roundtable"
                className="gx-problem-photo"
              />
              <h2 className="gx-section-title">{WORKSHOP_DATA.problemHeadline}</h2>
            </div>

            <div>
              <div className="gx-symptoms-label">Typical symptoms:</div>
              <ul className="gx-symptoms-list">
                {WORKSHOP_DATA.symptoms.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="gx-problem-closing">{WORKSHOP_DATA.problemClosing}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. A business runs on four systems. */}
      <section className="gx-section-sand">
        <div className="container">
          <div className="gx-systems-grid">
            <div>
              <span className="gx-eyebrow">THE FOUR SYSTEMS</span>
              <h2 className="gx-section-title">A business runs on four systems.</h2>
              <p style={{ color: '#475569', fontSize: 16, marginTop: 12 }}>
                We work through all four with you, then show you which one to fix first.
              </p>

              <div className="gx-vertical-videos">
                {WORKSHOP_DATA.verticalVideos.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    className="gx-vvid-card"
                    onClick={() => setActiveVideo(v)}
                  >
                    <img src={v.image} alt={v.author} />
                    <div className="gx-vvid-overlay">
                      <span className="gx-vvid-play">
                        <Play size={18} fill="#fff" color="#fff" style={{ marginLeft: 2 }} />
                      </span>
                    </div>
                    <span className="gx-vvid-caption">{v.caption}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="gx-system-cards">
              {WORKSHOP_DATA.fourSystems.map((sys) => (
                <div key={sys.num} className="gx-system-card">
                  <div className="gx-system-num">{sys.num}</div>
                  <h3>{sys.title}</h3>
                  <p>{sys.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. What the two days actually cover */}
      <section className="gx-section-cream">
        <div className="container">
          <div className="gx-cover-grid">
            <div>
              <h2 className="gx-section-title">What the two days actually cover</h2>
              <ul className="gx-cover-list">
                {WORKSHOP_DATA.coverPoints.map((pt) => (
                  <li key={pt}>
                    <Check size={18} strokeWidth={2.5} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="gx-photo-quad">
              {WORKSHOP_DATA.coverGridImages.map((img, i) => (
                <img key={img} src={img} alt={`Growthryx workshop session ${i + 1}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Authority Band */}
      <section className="gx-authority-band">
        <div className="container">
          <h2>{WORKSHOP_DATA.authorityHeadline}</h2>
          <p>{WORKSHOP_DATA.authoritySub}</p>
        </div>
      </section>

      {/* 6. Objection Band */}
      <section className="gx-section-sand">
        <div className="container">
          <div className="gx-objection-grid">
            <div>
              <span className="gx-eyebrow">{WORKSHOP_DATA.objectionEyebrow}</span>
              <h2 className="gx-section-title" style={{ marginBottom: 16 }}>
                {WORKSHOP_DATA.objectionHeadline}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.65, color: '#334155', margin: 0 }}>
                {WORKSHOP_DATA.objectionBody}
              </p>
            </div>
            <div>
              <img src={WORKSHOP_DATA.objectionImage} alt="Founders collaborating at Growthryx" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Meet the Team + Founder Letter */}
      <section className="gx-section-dark">
        <div className="container">
          <div className="gx-team-grid">
            <div className="gx-team-poster">
              <div className="gx-team-poster-head">
                <h3>
                  Meet the <span>team</span>
                </h3>
                <span className="gx-team-poster-pill">GROWTHRYX OPERATORS &amp; AI TEAM</span>
              </div>
              <img src={WORKSHOP_DATA.teamImage} alt="Growthryx leadership team" />
            </div>

            <div className="gx-team-copy">
              <h2 className="gx-section-title gx-section-title-dark" style={{ marginBottom: 20 }}>
                {WORKSHOP_DATA.teamHeadline}
              </h2>
              {WORKSHOP_DATA.teamParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="gx-letter-card">
            {WORKSHOP_DATA.founderLetter.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 8. In Their Words Carousel */}
      <section className="gx-section-sand">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="gx-eyebrow">IN THEIR WORDS</span>
          <h2 className="gx-section-title">Here&apos;s what business owners say about Growthryx</h2>
          <p style={{ color: '#475569', fontSize: 15.5, marginTop: 10 }}>
            Recorded with founders right after building their scaling systems.
          </p>

          <div className="gx-testi-grid">
            {visibleTestis.map((item) => (
              <button
                key={item.id}
                type="button"
                className="gx-testi-card"
                onClick={() => setActiveVideo(item)}
              >
                <div className="gx-testi-thumb">
                  <img src={item.image} alt={item.author} />
                  <span className="gx-rev-badge">{item.revenue}</span>
                  <span className="gx-testi-play">
                    <span>
                      <Play size={18} fill="#0f172a" color="#0f172a" style={{ marginLeft: 2 }} />
                    </span>
                  </span>
                </div>
                <div className="gx-testi-body">
                  <strong>{item.caption}</strong>
                  <span>
                    {item.author} • {item.role}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="gx-carousel-controls">
            <button
              type="button"
              className="gx-circle-btn"
              onClick={() => setCarouselIdx((i) => (i - 1 + testiVideos.length) % testiVideos.length)}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="gx-circle-btn"
              onClick={() => setCarouselIdx((i) => (i + 1) % testiVideos.length)}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 9. Upcoming Scaling Workshops */}
      <section className="gx-section-cream">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="gx-section-title">Upcoming Scaling Workshops</h2>
          <p style={{ color: '#475569', fontSize: 15.5, marginTop: 10 }}>
            Small rooms capped at 60 founders so every cohort fills quickly. Here&apos;s what&apos;s open right now:
          </p>

          <div className="gx-dates-grid">
            {WORKSHOP_DATA.upcomingDates.map((d) => (
              <div
                key={d.id}
                className={`gx-date-card ${d.status}`}
                onClick={d.status === 'open' ? scrollToBooking : undefined}
                style={{ cursor: d.status === 'open' ? 'pointer' : 'default' }}
              >
                {d.status === 'soldout' && <span className="gx-soldout-pill">SOLD OUT</span>}
                <div className="gx-date-title">{d.dates}</div>
                <span className="gx-date-status">{d.seatsLabel}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Industries (NO Gym) + 2-Step Booking Form */}
      <section id="workshop-booking" className="gx-section-sand">
        <div className="container">
          <div className="gx-booking-section-grid">
            <div>
              <span className="gx-eyebrow">THE SCALING WORKSHOP</span>
              <h2 className="gx-section-title" style={{ marginBottom: 16 }}>
                Owners at your level, in industries like yours
              </h2>
              <p style={{ fontSize: 15.5, lineHeight: 1.65, color: '#334155', margin: 0 }}>
                The mechanics are the same whether you&apos;re in services, construction, real estate,
                or B2B. We group the room by revenue stage so the founder beside you is solving
                problems your size.
              </p>

              <div className="gx-industries-grid">
                {WORKSHOP_DATA.industries.map((ind) => (
                  <div key={ind} className="gx-industry-tile">
                    {ind}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <BookingWidget
                heading="Pick a time below"
                subHeading="Choose a slot for a short call with our team to see if you're a fit and confirm your seat."
                meetingTitle="Growthryx Scaling Workshop Meeting"
                sourcePage="workshop-page"
                productInterest="Growthryx 2-Day Scaling Workshop"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11. Where it happens */}
      <section className="gx-section-cream">
        <div className="container">
          <div className="gx-objection-grid">
            <div>
              <h2 className="gx-section-title" style={{ marginBottom: 14 }}>
                {WORKSHOP_DATA.locationHeadline}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.65, color: '#334155', margin: 0 }}>
                {WORKSHOP_DATA.locationBody}
              </p>
            </div>
            <div>
              <img src={WORKSHOP_DATA.locationImage} alt="Growthryx Executive Room" />
            </div>
          </div>
        </div>
      </section>

      {/* 12. Verified Reviews */}
      <section className="gx-section-sand">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="gx-eyebrow">DON&apos;T TAKE OUR WORD FOR IT</span>
          <h2 className="gx-section-title">See what founders are saying</h2>
          <p style={{ color: '#475569', fontSize: 15, marginTop: 8 }}>
            Verified reviews from founders across industries like yours.
          </p>

          <div className="gx-reviews-grid" style={{ textAlign: 'left' }}>
            {WORKSHOP_DATA.reviews.map((rev) => (
              <div key={rev.name} className="gx-review-card">
                <div>
                  <div className="gx-stars">★★★★★</div>
                  <p>{rev.quote}</p>
                </div>
                <div className="gx-review-author">
                  <strong>{rev.name}</strong>
                  <span>Verified Review • {rev.industry}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Story Modal */}
      {(activeVideo || heroVideoOpen) && (
        <div
          className="gx-video-modal-backdrop"
          onClick={() => {
            setActiveVideo(null);
            setHeroVideoOpen(false);
          }}
        >
          <div className="gx-video-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gx-video-modal-close"
              onClick={() => {
                setActiveVideo(null);
                setHeroVideoOpen(false);
              }}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
            <div className="gx-video-modal-body">
              <img
                src={activeVideo ? activeVideo.image : WORKSHOP_DATA.heroVideoPoster}
                alt={activeVideo ? activeVideo.author : WORKSHOP_DATA.heroVideoTitle}
              />
              <div className="gx-video-modal-overlay">
                <span className="gx-eyebrow" style={{ color: '#e5c163' }}>
                  {activeVideo ? `${activeVideo.revenue} • ${activeVideo.role}` : 'WORKSHOP PREVIEW'}
                </span>
                <h3>{activeVideo ? activeVideo.caption : WORKSHOP_DATA.heroVideoTitle}</h3>
                <p>
                  {activeVideo
                    ? activeVideo.summary
                    : 'This video preview is ready to swap with your real MP4 or YouTube embed link anytime.'}
                </p>
                <button
                  type="button"
                  className="gx-btn-primary"
                  onClick={() => {
                    setActiveVideo(null);
                    setHeroVideoOpen(false);
                    scrollToBooking();
                  }}
                >
                  Book Your Strategy Call <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
