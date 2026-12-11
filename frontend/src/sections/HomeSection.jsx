import { motion } from 'framer-motion';
import { CalendarCheck, Compass, Crown, MapPin, ChevronDown, Sparkles, Layers } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { STAGE_BACKGROUNDS } from '../three/BackgroundPlane';
import { usePlatform } from '../context/PlatformContext';
import { BrandLogo } from '../components/BrandLogo';

export function HomeSection() {
  const { manualBgIndex, setManualBgIndex, siteBusinessInfo: BUSINESS_INFO, language = 'en' } = usePlatform();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '6.25rem 1.1rem 2rem',
        position: 'relative'
      }}
    >
      <div />

      <div className="section-container" style={{ width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel"
          style={{
            maxWidth: '730px',
            padding: 'clamp(1.4rem, 4vw, 2.9rem)',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-gold)'
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.85rem',
              marginBottom: '1rem'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
              <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                <Crown size={14} />
                {language === 'ta' ? `${BUSINESS_INFO.shortBrand} · பாரம்பரியம் & அழகு` : `${BUSINESS_INFO.shortBrand} · Est. in Elegance`}
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                  fontWeight: 500
                }}
              >
                <MapPin size={14} color="#B08D57" />
                {BUSINESS_INFO.location}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <BrandLogo variant="wedding" size={56} />
              <BrandLogo variant="catering" size={56} />
            </div>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(1.9rem, 4.8vw, 3.55rem)',
              lineHeight: 1.08,
              color: 'var(--text-espresso)',
              marginBottom: '0.7rem'
            }}
          >
            {BUSINESS_INFO.name}
          </h1>

          <p
            className="font-editorial"
            style={{
              fontSize: 'clamp(1.2rem, 2.4vw, 1.72rem)',
              fontStyle: 'italic',
              fontWeight: 600,
              color: 'var(--accent-gold-dark)',
              marginBottom: '0.9rem'
            }}
          >
            “{language === 'ta' ? 'பாரம்பரியமும் அழகும் நிறைந்த திருமண அலங்காரம் & சமையல்' : BUSINESS_INFO.tagline}”
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.95rem',
              marginBottom: '1.25rem',
              padding: '0.75rem 0.95rem',
              borderRadius: '16px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-gold)',
              maxWidth: '610px'
            }}
          >
            <img
              src="/images/logos/owner-jayavel.jpg"
              alt="M. Jayavel — Founder & Owner"
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: 'top center',
                border: '2.5px solid var(--accent-gold)',
                flexShrink: 0,
                boxShadow: '0 6px 16px rgba(41, 35, 31, 0.18)'
              }}
            />
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.92rem',
                margin: 0
              }}
            >
              {language === 'ta'
                ? 'தருமபுரியில் ராயல் திருமண மேடைகள், வரவேற்பு ஆர்ச்சுகள், பூ அலங்காரம் மற்றும் பாரம்பரிய தென்னிந்திய & வட இந்திய சமையல் சேவை. '
                : 'Curated royal wedding stages, reception arches, bespoke floral artistry, and traditional South & North Indian wedding catering in Dharmapuri. Led by '}
              <strong style={{ color: 'var(--text-espresso)' }}>
                {language === 'ta' ? 'உரிமையாளர்' : 'Owner'} {BUSINESS_INFO.leadership.owner}
              </strong>{' '}
              &amp;{' '}
              <strong style={{ color: 'var(--text-espresso)' }}>
                {language === 'ta' ? 'இணை உரிமையாளர்' : 'Co-Owner'} {BUSINESS_INFO.leadership.coOwner}
              </strong>
              .
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.15rem' }}>
            <button type="button" onClick={() => scrollTo('booking')} className="btn-gold">
              <CalendarCheck size={18} />
              {language === 'ta' ? 'நிகழ்ச்சி முன்பதிவு செய்ய' : 'Book Your Event'}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('decorations')}
              className="btn-outline-gold"
            >
              <Compass size={18} />
              {language === 'ta' ? 'எங்கள் சேவைகளைப் பார்க்க' : 'Explore Our Services'}
            </button>
          </div>

          {/* Interactive 4-Scene 3D Stage Background Switcher */}
          <div
            style={{
              paddingTop: '0.85rem',
              borderTop: '1px solid var(--border-sand)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.45rem'
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.76rem',
                fontWeight: 600,
                color: 'var(--text-muted)',
                marginRight: '0.25rem'
              }}
            >
              <Layers size={14} color="#B08D57" />
              {language === 'ta' ? '3D பின்னணி காட்சி:' : '3D Backdrop Scene:'}
            </span>
            <button
              type="button"
              onClick={() => setManualBgIndex(null)}
              className={`filter-chip ${manualBgIndex === null ? 'active' : ''}`}
              style={{ padding: '0.25rem 0.65rem', fontSize: '0.74rem' }}
            >
              Auto Scroll Transition
            </button>
            {STAGE_BACKGROUNDS.map((bg, idx) => (
              <button
                key={bg.id}
                type="button"
                onClick={() => setManualBgIndex(idx)}
                className={`filter-chip ${manualBgIndex === idx ? 'active' : ''}`}
                style={{ padding: '0.25rem 0.65rem', fontSize: '0.74rem' }}
              >
                Stage {idx + 1}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.78rem',
              color: 'var(--text-warm-grey)',
              marginTop: '0.75rem'
            }}
          >
            <Sparkles size={14} color="#B08D57" />
            <span>
              Your 4 uploaded stage photos transition dynamically with 3D camera depth as you scroll
              from page to page.
            </span>
          </div>
        </motion.div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.25rem' }}>
        <button
          type="button"
          onClick={() => scrollTo('about')}
          style={{
            background: 'var(--bg-glass-strong)',
            border: '1px solid var(--border-gold)',
            borderRadius: '999px',
            padding: '0.48rem 1.1rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.8rem',
            color: 'var(--text-espresso)',
            cursor: 'pointer',
            boxShadow: 'var(--shadow-soft)'
          }}
        >
          <span>Scroll for 3D Stage Transitions</span>
          <ChevronDown size={15} color="#B08D57" />
        </button>
      </div>
    </section>
  );
}
