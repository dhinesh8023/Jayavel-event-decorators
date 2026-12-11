import { Award, HeartHandshake, Sparkles, Utensils, Users, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { BrandLogo } from '../components/BrandLogo';
import { usePlatform } from '../context/PlatformContext';

const STRENGTHS_EN = [
  {
    icon: Sparkles,
    title: '32+ Stage Designs',
    text: 'Royal florals, backlit petals, golden arches & Tamil mandapam themes.'
  },
  {
    icon: Utensils,
    title: 'Hygienic Catering',
    text: 'Authentic Veg banana-leaf virundhu & grand Non-Veg feasts.'
  },
  {
    icon: HeartHandshake,
    title: 'Owner Supervision',
    text: 'Personally overseen by Owner M. Jayavel & Co-Owner J. Sudha.'
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Pricing',
    text: 'Clear stage model prices & itemized quotations for your event.'
  }
];

const STRENGTHS_TA = [
  {
    icon: Sparkles,
    title: '32+ மேடை அலங்காரங்கள்',
    text: 'பூ அலங்காரம், கோல்டன் ஆர்ச்சுகள் & பாரம்பரிய தமிழ் மண்டபம்.'
  },
  {
    icon: Utensils,
    title: 'சுத்தமான சமையல் சேவை',
    text: 'வாழை இலை சைவ விருந்து & அசைவ விருந்து வகைகள்.'
  },
  {
    icon: HeartHandshake,
    title: 'நேரடி கண்காணிப்பு',
    text: 'உரிமையாளர்கள் M. ஜெயவேல் & J. சுதா நேரடி மேற்பார்வை.'
  },
  {
    icon: ShieldCheck,
    title: 'தெளிவான விலை விபரம்',
    text: 'மறைமுக கட்டணமின்றி நேரடி மாடல் விலைகள்.'
  }
];

export function AboutSection() {
  const { language } = usePlatform();
  const isTa = language === 'ta';
  const STRENGTHS = isTa ? STRENGTHS_TA : STRENGTHS_EN;

  return (
    <section id="about" className="section-shell">
      <div className="section-container">
        <div className="glass-panel" style={{ padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
          <span className="section-eyebrow">
            {isTa ? 'எங்களைப் பற்றி · தருமபுரி, தமிழ்நாடு' : 'About Us · Dharmapuri, Tamil Nadu'}
          </span>
          <h2 className="section-title">
            {isTa
              ? 'பாரம்பரியமும் அழகும் நிறைந்த திருமண விழாக்கள்'
              : 'Crafting Timeless Celebrations With Warmth & Grace'}
          </h2>
          <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
            {isTa
              ? `${BUSINESS_INFO.name} — தருமபுரியில் நம்பிக்கைக்குரிய திருமண அலங்காரம் மற்றும் கேட்டரிங் சேவை.`
              : `${BUSINESS_INFO.name} — Trusted wedding stage design & catering in Dharmapuri.`}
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
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.45rem' }}>
                {isTa ? 'எங்கள் கதை' : 'Our Story'}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                {isTa
                  ? 'தருமபுரியில் M. ஜெயவேல் மற்றும் இணை உரிமையாளர் J. சுதா ஆகியோரால் தொடங்கப்பட்ட JSD, திருமண மண்டபங்களை அழகிய விழாக்களாக மாற்றுகிறது.'
                  : 'Founded in Dharmapuri by M. Jayavel alongside Co-Owner J. Sudha, JSD grew from a passion for transforming local marriage halls into unforgettable ceremonial spaces paired with authentic celebratory dining.'}
              </p>
            </div>
            <div className="ivory-card" style={{ padding: '1.35rem', background: 'var(--bg-ivory)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.45rem' }}>
                {isTa ? 'எங்கள் நோக்கம்' : 'Our Mission'}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                {isTa
                  ? 'ஒவ்வொரு குடும்பத்தின் பாரம்பரியத்திற்கும் பட்ஜெட்டிற்கும் ஏற்ப நேரந்தவறாத மேடை அலங்காரம் மற்றும் தரமான சமையல் சேவை.'
                  : 'To deliver stress-free, punctual, and visually refined stage decorations and wholesome catering tailored to every family’s traditions and budget.'}
              </p>
            </div>
            <div className="ivory-card" style={{ padding: '1.35rem', background: 'var(--bg-ivory)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.45rem' }}>
                {isTa ? 'எங்கள் பார்வை' : 'Our Vision'}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                {isTa
                  ? 'தருமபுரியின் மிகவும் நம்பகமான முழுமையான திருமண அலங்காரம் & சமையல் கூட்டாளராகத் திகழ்வது.'
                  : 'To be Dharmapuri’s most trusted full-service wedding events and catering partner—known for craftsmanship, integrity, and lasting family memories.'}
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

        </div>
      </div>
    </section>
  );
}
