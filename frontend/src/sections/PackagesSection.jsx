import { CheckCircle2, Users, Sparkles, CalendarCheck } from 'lucide-react';
import { PACKAGE_TIERS } from '../data/packagesData';
import { usePlatform } from '../context/PlatformContext';

export function PackagesSection() {
  const { setBookingServiceMode } = usePlatform();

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
          <span className="section-eyebrow">Curated Packages · Customizable</span>
          <h2 className="section-title">Decoration, Catering &amp; Combined Packages</h2>
          <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
            Decoration tiers reflect your exact uploaded JSD model prices (`₹15,000`–`₹35,000`).
            Catering and combined packages use editable pricing configured per guest count in the
            admin quotation flow.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 275px), 1fr))',
              gap: '1.25rem'
            }}
          >
            {PACKAGE_TIERS.map((pkg) => (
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
                  {pkg.category}
                </span>
                <h3 style={{ fontSize: '1.35rem', margin: '0.35rem 0 0.6rem' }}>{pkg.name}</h3>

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
                  Customise &amp; Enquire
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
