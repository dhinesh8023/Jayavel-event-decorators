import {
  Send,
  SearchCheck,
  FileSpreadsheet,
  ThumbsUp,
  CreditCard,
  CheckCircle2,
  Sparkles,
  PartyPopper
} from 'lucide-react';

const JOURNEY_STEPS = [
  { icon: Send, title: '1. Enquiry Submitted', desc: 'Select Decoration, Catering, or Both and submit your event date & preferences.' },
  { icon: SearchCheck, title: '2. Under Review', desc: 'Owner M. Jayavel & Co-Owner J. Sudha check venue dates and hall capacity.' },
  { icon: FileSpreadsheet, title: '3. Quotation Prepared', desc: 'Itemized decoration & catering quotation with advance configuration is sent.' },
  { icon: ThumbsUp, title: '4. Awaiting Approval', desc: 'Review the itemized quote inside your Customer Dashboard or request edits.' },
  { icon: CreditCard, title: '5. Awaiting Payment', desc: 'Pay the configured advance securely via Razorpay or record approved terms.' },
  { icon: CheckCircle2, title: '6. Confirmed', desc: 'Your date is locked cleanly in the Jayavel Event Calendar without conflicts.' },
  { icon: Sparkles, title: '7. Event In Progress', desc: 'Stage installation, floral setup, lighting & live catering execution on-site.' },
  { icon: PartyPopper, title: '8. Completed', desc: 'Memorable celebration delivered with final invoice & receipt archive.' }
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section-shell">
      <div className="section-container">
        <div className="glass-panel" style={{ padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
          <span className="section-eyebrow">Transparent Booking Workflow</span>
          <h2 className="section-title">How Our Booking &amp; Execution Works</h2>
          <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
            Every enquiry remains pending until date availability is verified by the Jayavel team—never
            auto-confirmed without checking overlapping events.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 230px), 1fr))',
              gap: '1rem'
            }}
          >
            {JOURNEY_STEPS.map((st) => {
              const Icon = st.icon;
              return (
                <div key={st.title} className="ivory-card" style={{ padding: '1.2rem' }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '10px',
                      background: 'rgba(176,141,87,0.14)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.65rem'
                    }}
                  >
                    <Icon size={18} color="#8C6B3B" />
                  </div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: '0.35rem' }}>{st.title}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{st.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
