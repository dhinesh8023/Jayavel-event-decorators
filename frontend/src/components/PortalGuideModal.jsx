import { X, Database, ShieldCheck, UserCheck, Layers } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

export function PortalGuideModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Website Guide, Data Storage and Admin Access"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 65,
        background: 'rgba(41, 35, 31, 0.7)',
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
          maxWidth: '780px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '1.75rem',
          background: 'var(--bg-card)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
          <div>
            <span className="section-eyebrow">Platform Guide · Phase 1 Status</span>
            <h3 className="font-display" style={{ fontSize: '1.7rem' }}>
              How to Use, Data Storage &amp; Admin Access
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide"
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

        <div style={{ display: 'grid', gap: '1rem', marginTop: '1.25rem', fontSize: '0.92rem' }}>
          <div className="ivory-card" style={{ padding: '1.1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              <Layers size={18} color="#B08D57" />
              <span>1. How Customers Use This Website (Phase 1 Live Now)</span>
            </div>
            <p style={{ color: 'var(--text-muted)' }}>
              Scroll through all 10 sections while the Three.js camera glides across your exact uploaded <strong>Model 01</strong> backdrop.
              In <strong>Wedding Decorations</strong>, customers browse all <strong>32 JSD Models</strong> with their exact uploaded photos and prices,
              pick dishes in <strong>Catering Services</strong>, explore the <strong>3D Rotating Gallery</strong>, and click <strong>Enquire Now</strong> to pre-fill the Booking Builder or send a direct WhatsApp enquiry to <strong>{BUSINESS_INFO.contact.primaryPhone}</strong>.
            </p>
          </div>

          <div className="ivory-card" style={{ padding: '1.1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              <Database size={18} color="#B08D57" />
              <span>2. Where Business &amp; Booking Data Are Stored</span>
            </div>
            <p style={{ color: 'var(--text-muted)' }}>
              In Phase 1 (Frontend), the 32 JSD model photos reside in <code>frontend/public/images/models/</code> and static catalog data in <code>frontend/src/data/</code>.
              Starting in <strong>Phase 2</strong>, all dynamic bookings, customer profiles, quotations, Razorpay payments, gallery uploads, blocked calendar dates, and audit logs will be stored securely in <strong>Firebase Firestore</strong> &amp; <strong>Firebase Storage</strong> via the Node.js/Express backend.
            </p>
          </div>

          <div className="ivory-card" style={{ padding: '1.1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              <ShieldCheck size={18} color="#B08D57" />
              <span>3. How Owner Admin Access Works (Phases 2 &amp; 4)</span>
            </div>
            <p style={{ color: 'var(--text-muted)' }}>
              Leadership: <strong>Owner {BUSINESS_INFO.leadership.owner}</strong> &amp; <strong>Co-Owner {BUSINESS_INFO.leadership.coOwner}</strong>.
              Per security best practices, admin login is never validated in frontend JavaScript alone. In Phase 2/4, the backend server will provision the single owner Firebase Admin account (with your requested initial password configured via secure server-side setup/environment variables) and enforce Firebase Auth ID token + custom admin role verification on every admin API route.
            </p>
          </div>

          <div className="ivory-card" style={{ padding: '1.1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              <UserCheck size={18} color="#B08D57" />
              <span>4. Customer Dashboard &amp; Online Payments (Phases 3 &amp; 5)</span>
            </div>
            <p style={{ color: 'var(--text-muted)' }}>
              In Phase 3 &amp; 5, customers will register/log in with Firebase Auth, submit pending enquiries stored in Firestore, track the 8-step status timeline, approve admin quotations, and pay advance amounts via verified Razorpay orders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
