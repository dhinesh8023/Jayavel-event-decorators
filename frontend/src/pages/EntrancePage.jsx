import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
  Maximize2,
  Sparkles,
  X
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { usePlatform } from '../context/PlatformContext';
import { FloatingActions } from '../components/FloatingActions';
import { BrandLogo } from '../components/BrandLogo';
import { AnimatedBackdrop } from '../components/AnimatedBackdrop';
import { Carousel360 } from '../components/Carousel360';
import { ThemeToggleButton } from '../components/ThemeToggleButton';

export function EntrancePage() {
  const navigate = useNavigate();
  const {
    setBookingServiceMode,
    siteEntrancePhotos: ENTRANCE_PHOTOS,
    siteEntranceVideos: ENTRANCE_VIDEOS
  } = usePlatform();
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleBookEntrance = () => {
    setBookingServiceMode('decoration');
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById('booking');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 250);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', background: 'var(--bg-ivory)' }}>
      <AnimatedBackdrop imageUrl="/images/entrance/entrance-2-welcome-corridor.jpg" opacity={0.28} />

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
                Entrance Decoration Subpage
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <ThemeToggleButton />
            <button type="button" onClick={handleBookEntrance} className="btn-gold btn-sm">
              <CalendarCheck size={15} />
              Book Entrance Decor
            </button>
          </div>
        </div>
      </header>

      <main style={{ position: 'relative', zIndex: 2, padding: '2.25rem 1rem 5rem' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', display: 'grid', gap: '2.25rem' }}>
          {/* Hero Card */}
          <section className="glass-panel-strong" style={{ padding: 'clamp(1.35rem, 3.5vw, 2.5rem)' }}>
            <span className="section-eyebrow">
              <Sparkles size={14} />
              Jayavel Wedding Events · Entrance Subpage
            </span>
            <h1 className="section-title" style={{ marginBottom: '0.6rem' }}>
              Grand Wedding Entrance &amp; Welcome Corridor Decorations
            </h1>
            <p className="section-subtitle" style={{ marginBottom: '1.1rem' }}>
              Explore all <strong>5 uploaded entrance photographs</strong> and{' '}
              <strong>4 live entrance walkthrough videos</strong> designed by{' '}
              <strong>Owner {BUSINESS_INFO.leadership.owner}</strong> &amp;{' '}
              <strong>Co-Owner {BUSINESS_INFO.leadership.coOwner}</strong> in Dharmapuri—including
              traditional welcome statues, Ganesha altars, botanical urns, banana-tree gates, and
              illuminated fairy-light tunnels.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
              <a href="#entrance-videos" className="btn-gold btn-sm">
                <Film size={15} />
                Watch 4 Entrance Videos
              </a>
              <a href="#entrance-photos" className="btn-outline-gold btn-sm">
                <ImageIcon size={15} />
                Browse 5 Entrance Photos
              </a>
              <button type="button" onClick={handleBookEntrance} className="btn-outline-gold btn-sm">
                <CalendarCheck size={15} />
                Enquire Now
              </button>
            </div>
          </section>

          {/* 360° Entrance Carousel (Always rotating, Manual Stop + 10s Auto-Resume) */}
          <section className="glass-panel" style={{ padding: 'clamp(1rem, 3vw, 1.75rem)' }}>
            <Carousel360
              items={ENTRANCE_PHOTOS}
              title="360° Entrance Decoration Preview"
              subtitle="Always rotating 360° — click Stop or tap any photo to inspect (resumes in 10s)."
              onSelectItem={(item) => setLightboxPhoto(item)}
              cardWidth="clamp(160px, 22vw, 240px)"
              cardHeight="clamp(160px, 22vw, 220px)"
              stageHeight="clamp(240px, 38vw, 340px)"
              desktopRadius={290}
              tabletRadius={220}
              mobileRadius={155}
            />
          </section>

          {/* All 4 Uploaded Entrance Videos */}
          <section id="entrance-videos" className="glass-panel" style={{ padding: 'clamp(1.25rem, 3.5vw, 2.25rem)' }}>
            <span className="section-eyebrow">
              <Film size={14} />
              Live Entrance Walkthroughs (4 Videos)
            </span>
            <h2 className="font-display" style={{ fontSize: '1.65rem', marginBottom: '0.4rem' }}>
              Entrance Decoration Video Showcase
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.35rem' }}>
              Play any uploaded walkthrough video directly below to inspect real lighting, guest
              walkways, and entrance styling.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
                gap: '1.2rem'
              }}
            >
              {ENTRANCE_VIDEOS.map((vid) => (
                <article
                  key={vid.id}
                  className="ivory-card"
                  style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                >
                  <div style={{ background: '#1F1A17', aspectRatio: '16 / 10' }}>
                    <video
                      src={vid.src}
                      poster={vid.poster}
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
                  <div style={{ padding: '1rem' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.3rem' }}>{vid.title}</h3>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      {vid.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* All 5 Uploaded Entrance Photographs */}
          <section id="entrance-photos" className="glass-panel" style={{ padding: 'clamp(1.25rem, 3.5vw, 2.25rem)' }}>
            <span className="section-eyebrow">
              <ImageIcon size={14} />
              Uploaded Entrance Photographs (5 Photos)
            </span>
            <h2 className="font-display" style={{ fontSize: '1.65rem', marginBottom: '0.4rem' }}>
              Entrance Decoration Photo Gallery
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.35rem' }}>
              Every uploaded photograph is displayed cleanly without distortion. Click any photo to
              view full-screen.
            </p>

            <div className="responsive-grid-cards">
              {ENTRANCE_PHOTOS.map((photo) => (
                <article
                  key={photo.id}
                  className="ivory-card"
                  style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                >
                  <div
                    onClick={() => setLightboxPhoto(photo)}
                    style={{
                      cursor: 'pointer',
                      background: 'var(--bg-frame)',
                      height: '300px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                      borderBottom: '1px solid var(--border-sand)'
                    }}
                  >
                    <img
                      src={photo.image}
                      alt={photo.title}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        display: 'block'
                      }}
                    />
                  </div>
                  <div style={{ padding: '1.05rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <span
                      style={{
                        alignSelf: 'flex-start',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        color: 'var(--accent-gold-dark)',
                        background: 'rgba(176,141,87,0.12)',
                        padding: '0.18rem 0.58rem',
                        borderRadius: '999px',
                        marginBottom: '0.45rem'
                      }}
                    >
                      {photo.category}
                    </span>
                    <h3 style={{ fontSize: '1.12rem', marginBottom: '0.35rem' }}>{photo.title}</h3>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', flex: 1 }}>
                      {photo.subtitle}
                    </p>
                    <div style={{ display: 'flex', gap: '0.55rem', marginTop: '0.85rem' }}>
                      <button
                        type="button"
                        onClick={() => setLightboxPhoto(photo)}
                        className="btn-outline-gold btn-sm"
                        style={{ flex: 1 }}
                      >
                        <Maximize2 size={14} />
                        Zoom
                      </button>
                      <button
                        type="button"
                        onClick={handleBookEntrance}
                        className="btn-gold btn-sm"
                        style={{ flex: 1 }}
                      >
                        <CalendarCheck size={14} />
                        Enquire
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Fullscreen Photo Lightbox */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxPhoto(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: 'rgba(41,35,31,0.78)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong"
            style={{
              maxWidth: '880px',
              width: '100%',
              maxHeight: '92vh',
              overflowY: 'auto',
              padding: '1.25rem',
              background: 'var(--bg-card)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-gold-dark)' }}>
                  {lightboxPhoto.category}
                </div>
                <h3 className="font-display" style={{ fontSize: '1.35rem' }}>{lightboxPhoto.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close lightbox"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '999px',
                  border: '1px solid var(--border-sand)',
                  background: 'var(--bg-ivory)',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={lightboxPhoto.image}
              alt={lightboxPhoto.title}
              style={{
                width: '100%',
                maxHeight: '70vh',
                objectFit: 'contain',
                borderRadius: '12px',
                background: 'var(--bg-frame)',
                display: 'block'
              }}
            />
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
              {lightboxPhoto.subtitle}
            </p>
            {ENTRANCE_PHOTOS.length > 1 && (() => {
              const currentIdx = ENTRANCE_PHOTOS.findIndex((p) => p.id === lightboxPhoto.id);
              const prevIdx = (currentIdx - 1 + ENTRANCE_PHOTOS.length) % ENTRANCE_PHOTOS.length;
              const nextIdx = (currentIdx + 1) % ENTRANCE_PHOTOS.length;
              return (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                    marginTop: '1rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-sand)'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(ENTRANCE_PHOTOS[prevIdx])}
                    className="btn-outline-gold btn-sm"
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {currentIdx + 1} / {ENTRANCE_PHOTOS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(ENTRANCE_PHOTOS[nextIdx])}
                    className="btn-gold btn-sm"
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      <FloatingActions />
    </div>
  );
}
