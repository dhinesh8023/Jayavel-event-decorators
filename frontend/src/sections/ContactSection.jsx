import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, MessageCircle, Crown, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { usePlatform } from '../context/PlatformContext';
import { DualBrandLogos } from '../components/BrandLogo';

export function ContactSection() {
  const { setPortalInfoOpen, siteBusinessInfo: BUSINESS_INFO, language = 'en' } = usePlatform();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleWhatsAppContact = (e) => {
    e.preventDefault();
    const text = `Hello ${BUSINESS_INFO.name},\nName: ${name || 'Customer'}\nPhone: ${phone || 'Not provided'}\nMessage: ${message || 'Please share availability & details.'}`;
    window.open(
      `https://wa.me/${BUSINESS_INFO.contact.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="contact" className="section-shell" style={{ paddingBottom: '2.5rem' }}>
      <div className="section-container">
        <div className="glass-panel" style={{ padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
          <span className="section-eyebrow">
            {language === 'ta' ? 'நேரடி தொடர்பு · தருமபுரி' : 'Contact Jayavel · Dharmapuri'}
          </span>
          <h2 className="section-title">
            {language === 'ta' ? 'நேரில் வர அல்லது வாட்ஸ்அப்பில் தொடர்பு கொள்ள' : 'Plan Your Celebration With Us'}
          </h2>
          <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
            Reach Owner <strong>{BUSINESS_INFO.leadership.owner}</strong> &amp; Co-Owner{' '}
            <strong>{BUSINESS_INFO.leadership.coOwner}</strong> directly for hall visits, custom stage
            requests, and catering quotations.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '1.5rem'
            }}
          >
            {/* Contact Cards */}
            <div style={{ display: 'grid', gap: '0.9rem' }}>
              <div className="ivory-card" style={{ padding: '1.15rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
                  <Phone size={18} color="#B08D57" />
                  <strong>Phone &amp; WhatsApp (Verified on JSD Banners)</strong>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.95rem' }}>
                  <a href={`tel:+91${BUSINESS_INFO.contact.primaryPhone}`} style={{ fontWeight: 600, color: 'var(--accent-gold-dark)' }}>
                    {BUSINESS_INFO.contact.primaryPhone}
                  </a>
                  <span>·</span>
                  <a href={`tel:+91${BUSINESS_INFO.contact.secondaryPhone}`} style={{ fontWeight: 600, color: 'var(--accent-gold-dark)' }}>
                    {BUSINESS_INFO.contact.secondaryPhone}
                  </a>
                </div>
              </div>

              <div className="ivory-card" style={{ padding: '1.15rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
                  <MapPin size={18} color="#B08D57" />
                  <strong>Location</strong>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                  {BUSINESS_INFO.contact.address}
                </p>
                <a
                  href={BUSINESS_INFO.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-gold-dark)', textDecoration: 'underline' }}
                >
                  Open RPRS Mahal, Dharmapuri on Google Maps
                </a>
              </div>

              <div className="ivory-card" style={{ padding: '1.15rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.45rem' }}>
                  <Mail size={18} color="#B08D57" />
                  <strong>Email &amp; Social</strong>
                </div>

                <div style={{ display: 'grid', gap: '0.25rem', fontSize: '0.84rem', marginBottom: '0.6rem' }}>
                  {BUSINESS_INFO.contact.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      style={{ color: 'var(--text-espresso)', fontWeight: 500, wordBreak: 'break-word' }}
                    >
                      {email}
                    </a>
                  ))}
                </div>

                <div style={{ display: 'grid', gap: '0.35rem', paddingTop: '0.55rem', borderTop: '1px solid var(--border-sand)' }}>
                  {BUSINESS_INFO.contact.instagrams.map((ig) => (
                    <a
                      key={ig.url}
                      href={ig.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.83rem',
                        fontWeight: 600,
                        color: 'var(--accent-gold-dark)'
                      }}
                    >
                      <Instagram size={15} color="#B08D57" style={{ flexShrink: 0 }} />
                      <span>{ig.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Message Form */}
            <form
              onSubmit={handleWhatsAppContact}
              className="ivory-card"
              style={{ padding: '1.4rem', display: 'grid', gap: '0.9rem' }}
            >
              <h3 style={{ fontSize: '1.25rem' }}>Send a Quick Message</h3>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={language === 'ta' ? 'உங்கள் பெயரை உள்ளிடவும்' : 'Enter your name'}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '10px',
                    border: '1px solid var(--border-sand)',
                    background: 'var(--bg-ivory)'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  {language === 'ta' ? 'தொலைபேசி எண்' : 'Phone Number'}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={language === 'ta' ? 'உங்கள் தொடர்பு எண்' : 'Your contact number'}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '10px',
                    border: '1px solid var(--border-sand)',
                    background: 'var(--bg-ivory)'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                  {language === 'ta' ? 'நிகழ்ச்சி விவரங்கள் / கேள்வி' : 'Event Details / Question'}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={language === 'ta' ? 'திருமண தேதி, JSD மாடல் அல்லது சமையல் விவரம்...' : 'Share your wedding date, preferred JSD model, or catering enquiry...'}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '10px',
                    border: '1px solid var(--border-sand)',
                    background: 'var(--bg-ivory)',
                    resize: 'vertical'
                  }}
                />
              </div>
              <button type="submit" className="btn-gold">
                <MessageCircle size={17} />
                {language === 'ta' ? 'வாட்ஸ்அப் மூலம் முன்பதிவு' : 'Book through WhatsApp'} ({BUSINESS_INFO.contact.primaryPhone})
              </button>
            </form>
          </div>
        </div>

        {/* Luxury Footer */}
        <footer
          className="glass-panel"
          style={{
            marginTop: '1.75rem',
            padding: '1.35rem 1.75rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontSize: '0.84rem',
            color: 'var(--text-muted)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <DualBrandLogos size={36} gap={-8} />
            <span>
              <strong style={{ color: 'var(--text-espresso)' }}>{BUSINESS_INFO.name}</strong> ·{' '}
              Owner: {BUSINESS_INFO.leadership.owner} · Co-Owner: {BUSINESS_INFO.leadership.coOwner} ·{' '}
              {BUSINESS_INFO.location}
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <Link to="/admin" className="btn-gold btn-sm">
              <ShieldCheck size={14} />
              Open Admin Page
            </Link>
            <button
              type="button"
              onClick={() => setPortalInfoOpen(true)}
              className="btn-outline-gold btn-sm"
            >
              Platform Guide
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
