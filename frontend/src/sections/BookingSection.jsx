import { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Send,
  AlertCircle
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { JSD_MODELS } from '../data/decorationModels';
import { BUSINESS_INFO } from '../data/businessInfo';
import { submitBookingToBackend } from '../services/api';

const STEPS = [
  'Services',
  'Customer',
  'Event Info',
  'Decoration',
  'Catering',
  'Review & Submit'
];

export function BookingSection() {
  const {
    selectedModel,
    setSelectedModel,
    selectedCateringItems,
    bookingServiceMode,
    setBookingServiceMode,
    siteModels: JSD_MODELS,
    siteBusinessInfo: BUSINESS_INFO,
    cateringStaffSalary = 1000,
    language = 'en'
  } = usePlatform();

  const [step, setStep] = useState(0);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedBooking, setSubmittedBooking] = useState(null);

  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    whatsapp: '',
    email: '',
    eventType: 'Wedding Stage & Reception',
    eventDate: '',
    eventTime: '',
    venueName: '',
    venueAddress: '',
    guestCount: '300',
    eventLocation: 'Dharmapuri',
    themePreference: 'Warm Ivory & Champagne Gold',
    colorPreference: '',
    decorNotes: '',
    dietaryPreference: 'Veg & Non-Veg',
    cateringNotes: ''
  });

  const updateField = (key, val) => {
    setFormError('');
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const validateStep = (targetStep = step) => {
    if (targetStep >= 1) {
      if (!form.fullName.trim() || !form.mobile.trim()) {
        setFormError('Please enter your Full Name and Mobile Number.');
        return false;
      }
    }
    if (targetStep >= 2) {
      if (!form.eventDate) {
        setFormError('Please select your Event Date so availability can be checked.');
        return false;
      }
    }
    setFormError('');
    return true;
  };

  const nextStep = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const prevStep = () => {
    setFormError('');
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleBackendSubmit = async () => {
    if (!validateStep(2)) return;
    setSubmitting(true);
    setFormError('');
    try {
      const payload = {
        fullName: form.fullName,
        mobile: form.mobile,
        whatsapp: form.whatsapp || form.mobile,
        email: form.email,
        serviceMode: bookingServiceMode,
        eventType: form.eventType,
        eventDate: form.eventDate,
        eventTime: form.eventTime,
        venueName: form.venueName,
        venueAddress: form.venueAddress,
        eventLocation: form.eventLocation,
        guestCount: Number(form.guestCount || 0),
        decoration:
          bookingServiceMode === 'catering'
            ? null
            : {
                modelId: selectedModel.id,
                modelNo: selectedModel.modelNo,
                title: selectedModel.title,
                modelPrice: selectedModel.price,
                themePreference: form.themePreference,
                colorPreference: form.colorPreference,
                notes: form.decorNotes
              },
        catering:
          bookingServiceMode === 'decoration'
            ? null
            : {
                dietaryPreference: form.dietaryPreference,
                notes: form.cateringNotes,
                items: selectedCateringItems
              }
      };

      const res = await submitBookingToBackend(payload);
      setSubmittedBooking(res.booking);
    } catch (err) {
      setFormError(
        err.message ||
          'Could not connect to the booking server. Ensure the backend is running or send directly via WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const buildWhatsAppUrl = (bookingId = '') => {
    const cateringSummary =
      selectedCateringItems.length > 0
        ? selectedCateringItems.map((i) => i.name).join(', ')
        : 'Custom menu to be discussed';

    const lines = [
      `*BOOKING ENQUIRY — ${BUSINESS_INFO.name}*`,
      bookingId ? `Booking ID: ${bookingId}` : null,
      `Service: ${bookingServiceMode.toUpperCase()}`,
      `Name: ${form.fullName || 'Not specified'}`,
      `Mobile: ${form.mobile || 'Not specified'}`,
      `Event: ${form.eventType} on ${form.eventDate || 'TBD'} (${form.eventTime || 'Time TBD'})`,
      `Venue: ${form.venueName || 'TBD'}, ${form.eventLocation} | Guests: ${form.guestCount}`,
      bookingServiceMode !== 'catering'
        ? `Stage Model: ${selectedModel.modelNo} - ${selectedModel.title} (${selectedModel.priceLabel})`
        : null,
      bookingServiceMode !== 'decoration'
        ? `Catering (${form.dietaryPreference}): ${cateringSummary}`
        : null
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${BUSINESS_INFO.contact.whatsappNumber}?text=${encodeURIComponent(lines)}`;
  };

  const inputStyle = {
    width: '100%',
    padding: '0.68rem 0.9rem',
    borderRadius: '10px',
    border: '1px solid var(--border-sand)',
    background: 'var(--bg-card)',
    fontSize: '0.9rem'
  };

  return (
    <section id="booking" className="section-shell">
      <div className="section-container">
        <div className="glass-panel-strong" style={{ padding: 'clamp(1.25rem, 4vw, 3rem)' }}>
          <span className="section-eyebrow">
            {language === 'ta' ? 'அதிகாரப்பூர்வ முன்பதிவு' : 'Live Customer Booking System'}
          </span>
          <h2 className="section-title">
            {language === 'ta' ? 'உங்கள் திருமணம் / விழாவை முன்பதிவு செய்யுங்கள்' : 'Book Your Event With Jayavel'}
          </h2>
          <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
            Submit your enquiry for Decoration Only, Catering Only, or Both Services. Every booking
            receives a unique ID and stays pending until Owner M. Jayavel &amp; Co-Owner J. Sudha
            verify date availability.
          </p>

          {submittedBooking ? (
            <div
              className="ivory-card"
              style={{
                padding: '1.75rem',
                background: 'var(--bg-card)',
                border: '2px solid var(--accent-gold)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
                <CheckCircle2 size={28} color="#B08D57" />
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-gold-dark)', textTransform: 'uppercase' }}>
                    Enquiry Saved · Status: {submittedBooking.status}
                  </div>
                  <h3 className="font-display" style={{ fontSize: '1.55rem' }}>
                    Booking ID: {submittedBooking.id}
                  </h3>
                </div>
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                Thank you, <strong>{submittedBooking.fullName}</strong>. Your event on{' '}
                <strong>{submittedBooking.eventDate}</strong> has been recorded for Owner review and
                appears immediately in the Admin Portal.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  href={buildWhatsAppUrl(submittedBooking.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <MessageCircle size={17} />
                  Send Copy on WhatsApp ({BUSINESS_INFO.contact.primaryPhone})
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedBooking(null);
                    setStep(0);
                  }}
                  className="btn-outline-gold"
                >
                  Create Another Booking
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Stepper Indicator */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(115px, 1fr))',
                  gap: '0.45rem',
                  marginBottom: '1.5rem'
                }}
              >
                {STEPS.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setStep(idx)}
                    style={{
                      padding: '0.55rem 0.65rem',
                      borderRadius: '12px',
                      border:
                        step === idx
                          ? '1px solid var(--accent-gold-dark)'
                          : '1px solid var(--border-sand)',
                      background:
                        step === idx
                          ? 'var(--gradient-gold)'
                          : idx < step
                            ? 'rgba(176,141,87,0.16)'
                            : 'var(--bg-ivory)',
                      color: step === idx ? '#FFFDF8' : 'var(--text-espresso)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {idx + 1}. {label}
                  </button>
                ))}
              </div>

              {formError && (
                <div
                  role="alert"
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '10px',
                    background: 'rgba(167, 123, 101, 0.16)',
                    border: '1px solid var(--accent-rose)',
                    color: 'var(--text-espresso)',
                    marginBottom: '1rem',
                    fontSize: '0.88rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <AlertCircle size={18} color="#A77B65" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="ivory-card" style={{ padding: 'clamp(1rem, 3vw, 1.5rem)', background: 'var(--bg-ivory)' }}>
                {step === 0 && (
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>
                      {language === 'ta' ? 'படி 1 — தேவையான சேவைகளைத் தேர்ந்தெடுக்கவும்' : 'Step 1 — Select Services Needed'}
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: '0.85rem' }}>
                      {[
                        {
                          id: 'decoration',
                          title: language === 'ta' ? 'அலங்காரம் மட்டும்' : 'Decoration Only',
                          desc: language === 'ta' ? '32 JSD மேடை மாடல்கள், விளக்குகள் & பூ அலங்காரம்.' : 'Select from 32 JSD stage designs, lighting & floral setups.'
                        },
                        {
                          id: 'catering',
                          title: language === 'ta' ? 'சமையல் மட்டும்' : 'Catering Only',
                          desc: language === 'ta' ? 'சைவம் & அசைவம் திருமண விருந்து, லைவ் கவுண்டர்கள் & இனிப்புகள்.' : 'Veg & Non-Veg wedding feasts, live counters & sweets.'
                        },
                        {
                          id: 'both',
                          title: language === 'ta' ? 'அலங்காரம் & சமையல் இரண்டும்' : 'Both Decoration & Catering',
                          desc: language === 'ta' ? 'ஜெயவேல் குழுவின் முழுமையான விழா ஒருங்கிணைப்பு.' : 'Complete end-to-end event coordination by Jayavel.'
                        }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setBookingServiceMode(opt.id)}
                          style={{
                            textAlign: 'left',
                            padding: '1.05rem',
                            borderRadius: '14px',
                            border:
                              bookingServiceMode === opt.id
                                ? '2px solid var(--accent-gold)'
                                : '1px solid var(--border-sand)',
                            background:
                              bookingServiceMode === opt.id ? 'var(--bg-card)' : 'var(--bg-glass)',
                            cursor: 'pointer'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                            <strong>{opt.title}</strong>
                            {bookingServiceMode === opt.id && <CheckCircle2 size={18} color="#B08D57" />}
                          </div>
                          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{opt.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                        {language === 'ta' ? 'முழுப் பெயர் *' : 'Full Name *'}
                      </label>
                      <input
                        style={inputStyle}
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder={language === 'ta' ? 'உங்கள் முழுப் பெயரை உள்ளிடவும்' : 'Enter your full name'}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                        {language === 'ta' ? 'மொபைல் எண் *' : 'Mobile Number *'}
                      </label>
                      <input
                        style={inputStyle}
                        value={form.mobile}
                        onChange={(e) => updateField('mobile', e.target.value)}
                        placeholder={language === 'ta' ? '10 இலக்க மொபைல் எண்' : '10-digit mobile number'}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                        {language === 'ta' ? 'வாட்ஸ்அப் எண்' : 'WhatsApp Number'}
                      </label>
                      <input
                        style={inputStyle}
                        value={form.whatsapp}
                        onChange={(e) => updateField('whatsapp', e.target.value)}
                        placeholder={language === 'ta' ? 'காலியாக விட்டால் மொபைல் எண்ணே எடுத்துக்கொள்ளப்படும்' : 'Same as mobile if blank'}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                        {language === 'ta' ? 'மின்னஞ்சல் முகவரி' : 'Email Address'}
                      </label>
                      <input
                        type="email"
                        style={inputStyle}
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="yourname@example.com"
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                        {language === 'ta' ? 'நிகழ்ச்சி வகை' : 'Event Type'}
                      </label>
                      <select
                        style={inputStyle}
                        value={form.eventType}
                        onChange={(e) => updateField('eventType', e.target.value)}
                      >
                        <option value="Wedding Stage & Reception">
                          {language === 'ta' ? 'திருமண மேடை & வரவேற்பு' : 'Wedding Stage & Reception'}
                        </option>
                        <option value="Reception">{language === 'ta' ? 'வரவேற்பு' : 'Reception'}</option>
                        <option value="Engagement">{language === 'ta' ? 'நிச்சயதார்த்தம்' : 'Engagement'}</option>
                        <option value="Baby Shower">{language === 'ta' ? 'வளைகாப்பு' : 'Baby Shower'}</option>
                        <option value="Birthday">{language === 'ta' ? 'பிறந்தநாள்' : 'Birthday'}</option>
                        <option value="Haldi / Mehendi">{language === 'ta' ? 'ஹல்தி / மெஹந்தி' : 'Haldi / Mehendi'}</option>
                        <option value="Custom Event">{language === 'ta' ? 'மற்ற நிகழ்ச்சிகள்' : 'Custom Event'}</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                        {language === 'ta' ? 'நிகழ்ச்சி தேதி *' : 'Event Date *'}
                      </label>
                      <input
                        type="date"
                        style={inputStyle}
                        value={form.eventDate}
                        onChange={(e) => updateField('eventDate', e.target.value)}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                        {language === 'ta' ? 'நிகழ்ச்சி நேரம் / முகூர்த்தம்' : 'Event Time / Muhurtham'}
                      </label>
                      <input
                        style={inputStyle}
                        value={form.eventTime}
                        onChange={(e) => updateField('eventTime', e.target.value)}
                        placeholder={language === 'ta' ? 'எ.கா., மாலை 6:00 / காலை 7:30' : 'e.g., 6:00 PM / 7:30 AM'}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                        {language === 'ta' ? 'உத்தேச விருந்தினர் எண்ணிக்கை' : 'Estimated Guest Count'}
                      </label>
                      <input
                        type="number"
                        min="20"
                        style={inputStyle}
                        value={form.guestCount}
                        onChange={(e) => updateField('guestCount', e.target.value)}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                        {language === 'ta' ? 'மண்டபம் / இடத்தின் பெயர்' : 'Venue / Mandapam Name'}
                      </label>
                      <input
                        style={inputStyle}
                        value={form.venueName}
                        onChange={(e) => updateField('venueName', e.target.value)}
                        placeholder={language === 'ta' ? 'திருமண மண்டபம் அல்லது இடத்தின் பெயர்' : 'Marriage hall or venue name'}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                        {language === 'ta' ? 'ஊர் / இடம்' : 'Town / Location'}
                      </label>
                      <input
                        style={inputStyle}
                        value={form.eventLocation}
                        onChange={(e) => updateField('eventLocation', e.target.value)}
                        placeholder={language === 'ta' ? 'தருமபுரி / அருகிலுள்ள பகுதி' : 'Dharmapuri / Nearby area'}
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    {bookingServiceMode === 'catering' ? (
                      <p style={{ color: 'var(--text-muted)' }}>
                        You selected <strong>Catering Only</strong>. Proceed to Step 5 or switch to
                        Both Services in Step 1.
                      </p>
                    ) : (
                      <>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1rem', alignItems: 'center' }}>
                          <div>
                            <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                              Choose JSD Stage Model (Exact Price Kept As-Is)
                            </label>
                            <select
                              style={inputStyle}
                              value={selectedModel.id}
                              onChange={(e) => {
                                const found = JSD_MODELS.find((m) => m.id === e.target.value);
                                if (found) setSelectedModel(found);
                              }}
                            >
                              {JSD_MODELS.map((m) => (
                                <option key={m.id} value={m.id}>
                                  {m.modelNo} — {m.title} ({m.priceLabel})
                                </option>
                              ))}
                            </select>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', background: 'var(--bg-card)', padding: '0.65rem', borderRadius: '12px', border: '1px solid var(--border-sand)' }}>
                            <img
                              src={selectedModel.image}
                              alt={selectedModel.modelNo}
                              style={{ width: 96, height: 58, objectFit: 'contain', borderRadius: '8px', background: 'var(--bg-frame)' }}
                            />
                            <div>
                              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{selectedModel.modelNo}</div>
                              <div style={{ fontWeight: 700, color: 'var(--accent-gold-dark)' }}>{selectedModel.priceLabel}</div>
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem' }}>
                          <div>
                            <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                              Colour / Floral Preference
                            </label>
                            <input
                              style={inputStyle}
                              value={form.colorPreference}
                              onChange={(e) => updateField('colorPreference', e.target.value)}
                              placeholder="e.g., Warm Ivory, Gold & Rose"
                            />
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                              Special Decoration Requirements
                            </label>
                            <input
                              style={inputStyle}
                              value={form.decorNotes}
                              onChange={(e) => updateField('decorNotes', e.target.value)}
                              placeholder="LED screen, extra flowers, monogram..."
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {step === 4 && (
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    {bookingServiceMode === 'decoration' ? (
                      <p style={{ color: 'var(--text-muted)' }}>
                        You selected <strong>Decoration Only</strong>. Proceed to Review &amp; Submit
                        or switch to Both Services in Step 1.
                      </p>
                    ) : (
                      <>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem' }}>
                          <div>
                            <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                              Dietary Preference
                            </label>
                            <select
                              style={inputStyle}
                              value={form.dietaryPreference}
                              onChange={(e) => updateField('dietaryPreference', e.target.value)}
                            >
                              <option>Pure Vegetarian</option>
                              <option>Veg &amp; Non-Veg</option>
                              <option>Non-Veg Special Feast</option>
                              <option>Custom Menu</option>
                            </select>
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                              Additional Catering Notes
                            </label>
                            <input
                              style={inputStyle}
                              value={form.cateringNotes}
                              onChange={(e) => updateField('cateringNotes', e.target.value)}
                              placeholder="Banana leaf service, buffet timing, allergies..."
                            />
                          </div>
                        </div>

                        <div style={{ padding: '0.9rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-sand)' }}>
                          <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: '0.35rem' }}>
                            Selected Catering Dishes ({selectedCateringItems.length}):
                          </div>
                          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                            {selectedCateringItems.length > 0
                              ? selectedCateringItems.map((i) => i.name).join(' · ')
                              : 'No individual dishes selected yet — you can pick dishes in Catering Services above.'}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {step === 5 && (
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    <h3 style={{ fontSize: '1.25rem' }}>Step 6 — Review &amp; Submit Enquiry</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: '0.75rem', fontSize: '0.88rem' }}>
                      <div style={{ background: 'var(--bg-card)', padding: '0.9rem', borderRadius: '12px', border: '1px solid var(--border-sand)' }}>
                        <strong>Service:</strong> {bookingServiceMode.toUpperCase()}<br />
                        <strong>Customer:</strong> {form.fullName || 'Not entered'} ({form.mobile || 'No phone'})<br />
                        <strong>Event:</strong> {form.eventType} on {form.eventDate || 'Date TBD'}
                      </div>
                      <div style={{ background: 'var(--bg-card)', padding: '0.9rem', borderRadius: '12px', border: '1px solid var(--border-sand)' }}>
                        <strong>Venue:</strong> {form.venueName || 'TBD'}, {form.eventLocation}<br />
                        <strong>Guests:</strong> {form.guestCount}<br />
                        {bookingServiceMode !== 'catering' && (
                          <>
                            <strong>Stage Model:</strong> {selectedModel.modelNo} ({selectedModel.priceLabel})
                          </>
                        )}
                      </div>
                    </div>

                    {bookingServiceMode !== 'decoration' && (() => {
                      const guests = Math.max(1, Number(form.guestCount || 300));
                      const staffCount = Math.max(5, Math.ceil(guests / 50));
                      const totalStaffSalary = staffCount * Number(cateringStaffSalary || 1000);
                      return (
                        <div
                          style={{
                            background: 'var(--bg-ivory)',
                            padding: '0.9rem 1rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border-gold)',
                            fontSize: '0.86rem'
                          }}
                        >
                          <strong style={{ color: 'var(--accent-gold-dark)' }}>
                            Catering Staff Salary Details
                          </strong>
                          <div style={{ marginTop: '0.35rem', color: 'var(--text-espresso)' }}>
                            Estimated Staff: <strong>{staffCount} persons</strong> (for {guests.toLocaleString('en-IN')} guests) ·{' '}
                            Rate: <strong>₹{Number(cateringStaffSalary || 1000).toLocaleString('en-IN')} / person</strong> ·{' '}
                            Total Staff Salary: <strong>₹{totalStaffSalary.toLocaleString('en-IN')}</strong>
                          </div>
                        </div>
                      );
                    })()}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <button
                        type="button"
                        onClick={handleBackendSubmit}
                        disabled={submitting}
                        className="btn-gold"
                      >
                        <Send size={17} />
                        {submitting ? 'Submitting Booking...' : 'Submit Official Booking Enquiry'}
                      </button>

                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-gold"
                      >
                        <MessageCircle size={17} />
                        Book through WhatsApp ({BUSINESS_INFO.contact.primaryPhone})
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.1rem' }}>
                <button
                  type="button"
                  onClick={prevStep}
                  disabled={step === 0}
                  className="btn-outline-gold btn-sm"
                  style={{ opacity: step === 0 ? 0.45 : 1 }}
                >
                  <ChevronLeft size={16} />
                  {language === 'ta' ? 'முந்தையது' : 'Previous'}
                </button>
                {step < STEPS.length - 1 && (
                  <button type="button" onClick={nextStep} className="btn-gold btn-sm">
                    {language === 'ta' ? 'அடுத்த படி' : 'Next Step'}
                    <ChevronRight size={16} />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
