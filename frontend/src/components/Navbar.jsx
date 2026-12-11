import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, RotateCcw, Eye, ShieldCheck, CalendarCheck } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { BUSINESS_INFO } from '../data/businessInfo';
import { DualBrandLogos } from './BrandLogo';
import { ThemeToggleButton } from './ThemeToggleButton';
import { LanguageDropdown } from './LanguageDropdown';
import { UI_TEXT } from '../data/translations';

const NAV_ITEMS = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'decorations', key: 'decorations' },
  { id: 'catering', key: 'catering' },
  { id: 'packages', key: 'packages' },
  { id: 'booking', key: 'booking' },
  { id: 'contact', key: 'contact' }
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    activeSection,
    triggerCameraReset,
    immersivePreview,
    setImmersivePreview,
    language,
    toggleLanguage
  } = usePlatform();

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        background: 'var(--bg-header)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-sand)'
      }}
    >
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '0.62rem 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem'
        }}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0 }}
        >
          <DualBrandLogos size={38} gap={-10} />
          <div style={{ lineHeight: 1.15, overflow: 'hidden' }}>
            <div
              className="font-display"
              style={{
                fontSize: '0.96rem',
                fontWeight: 700,
                color: 'var(--text-espresso)',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                overflow: 'hidden'
              }}
            >
              {BUSINESS_INFO.shortBrand} · JAYAVEL
            </div>
            <div
              style={{
                fontSize: '0.68rem',
                color: 'var(--accent-gold-dark)',
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                fontWeight: 600
              }}
            >
              Wedding Events &amp; Catering
            </div>
          </div>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="desktop-nav-links"
          style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                style={{
                  background: isActive ? 'rgba(176, 141, 87, 0.14)' : 'transparent',
                  border: 'none',
                  padding: '0.42rem 0.68rem',
                  borderRadius: '999px',
                  fontSize: '0.83rem',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? 'var(--accent-gold-dark)' : 'var(--text-espresso)',
                  cursor: 'pointer'
                }}
              >
                {UI_TEXT[language]?.nav?.[item.key] || item.key}
              </button>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <LanguageDropdown />
          <ThemeToggleButton />

          <button
            type="button"
            onClick={() => setImmersivePreview((v) => !v)}
            title="Toggle 3D Backdrop View"
            className="btn-outline-gold btn-sm hide-on-xs"
            style={{ padding: '0.42rem 0.78rem', whiteSpace: 'nowrap' }}
          >
            <Eye size={15} />
            <span className="hide-on-md">{immersivePreview ? 'Content' : '3D View'}</span>
          </button>

          <button
            type="button"
            onClick={triggerCameraReset}
            title="Reset 3D Camera"
            className="btn-outline-gold btn-sm hide-on-md"
            style={{ padding: '0.42rem 0.6rem' }}
            aria-label="Reset 3D Camera"
          >
            <RotateCcw size={15} />
          </button>

          <Link
            to="/admin"
            className="btn-outline-gold btn-sm hide-on-sm"
            style={{ padding: '0.42rem 0.85rem' }}
          >
            <ShieldCheck size={15} />
            <span>Admin</span>
          </Link>

          <button
            type="button"
            onClick={() => scrollTo('booking')}
            className="btn-gold btn-sm hide-on-sm"
            style={{ whiteSpace: 'nowrap' }}
          >
            <CalendarCheck size={15} />
            <span>Book Event</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="mobile-menu-btn"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-sand)',
              borderRadius: '10px',
              padding: '0.45rem',
              cursor: 'pointer',
              color: 'var(--text-espresso)'
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{
            padding: '0.9rem 1rem 1.2rem',
            borderTop: '1px solid var(--border-sand)',
            background: 'var(--bg-card)',
            display: 'grid',
            gap: '0.5rem'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.45rem' }}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                style={{
                  textAlign: 'left',
                  padding: '0.58rem 0.8rem',
                  borderRadius: '10px',
                  border: '1px solid var(--border-sand)',
                  background: activeSection === item.id ? 'var(--bg-cream)' : 'var(--bg-ivory)',
                  fontWeight: 500,
                  fontSize: '0.86rem',
                  cursor: 'pointer'
                }}
              >
                {UI_TEXT[language]?.nav?.[item.key] || item.key}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
            <Link
              to="/decorations/entrance"
              onClick={() => setMobileOpen(false)}
              className="btn-outline-gold btn-sm"
              style={{ flex: 1 }}
            >
              Entrance Decor
            </Link>
            <Link
              to="/decorations/stage-videos"
              onClick={() => setMobileOpen(false)}
              className="btn-outline-gold btn-sm"
              style={{ flex: 1 }}
            >
              Stage Videos
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="btn-gold btn-sm"
              style={{ flex: 1 }}
            >
              <ShieldCheck size={15} />
              Admin Page
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                triggerCameraReset();
              }}
              className="btn-outline-gold btn-sm"
            >
              <RotateCcw size={15} />
              Reset 3D
            </button>
          </div>
        </div>
      )}

      <style>{`
        .mobile-menu-btn { display: none; }
        @media (max-width: 1120px) {
          .desktop-nav-links { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
          .hide-on-md { display: none !important; }
        }
        @media (max-width: 640px) {
          .hide-on-sm { display: none !important; }
        }
        @media (max-width: 440px) {
          .hide-on-xs { display: none !important; }
        }
      `}</style>
    </header>
  );
}
