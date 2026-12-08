import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarCheck,
  Crown,
  Film,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { usePlatform } from '../context/PlatformContext';
import { FloatingActions } from '../components/FloatingActions';
import { BrandLogo } from '../components/BrandLogo';
import { AnimatedBackdrop } from '../components/AnimatedBackdrop';
import { ThemeToggleButton } from '../components/ThemeToggleButton';

export function StageVideosPage() {
  const navigate = useNavigate();
  const {
    setSelectedModel,
    setBookingServiceMode,
    siteStageVideos: STAGE_DECOR_VIDEOS
  } = usePlatform();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleBookModel = (model) => {
    setSelectedModel(model);
    setBookingServiceMode('decoration');
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById('booking');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 250);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', background: 'var(--bg-ivory)' }}>
      <AnimatedBackdrop imageUrl="/images/backgrounds/bg-stage-3.jpg" opacity={0.28} />

      {/* Sticky Subpage Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          background: 'var(--bg-header)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid var(--border-sand)',
          padding: '0.75rem 1.15rem'
        }}
      >
        <div
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <Link to="/" className="btn-outline-gold btn-sm">
              <ArrowLeft size={15} />
              Back to Main Site
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <BrandLogo variant="wedding" size={36} />
              <span className="font-display" style={{ fontWeight: 700, fontSize: '1rem' }}>
                Stage Decoration Videos Subpage
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <ThemeToggleButton />
            <Link to="/decorations/entrance" className="btn-outline-gold btn-sm">
              Entrance Subpage
              <ArrowRight size={14} />
            </Link>
            <button
              type="button"
              onClick={() => handleBookModel(STAGE_DECOR_VIDEOS[0].model)}
              className="btn-gold btn-sm"
            >
              <CalendarCheck size={15} />
              Book Stage Decor
            </button>
          </div>
        </div>
      </header>

      <main style={{ position: 'relative', zIndex: 2, padding: '2.25rem 1rem 5rem' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', display: 'grid', gap: '2rem' }}>
          {/* Hero Intro */}
          <section className="glass-panel-strong" style={{ padding: 'clamp(1.35rem, 3.5vw, 2.5rem)' }}>
            <span className="section-eyebrow">
              <Film size={14} />
              Wedding Decorations · 6 Live Stage Videos
            </span>
            <h1 className="section-title" style={{ marginBottom: '0.6rem' }}>
              Wedding Stage Decoration Video Showcase
            </h1>
            <p className="section-subtitle" style={{ marginBottom: '1rem' }}>
              Watch real venue walkthroughs for{' '}
              <strong>Decor 1, Decor 2, Decor 4, Decor 5, Decor 6, and Decor 13</strong> created by{' '}
              <strong>Owner {BUSINESS_INFO.leadership.owner}</strong> &amp;{' '}
              <strong>Co-Owner {BUSINESS_INFO.leadership.coOwner}</strong>. Each video links
              directly to its exact JSD stage model and price so you can enquire in one click.
            </p>
          </section>

          {/* All 6 Uploaded Stage Decoration Videos */}
          <section className="glass-panel" style={{ padding: 'clamp(1.25rem, 3.5vw, 2.25rem)' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                gap: '1.35rem'
              }}
            >
              {STAGE_DECOR_VIDEOS.map((item) => (
                <article
                  key={item.id}
                  className="ivory-card"
                  style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                >
                  <div style={{ background: '#1F1A17', aspectRatio: '16 / 10' }}>
                    <video
                      src={item.src}
                      poster={item.model.image}
                      controls
                      playsInline
                      preload="metadata"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        display: 'block'
                      }}
                    />
                  </div>

                  <div style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.45rem'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          color: 'var(--accent-gold-dark)',
                          background: 'rgba(176,141,87,0.14)',
                          padding: '0.2rem 0.62rem',
                          borderRadius: '999px'
                        }}
                      >
                        {item.model.modelNo}
                      </span>
                      <span
                        className="font-display"
                        style={{ fontSize: '1.18rem', fontWeight: 700, color: 'var(--accent-gold-dark)' }}
                      >
                        {item.model.priceLabel}
                      </span>
                    </div>

                    <h2 style={{ fontSize: '1.18rem', marginBottom: '0.35rem' }}>{item.title}</h2>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', flex: 1 }}>
                      {item.description}
                    </p>

                    <div
                      style={{
                        marginTop: '0.75rem',
                        paddingTop: '0.7rem',
                        borderTop: '1px solid var(--border-sand)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-warm-grey)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Sparkles size={13} color="#B08D57" />
                        {item.model.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleBookModel(item.model)}
                        className="btn-gold btn-sm"
                      >
                        <CalendarCheck size={14} />
                        Enquire {item.model.modelNo}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <FloatingActions />
    </div>
  );
}
