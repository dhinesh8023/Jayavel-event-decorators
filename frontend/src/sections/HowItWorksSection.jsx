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

import { usePlatform } from '../context/PlatformContext';

const JOURNEY_STEPS_TA = [
  { icon: Send, title: '1. விசாரணை சமர்ப்பிக்கப்பட்டது', desc: 'அலங்காரம், சமையல் அல்லது இரண்டையும் தேர்ந்தெடுத்து உங்கள் விழா தேதி & விருப்பங்களைச் சமர்ப்பிக்கவும்.' },
  { icon: SearchCheck, title: '2. பரிசீலனையில் உள்ளது', desc: 'உரிமையாளர் M. ஜெயவேல் & இணை உரிமையாளர் J. சுதா மண்டபத் தேதிகள் மற்றும் இடவசதியைச் சரிபார்க்கிறார்கள்.' },
  { icon: FileSpreadsheet, title: '3. விலைப்பட்டியல் தயார்', desc: 'அலங்காரம் & சமையல் தனித்தனி விலைப்பட்டியல் முன்பண விவரத்துடன் அனுப்பப்படும்.' },
  { icon: ThumbsUp, title: '4. ஒப்புதலுக்காக காத்திருக்கிறது', desc: 'உங்கள் வாடிக்கையாளர் டாஷ்போர்டில் விலைப்பட்டியலைச் சரிபார்க்கவும் அல்லது மாற்றம் கோரவும்.' },
  { icon: CreditCard, title: '5. கட்டணத்திற்காக காத்திருக்கிறது', desc: 'நிர்ணயிக்கப்பட்ட முன்பணத்தை Razorpay மூலம் பாதுகாப்பாகச் செலுத்தவும்.' },
  { icon: CheckCircle2, title: '6. உறுதி செய்யப்பட்டது', desc: 'உங்கள் விழா தேதி ஜெயவேல் நிகழ்வு நாட்காட்டியில் எந்த இடையூறும் இன்றி பதிவு செய்யப்படும்.' },
  { icon: Sparkles, title: '7. நிகழ்வு நடைபெறுகிறது', desc: 'மேடை அமைப்பு, பூ அலங்காரம், விளக்குகள் & நேரடி சமையல் சேவை.' },
  { icon: PartyPopper, title: '8. நிறைவடைந்தது', desc: 'இறுதி பில் & ரசீதுடன் மறக்க முடியாத விழா வெற்றிகரமாக நிறைவடைந்தது.' }
];

export function HowItWorksSection() {
  const { language = 'en' } = usePlatform();
  const steps = language === 'ta' ? JOURNEY_STEPS_TA : JOURNEY_STEPS;
  return (
    <section id="how-it-works" className="section-shell">
      <div className="section-container">
        <div className="glass-panel" style={{ padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
          <span className="section-eyebrow">
            {language === 'ta' ? 'எளிய 4-படி செயல்முறை' : 'Transparent Booking Workflow'}
          </span>
          <h2 className="section-title">
            {language === 'ta' ? 'எப்படி முன்பதிவு & செயல்பாடு நடக்கிறது' : 'How Our Booking & Execution Works'}
          </h2>
          <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
            {language === 'ta'
              ? 'தேதி கிடைப்பதை ஜெயவேல் குழு சரிபார்த்த பிறகே முன்பதிவு உறுதி செய்யப்படும்.'
              : 'Every enquiry remains pending until date availability is verified by the Jayavel team—never auto-confirmed without checking overlapping events.'}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 230px), 1fr))',
              gap: '1rem'
            }}
          >
            {steps.map((st) => {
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
