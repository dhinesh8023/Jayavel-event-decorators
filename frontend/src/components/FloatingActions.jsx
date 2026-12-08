import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export function FloatingActions() {
  const { siteBusinessInfo: BUSINESS_INFO } = usePlatform();
  const whatsappText = encodeURIComponent(
    `Hello ${BUSINESS_INFO.name} (Dharmapuri), I would like to enquire about Wedding Stage Decoration / Catering Services.`
  );

  return (
    <div
      className="floating-actions-bar"
      style={{
        position: 'fixed',
        right: '0.85rem',
        bottom: '0.9rem',
        zIndex: 45,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        alignItems: 'flex-end'
      }}
    >
      <a
        href={`tel:+91${BUSINESS_INFO.contact.primaryPhone}`}
        title={`Call ${BUSINESS_INFO.contact.primaryPhone}`}
        className="floating-pill"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
          padding: '0.6rem 0.95rem',
          borderRadius: '999px',
          background: 'var(--bg-card)',
          color: 'var(--text-espresso)',
          border: '1px solid var(--accent-gold)',
          boxShadow: 'var(--shadow-elevated)',
          fontSize: '0.82rem',
          fontWeight: 600
        }}
      >
        <Phone size={15} color="#8C6B3B" />
        <span className="floating-label-call">Call {BUSINESS_INFO.contact.primaryPhone}</span>
        <span className="floating-label-short">Call</span>
      </a>

      <a
        href={`https://wa.me/${BUSINESS_INFO.contact.whatsappNumber}?text=${whatsappText}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-pill"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
          padding: '0.68rem 1.05rem',
          borderRadius: '999px',
          background: 'var(--gradient-gold)',
          color: '#FFFDF8',
          border: '1px solid var(--accent-gold-dark)',
          boxShadow: '0 14px 32px rgba(176,141,87,0.38)',
          fontSize: '0.84rem',
          fontWeight: 600
        }}
      >
        <MessageCircle size={17} />
        <span className="floating-label-wa">WhatsApp Enquiry</span>
        <span className="floating-label-short">WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
        style={{
          width: 40,
          height: 40,
          borderRadius: '999px',
          background: 'var(--bg-glass-strong)',
          border: '1px solid var(--border-sand)',
          color: 'var(--text-espresso)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: 'var(--shadow-soft)'
        }}
      >
        <ArrowUp size={16} />
      </button>

      <style>{`
        .floating-label-short { display: none; }
        @media (max-width: 640px) {
          .floating-label-call,
          .floating-label-wa { display: none; }
          .floating-label-short { display: inline; }
          .floating-pill {
            padding: 0.52rem 0.78rem !important;
            font-size: 0.78rem !important;
          }
        }
      `}</style>
    </div>
  );
}
