import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, Compass, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { WorldScene } from '../three/WorldScene';
import { VENUE_ZONES } from '../three/WeddingVenue';
import { usePlatform } from '../context/PlatformContext';
import { BrandLogo } from '../components/BrandLogo';
import { LanguageDropdown } from '../components/LanguageDropdown';
import { ThemeToggleButton } from '../components/ThemeToggleButton';
import { FloatingActions } from '../components/FloatingActions';
import { HomeSection } from '../sections/HomeSection';
import { DecorationsSection } from '../sections/DecorationsSection';
import { CateringSection } from '../sections/CateringSection';
import { ReviewsSection } from '../sections/ReviewsSection';
import { AboutSection } from '../sections/AboutSection';
import { BookingSection } from '../sections/BookingSection';
import { ContactSection } from '../sections/ContactSection';

export function HomePage() {
  const { language = 'en', siteBusinessInfo } = usePlatform();
  const [activeZone, setActiveZone] = useState('entrance');
  const [openDrawerZone, setOpenDrawerZone] = useState(null);
  const wheelLock = useRef(0);

  const currentIdx = VENUE_ZONES.findIndex((z) => z.id === activeZone);
  const currentZoneObj = VENUE_ZONES[currentIdx] || VENUE_ZONES[0];

  const handleSelectZone = (zoneId, openPanel = false) => {
    setActiveZone(zoneId);
    if (openPanel) setOpenDrawerZone(zoneId);
  };

  const handleWheel = (e) => {
    if (openDrawerZone) return;
    const now = Date.now();
    if (now - wheelLock.current < 550) return;
    if (Math.abs(e.deltaY) < 25) return;
    wheelLock.current = now;
    const nextIdx =
      e.deltaY > 0
        ? Math.min(VENUE_ZONES.length - 1, currentIdx + 1)
        : Math.max(0, currentIdx - 1);
    setActiveZone(VENUE_ZONES[nextIdx].id);
  };

  const renderZoneContent = (zoneId) => {
    switch (zoneId) {
      case 'entrance':
        return <HomeSection />;
      case 'mandap':
      case 'showroom':
        return <DecorationsSection />;
      case 'catering':
        return <CateringSection />;
      case 'gallery':
        return <ReviewsSection />;
      case 'about':
        return <AboutSection />;
      case 'booking':
        return (
          <>
            <BookingSection />
            <ContactSection />
          </>
        );
      default:
        return <HomeSection />;
    }
  };

  return (
    <div
      onWheel={handleWheel}
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: '#F7F5F0'
      }}
    >
      {/* Persistent Full-Screen Interactive 3D Wedding Venue */}
      <WorldScene
        activeZone={activeZone}
        onSelectZone={(id) => handleSelectZone(id, true)}
        language={language}
      />

      {/* Compact Top 3D HUD Header */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 30,
          padding: '0.65rem 1.15rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          background: 'rgba(255, 255, 255, 0.78)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(198, 174, 140, 0.35)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', minWidth: 0 }}>
          <BrandLogo variant="decor" size={38} />
          <div style={{ minWidth: 0 }}>
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(0.9rem, 2vw, 1.15rem)',
                fontWeight: 700,
                color: '#292929',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
            >
              {siteBusinessInfo?.shortBrand || 'JAYAVEL WEDDING EVENTS'}
            </div>
            <div style={{ fontSize: '0.72rem', color: '#8C6B3B', fontWeight: 600 }}>
              {language === 'ta' ? currentZoneObj.taLabel : currentZoneObj.label}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <LanguageDropdown />
          <ThemeToggleButton />
          <Link
            to="/admin"
            className="btn-outline-gold btn-sm"
            style={{ padding: '0.38rem 0.65rem', fontSize: '0.78rem' }}
            title="Admin Portal"
          >
            <ShieldCheck size={14} />
            <span className="hide-on-xs">Admin</span>
          </Link>
        </div>
      </header>

      {/* Center-Bottom 3D Zone Action Card & 7-Zone Navigation Dock */}
      <div
        style={{
          position: 'fixed',
          bottom: '1rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 30,
          width: 'min(96vw, 940px)',
          display: 'grid',
          gap: '0.55rem',
          pointerEvents: 'none'
        }}
      >
        <div
          style={{
            pointerEvents: 'auto',
            margin: '0 auto',
            padding: '0.65rem 1.1rem',
            borderRadius: '16px',
            background: 'rgba(255, 255, 255, 0.88)',
            backdropFilter: 'blur(12px)',
            border: '1px solid #C6AE8C',
            boxShadow: '0 14px 32px rgba(41, 41, 41, 0.14)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem'
          }}
        >
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#292929' }}>
              {language === 'ta' ? currentZoneObj.taLabel : currentZoneObj.label}
            </div>
            <div style={{ fontSize: '0.76rem', color: '#6E655E' }}>
              {currentZoneObj.subtitle}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpenDrawerZone(activeZone)}
            className="btn-gold btn-sm"
          >
            <Compass size={15} />
            {language === 'ta' ? 'இந்த பகுதியைத் திறக்க' : 'Explore This Zone'}
          </button>
        </div>

        {/* 7-Zone Horizontal Dock */}
        <div
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            overflowX: 'auto',
            padding: '0.45rem 0.6rem',
            borderRadius: '999px',
            background: 'rgba(255, 255, 255, 0.86)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(198, 174, 140, 0.5)'
          }}
        >
          <button
            type="button"
            onClick={() => setActiveZone(VENUE_ZONES[Math.max(0, currentIdx - 1)].id)}
            disabled={currentIdx === 0}
            className="btn-outline-gold btn-sm"
            style={{ padding: '0.3rem 0.5rem', opacity: currentIdx === 0 ? 0.4 : 1 }}
            aria-label="Previous 3D Zone"
          >
            <ChevronLeft size={15} />
          </button>
          {VENUE_ZONES.map((z) => {
            const active = z.id === activeZone;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => handleSelectZone(z.id, false)}
                className={active ? 'btn-gold btn-sm' : 'btn-outline-gold btn-sm'}
                style={{
                  whiteSpace: 'nowrap',
                  padding: '0.32rem 0.7rem',
                  fontSize: '0.74rem',
                  flexShrink: 0
                }}
              >
                {language === 'ta' ? z.taLabel : z.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setActiveZone(VENUE_ZONES[Math.min(VENUE_ZONES.length - 1, currentIdx + 1)].id)}
            disabled={currentIdx >= VENUE_ZONES.length - 1}
            className="btn-outline-gold btn-sm"
            style={{ padding: '0.3rem 0.5rem', opacity: currentIdx >= VENUE_ZONES.length - 1 ? 0.4 : 1 }}
            aria-label="Next 3D Zone"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* Integrated Zone Experience Overlay */}
      {openDrawerZone && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 55,
            background: 'rgba(41, 35, 31, 0.65)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            flexDirection: 'column',
            padding: 'clamp(0.5rem, 2vw, 1.5rem)'
          }}
        >
          <div
            style={{
              maxWidth: '1240px',
              width: '100%',
              margin: '0 auto',
              flex: 1,
              overflowY: 'auto',
              borderRadius: '20px',
              background: 'var(--bg-ivory)',
              border: '1px solid var(--border-gold)',
              position: 'relative'
            }}
          >
            <div
              style={{
                position: 'sticky',
                top: 0,
                zIndex: 10,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.75rem 1.25rem',
                background: 'var(--bg-card)',
                borderBottom: '1px solid var(--border-sand)'
              }}
            >
              <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--accent-gold-dark)' }}>
                {language === 'ta'
                  ? VENUE_ZONES.find((z) => z.id === openDrawerZone)?.taLabel
                  : VENUE_ZONES.find((z) => z.id === openDrawerZone)?.label}
              </span>
              <button
                type="button"
                onClick={() => setOpenDrawerZone(null)}
                className="btn-outline-gold btn-sm"
                aria-label="Return to 3D Venue"
              >
                <X size={16} />
                {language === 'ta' ? '3D காட்சிக்குத் திரும்பு' : 'Back to 3D Venue'}
              </button>
            </div>
            <div>{renderZoneContent(openDrawerZone)}</div>
          </div>
        </div>
      )}

      <FloatingActions />
    </div>
  );
}
