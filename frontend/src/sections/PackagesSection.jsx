import { CheckCircle2, Users, Sparkles, CalendarCheck } from 'lucide-react';
import { PACKAGE_TIERS } from '../data/packagesData';
import { usePlatform } from '../context/PlatformContext';

const PACKAGE_TA_MAP = {
  'Classic JSD Stage Collection': {
    category: 'அலங்கார பேக்கேஜ்கள்',
    name: 'கிளாசிக் JSD மேடை தொகுப்பு',
    priceDisplay: '₹15,000 – ₹20,000 (தேர்ந்தெடுத்த JSD மாடலுக்கு)',
    idealFor: 'உள்ளரங்க மண்டபங்கள், நிச்சயதார்த்தம், வளைகாப்பு & திருமணங்களுக்கு ஏற்றது',
    inclusions: [
      '₹15,000–₹20,000 மதிப்பிலான JSD மாடல்கள் (JSD-001 முதல் 007, 009, 011, 013, 015, 017–020, 022, 023, 032)',
      'பூ மேடை அலங்காரம் & பின்னணி துணி அமைப்பு',
      'சிறப்பு மேடை விளக்கு அமைப்பு',
      'ராயல் ஜோடி சோபா அமைப்பு'
    ],
    customizationNotes: 'LED திரை, கூடுதல் பூக்கள் மற்றும் தனிப்பயன் மோனோகிராம் தீம்கள் கிடைக்கும்.'
  },
  'Signature Grand Stage Collection': {
    category: 'அலங்கார பேக்கேஜ்கள்',
    name: 'சிக்னேச்சர் கிராண்ட் மேடை தொகுப்பு',
    priceDisplay: '₹25,000 – ₹35,000 (தேர்ந்தெடுத்த JSD மாடலுக்கு)',
    idealFor: 'பிரம்மாண்ட வரவேற்பு & பெரிய திருமண மண்டபங்களுக்கு சிறந்தது',
    inclusions: [
      'சிறப்பு மாடல்கள் (JSD-008, 010, 012, 014, 016, 021, 024–031)',
      'ஒளிரும் பேக்லிட் விங்ஸ், மூன்று தங்க ஆர்ச்சுகள் அல்லது சரவிளக்குகள்',
      'முழு மேடை பூ அலங்காரம் & பிளான்டர்கள்',
      'டிசைனர் ஜோடி லவுஞ்ச் / த்ரோன் சோபா'
    ],
    customizationNotes: 'முழு வண்ண மாற்றம், சவுண்ட் & லைட்டிங் மற்றும் நுழைவாயில் அலங்காரம்.'
  },
  'Traditional Veg & Non-Veg Event Catering': {
    category: 'சமையல் பேக்கேஜ்கள்',
    name: 'பாரம்பரிய சைவ & அசைவ விழா சமையல்',
    priceDisplay: '[ஒரு தட்டு விலை — நிர்வாக விலைப்பட்டியலில் நிர்ணயிக்கப்படும்]',
    idealFor: 'நிர்வாக பேக்கேஜ் மேலாண்மையில் மாற்றக்கூடியது',
    inclusions: [
      '100 முதல் 2,000+ விருந்தினர்கள் வரை ஏற்பாடு',
      'வரவேற்பு பானங்கள், ஸ்டார்ட்டர்கள் & வாழை இலை / பஃபே சேவை',
      'தென்னிந்திய & வட இந்திய சைவ மற்றும் அசைவ உணவுகள்',
      'பாரம்பரிய இனிப்புகள், பாயசம் & ஐஸ்கிரீம்',
      'சீருடை அணிந்த பரிமாறும் பணியாளர்கள் & சுகாதார மேலாண்மை'
    ],
    customizationNotes: 'சமையல் பிரிவில் உணவுகளைத் தேர்ந்தெடுத்து தனிப்பயன் விலைப்பட்டியல் பெறுங்கள்.'
  },
  'Complete Jayavel Wedding Events & Catering Bundle': {
    category: 'இணைந்த திருமண பேக்கேஜ்கள்',
    name: 'முழுமையான ஜெயவேல் திருமண அலங்காரம் & சமையல் தொகுப்பு',
    priceDisplay: '[இணைந்த பேக்கேஜ் விலை — தனிப்பயன் விலைப்பட்டியல்]',
    idealFor: 'நிர்வாக பேக்கேஜ் மேலாண்மையில் மாற்றக்கூடியது',
    inclusions: [
      'முழு நாள் முகூர்த்தம் + வரவேற்பு (விருப்ப விருந்தினர் எண்ணிக்கை)',
      'தேர்ந்தெடுத்த JSD மேடை மாடல் + நுழைவாயில் & விளக்கு ஒருங்கிணைப்பு',
      'முழு சைவ / அசைவ சமையல் சேவை & லைவ் கவுண்டர்கள்',
      'உரிமையாளர் M. ஜெயவேல் & இணை உரிமையாளர் J. சுதா நேரடி ஒருங்கிணைப்பு',
      'தருமபுரி & சுற்றுவட்டாரங்களில் முழுமையான விழா ஏற்பாடு'
    ],
    customizationNotes: 'எந்த JSD மாடலையும் எந்த உணவு மெனுவுடனும் இணைத்து முன்பதிவு செய்யுங்கள்.'
  }
};

