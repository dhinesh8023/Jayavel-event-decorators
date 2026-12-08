import { Award, HeartHandshake, Sparkles, Utensils, Users, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { BrandLogo } from '../components/BrandLogo';

const STRENGTHS = [
  {
    icon: Sparkles,
    title: 'Tailored Stage Artistry',
    text: '32 documented JSD stage designs spanning royal ivory florals, backlit petals, golden lattice arches, and traditional Tamil mandapam themes.'
  },
  {
    icon: Utensils,
    title: 'Hygienic Authentic Catering',
    text: 'Both pure vegetarian banana-leaf virundhu and grand non-vegetarian feasts crafted with fresh regional ingredients.'
  },
  {
    icon: HeartHandshake,
    title: 'Direct Owner Supervision',
    text: 'Every stage setup and dining service is personally overseen by Owner M. Jayavel and Co-Owner J. Sudha.'
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Pricing & Planning',
    text: 'Clear starting stage model prices with customizable add-ons and itemized quotations tailored to your venue and guest count.'
  }
];

export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <div className="section-container">
        <div className="glass-panel" style={{ padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
          <span className="section-eyebrow">About Us · Dharmapuri, Tamil Nadu</span>
          <h2 className="section-title">Crafting Timeless Celebrations With Warmth &amp; Grace</h2>
          <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
            {BUSINESS_INFO.name} brings together architectural wedding stage design and memorable
            hospitality under one trusted family-led banner in Dharmapuri.
          </p>

          {/* Leadership & Two Divisions */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '1.15rem',
              marginBottom: '2rem'
            }}
          >
            <div className="ivory-card" style={{ padding: '1.35rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.5rem' }}>
                <Users size={18} color="#B08D57" />
                <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-gold-dark)', fontWeight: 600 }}>
                  Leadership
                </span>
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Owner &amp; Co-Owner</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                <strong style={{ color: 'var(--text-espresso)' }}>Owner:</strong> {BUSINESS_INFO.leadership.owner} (Decorations &amp; Catering)
              </p>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                <strong style={{ color: 'var(--text-espresso)' }}>Co-Owner:</strong> {BUSINESS_INFO.leadership.coOwner}
              </p>
            </div>

            {BUSINESS_INFO.divisions.map((div) => (
              <div key={div.id} className="ivory-card" style={{ padding: '1.35rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.65rem', marginBottom: '0.65rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <Award size={18} color="#B08D57" />
                    <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-gold-dark)', fontWeight: 600 }}>
                      Business Division
                    </span>
                  </div>
                  <BrandLogo variant={div.id === 'catering' ? 'catering' : 'wedding'} size={50} />
                </div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.45rem' }}>{div.name}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{div.focus}</p>
              </div>
            ))}
          </div>

          {/* Story, Mission, Vision */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
              gap: '1.15rem',
              marginBottom: '2rem'
            }}
          >
            <div className="ivory-card" style={{ padding: '1.35rem', background: 'var(--bg-ivory)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.45rem' }}>Our Story</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Founded in Dharmapuri by M. Jayavel alongside Co-Owner J. Sudha, JSD grew from a
                passion for transforming local marriage halls into unforgettable ceremonial spaces
                paired with authentic celebratory dining.
              </p>
            </div>
            <div className="ivory-card" style={{ padding: '1.35rem', background: 'var(--bg-ivory)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.45rem' }}>Our Mission</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                To deliver stress-free, punctual, and visually refined stage decorations and
                wholesome catering tailored to every family’s traditions and budget.
              </p>
            </div>
            <div className="ivory-card" style={{ padding: '1.35rem', background: 'var(--bg-ivory)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.45rem' }}>Our Vision</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                To be Dharmapuri’s most trusted full-service wedding events and catering partner—known
                for craftsmanship, integrity, and lasting family memories.
              </p>
            </div>
          </div>

          {/* Why Choose Us */}
          <h3 className="font-display" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
            Why Families Choose Jayavel
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
              gap: '1rem',
              marginBottom: '2rem'
            }}
          >
            {STRENGTHS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="ivory-card" style={{ padding: '1.2rem' }}>
                  <Icon size={20} color="#B08D57" style={{ marginBottom: '0.55rem' }} />
                  <h4 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{item.text}</p>
                </div>
              );
            })}
          </div>

          {/* Editable Statistics Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))',
              gap: '0.9rem'
            }}
          >
            {BUSINESS_INFO.statsPlaceholders.map((stat) => (
              <div
                key={stat.label}
                style={{
                  padding: '1rem 1.15rem',
                  borderRadius: '14px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-gold)'
                }}
              >
                <div className="font-display" style={{ fontSize: '1.45rem', color: 'var(--accent-gold-dark)', fontWeight: 700 }}>
                  {stat.value}
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginTop: '0.15rem' }}>{stat.label}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-warm-grey)', marginTop: '0.25rem' }}>
                  {stat.isPlaceholder ? <span className="editable-badge">{stat.note}</span> : stat.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