export function PackagesSection() {
  const { setBookingServiceMode, language = 'en' } = usePlatform();

  const handleSelectPackage = (pkg) => {
    if (pkg.id.includes('decor')) setBookingServiceMode('decoration');
    else if (pkg.id.includes('catering')) setBookingServiceMode('catering');
    else setBookingServiceMode('both');

    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="packages" className="section-shell">
      <div className="section-container">
        <div className="glass-panel" style={{ padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
          <span className="section-eyebrow">
            {language === 'ta' ? 'சிறப்பு தொகுப்புகள் · தனிப்பயனாக்கம்' : 'Curated Packages · Customizable'}
          </span>
          <h2 className="section-title">
            {language === 'ta' ? 'அலங்காரம், சமையல் & இணைந்த பேக்கேஜ்கள்' : 'Decoration, Catering & Combined Packages'}
          </h2>
          <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
            {language === 'ta'
              ? 'உங்கள் JSD மேடை மாடல் விலைகள் (₹15,000–₹35,000) மற்றும் விருந்தினர் எண்ணிக்கைக்கு ஏற்ப சமையல் பேக்கேஜ்கள்.'
              : 'Decoration tiers reflect your exact uploaded JSD model prices (`₹15,000`–`₹35,000`). Catering and combined packages use editable pricing configured per guest count in the admin quotation flow.'}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 275px), 1fr))',
              gap: '1.25rem'
            }}
          >
            {PACKAGE_TIERS.map((pkg) => {
              const taPkg = language === 'ta' ? PACKAGE_TA_MAP[pkg.name] : null;
              return (
              <div
                key={pkg.id}
                className="ivory-card"
                style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}
              >
                <span
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    color: 'var(--accent-gold-dark)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em'
                  }}
                >
                  {taPkg ? taPkg.category : pkg.category}
                </span>
                <h3 style={{ fontSize: '1.35rem', margin: '0.35rem 0 0.6rem' }}>
                  {taPkg ? taPkg.name : pkg.name}
                </h3>

                <div
                  style={{
                    padding: '0.75rem 0.9rem',
                    borderRadius: '12px',
                    background: 'var(--bg-ivory)',
                    border: '1px solid var(--border-gold)',
                    marginBottom: '0.9rem'
                  }}
                >
                  <div
                    className="font-display"
                    style={{
                      fontSize: pkg.isPricePlaceholder ? '0.92rem' : '1.15rem',
                      fontWeight: 700,
                      color: 'var(--accent-gold-dark)'
                    }}
                  >
                    {pkg.priceDisplay}
                  </div>
                  {pkg.isPricePlaceholder && (
                    <span className="editable-badge" style={{ marginTop: '0.35rem' }}>
                      Editable in Admin Package Management
                    </span>
                  )}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontSize: '0.84rem',
                    color: 'var(--text-muted)',
                    marginBottom: '0.85rem'
                  }}
                >
                  <Users size={15} color="#B08D57" />
                  <span>{pkg.capacity}</span>
                </div>

                <ul style={{ listStyle: 'none', display: 'grid', gap: '0.45rem', fontSize: '0.86rem', flex: 1 }}>
                  {pkg.included.map((line) => (
                    <li key={line} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                      <CheckCircle2 size={15} color="#B08D57" style={{ marginTop: 3, flexShrink: 0 }} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div
                  style={{
                    marginTop: '1rem',
                    paddingTop: '0.8rem',
                    borderTop: '1px solid var(--border-sand)',
                    fontSize: '0.8rem',
                    color: 'var(--text-warm-grey)',
                    marginBottom: '1rem'
                  }}
                >
                  <Sparkles size={13} color="#B08D57" style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  {pkg.customization}
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPackage(pkg)}
                  className="btn-gold"
                  style={{ width: '100%' }}
                >
                  <CalendarCheck size={16} />
                  {language === 'ta' ? 'விருப்பப்படி தேர்வு & விசாரிக்க' : 'Customise & Enquire'}
                </button>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
