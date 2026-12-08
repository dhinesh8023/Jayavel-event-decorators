import { useState } from 'react';
import { Check, UtensilsCrossed, CalendarCheck, Trash2, Users, IndianRupee } from 'lucide-react';
import { CATERING_SECTIONS, CATERING_SHOWCASE_PHOTOS } from '../data/cateringMenu';
import { usePlatform } from '../context/PlatformContext';
import { BrandLogo } from '../components/BrandLogo';

export function CateringSection() {
  const {
    selectedCateringItems,
    toggleCateringItem,
    setSelectedCateringItems,
    setBookingServiceMode,
    siteCateringSections: CATERING_SECTIONS,
    siteAdditionalFoodItems = [],
    cateringStaffSalary: SALARY_PER_PERSON
  } = usePlatform();

  const [activeSectionId, setActiveSectionId] = useState('All');
  const [snackGuests, setSnackGuests] = useState(1500);
  const [cateringStaffCount, setCateringStaffCount] = useState(25);

  const visibleSections =
    activeSectionId === 'All'
      ? CATERING_SECTIONS
      : CATERING_SECTIONS.filter((s) => s.id === activeSectionId);

  const handleGuestPreset = (guests) => {
    setSnackGuests(guests);
    // Sensible server ratio (~1 catering person per 60 guests)
    setCateringStaffCount(Math.max(4, Math.ceil(guests / 60)));
  };

  const goToBookingWithMenu = () => {
    setBookingServiceMode('both');
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const renderItemButton = (item, sectionTitle, subSectionLabel) => {
    const isChecked = selectedCateringItems.some((s) => s.id === item.id);
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => toggleCateringItem(item, `${sectionTitle} — ${subSectionLabel}`)}
        style={{
          textAlign: 'left',
          padding: '0.58rem 0.72rem',
          borderRadius: '10px',
          border: isChecked ? '1px solid var(--accent-gold)' : '1px solid var(--border-sand)',
          background: isChecked ? 'rgba(176,141,87,0.14)' : 'var(--bg-card)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          width: '100%'
        }}
      >
        <span style={{ fontSize: '0.84rem', fontWeight: 500, color: 'var(--text-espresso)' }}>
          {item.name}
        </span>
        <span
          style={{
            width: 21,
            height: 21,
            borderRadius: '6px',
            border: isChecked ? 'none' : '1px solid var(--border-sand)',
            background: isChecked ? 'var(--gradient-gold)' : 'var(--bg-card)',
            color: '#FFFDF8',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}
        >
          {isChecked && <Check size={13} />}
        </span>
      </button>
    );
  };

  return (
    <section id="catering" className="section-shell">
      <div className="section-container">
        <div className="glass-panel" style={{ padding: 'clamp(1.25rem, 4vw, 3rem)' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '0.4rem'
            }}
          >
            <div>
              <span className="section-eyebrow">Jayavel Catering Service · Tamil Nadu &amp; North Indian</span>
              <h2 className="section-title">Authentic Wedding &amp; Event Catering</h2>
            </div>
            <BrandLogo variant="catering" size={68} />
          </div>

          <p className="section-subtitle" style={{ marginBottom: '1.35rem' }}>
            Dedicated Tamil Nadu event menus (<strong>Marriage Breakfast, Marriage Dinner,
            Reception Lunch, Reception Dinner, Birthday, Party, Baby Shower, Snacks</strong>) plus a
            separate <strong>North Indian Food</strong> section. Every section includes both{' '}
            <strong>Veg (சைவம்)</strong> and <strong>Non-Veg (அசைவம்)</strong> sub-sections.
          </p>

          {/* Compact Visual Showcase Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 205px), 1fr))',
              gap: '0.8rem',
              marginBottom: '1.5rem'
            }}
          >
            {CATERING_SHOWCASE_PHOTOS.slice(0, 4).map((photo) => (
              <div
                key={photo.id}
                className="ivory-card"
                style={{ overflow: 'hidden', borderRadius: '14px' }}
              >
                <div style={{ height: '240px', overflow: 'hidden', background: 'var(--bg-frame)' }}>
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                  />
                </div>
                <div style={{ padding: '0.6rem 0.8rem' }}>
                  <div style={{ fontSize: '0.68rem', color: 'var(--accent-gold-dark)', fontWeight: 600 }}>
                    {photo.category}
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-espresso)' }}>
                    {photo.title}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Section Filter Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.35rem' }}>
            <button
              type="button"
              onClick={() => setActiveSectionId('All')}
              className={`filter-chip ${activeSectionId === 'All' ? 'active' : ''}`}
            >
              All Menus (9)
            </button>
            {CATERING_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSectionId(sec.id)}
                className={`filter-chip ${activeSectionId === sec.id ? 'active' : ''}`}
              >
                {sec.title.replace(' (Separate Section)', '')}
              </button>
            ))}
          </div>

          {/* Selected Dishes Summary Tray */}
          <div
            className="ivory-card"
            style={{
              padding: '1rem 1.2rem',
              marginBottom: '1.65rem',
              background: 'var(--bg-ivory)',
              border: '1px solid var(--border-gold)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.85rem'
            }}
          >
            <div style={{ minWidth: 0, flex: '1 1 240px' }}>
              <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>
                <UtensilsCrossed size={16} color="#B08D57" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                Selected Catering Dishes: {selectedCateringItems.length}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {selectedCateringItems.length === 0
                  ? 'Select dishes from Veg or Non-Veg sub-sections below to add them to your enquiry.'
                  : selectedCateringItems.map((i) => i.name).join(' · ')}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {selectedCateringItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedCateringItems([])}
                  className="btn-outline-gold btn-sm"
                >
                  <Trash2 size={14} />
                  Clear
                </button>
              )}
              <button type="button" onClick={goToBookingWithMenu} className="btn-gold btn-sm">
                <CalendarCheck size={15} />
                Include in Booking Enquiry
              </button>
            </div>
          </div>

          {/* Separate Menu Sections — Each With Both Veg Food & Non-Veg Food Sub-Sections */}
          <div style={{ display: 'grid', gap: '1.4rem' }}>
            {visibleSections.map((sec) => (
              <article
                key={sec.id}
                className="ivory-card"
                style={{ padding: 'clamp(1rem, 2.8vw, 1.5rem)', background: 'var(--bg-card)' }}
              >
                {/* Section Title Row */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.9rem',
                    paddingBottom: '0.9rem',
                    borderBottom: '1px solid var(--border-sand)',
                    marginBottom: '1rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
                    <img
                      src={sec.image}
                      alt={sec.title}
                      loading="lazy"
                      style={{
                        width: 68,
                        height: 52,
                        objectFit: 'cover',
                        borderRadius: '10px',
                        border: '1px solid var(--border-gold)',
                        flexShrink: 0
                      }}
                    />
                    <div>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          color: 'var(--accent-gold-dark)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em'
                        }}
                      >
                        {sec.region} Cuisine
                      </span>
                      <h3 className="font-display" style={{ fontSize: '1.38rem', lineHeight: 1.2 }}>
                        {sec.title}
                      </h3>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {sec.tamilLabel}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Snacks & Staff Salary Price Details Block (shown on Snacks section) */}
                {sec.isSnacksWithPricing && (
                  <div
                    style={{
                      padding: '1rem',
                      borderRadius: '14px',
                      background: 'var(--bg-gradient-panel)',
                      border: '1px solid var(--border-gold)',
                      marginBottom: '1.1rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, marginBottom: '0.6rem', color: 'var(--text-espresso)' }}>
                      <IndianRupee size={17} color="#8C6B3B" />
                      <span>Snacks &amp; Catering Staff Salary Details (Example: 1,500 People Event)</span>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                        gap: '0.75rem',
                        marginBottom: '0.85rem'
                      }}
                    >
                      {sec.pricingDetails.packages.map((pkg) => (
                        <div
                          key={pkg.label}
                          style={{
                            padding: '0.8rem',
                            borderRadius: '10px',
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-sand)'
                          }}
                        >
                          <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--accent-gold-dark)', marginBottom: '0.25rem' }}>
                            {pkg.label}
                          </div>
                          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-espresso)' }}>
                            {pkg.staffNote}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                            {pkg.snackNote}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Interactive Guest Count & Catering Person Salary Estimator */}
                    <div
                      style={{
                        padding: '0.85rem',
                        borderRadius: '10px',
                        background: 'var(--bg-card)',
                        border: '1px dashed var(--accent-gold)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem'
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                        <Users size={16} color="#8C6B3B" />
                        <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>Guest Scale:</span>
                        {[500, 1000, 1500, 2000].map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => handleGuestPreset(g)}
                            className={`filter-chip ${snackGuests === g ? 'active' : ''}`}
                            style={{ padding: '0.25rem 0.65rem', fontSize: '0.78rem' }}
                          >
                            {g.toLocaleString('en-IN')} People
                          </button>
                        ))}
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem', fontSize: '0.84rem' }}>
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
                          Catering Persons:
                          <input
                            type="number"
                            min="1"
                            max="200"
                            value={cateringStaffCount}
                            onChange={(e) => setCateringStaffCount(Math.max(1, Number(e.target.value) || 1))}
                            style={{
                              width: 64,
                              padding: '0.25rem 0.45rem',
                              borderRadius: '6px',
                              border: '1px solid var(--border-sand)',
                              background: 'var(--bg-ivory)',
                              fontWeight: 700
                            }}
                          />
                        </label>
                        <span>× ₹{SALARY_PER_PERSON.toLocaleString('en-IN')}/person =</span>
                        <strong style={{ color: 'var(--accent-gold-dark)', fontSize: '1rem' }}>
                          ₹{(cateringStaffCount * SALARY_PER_PERSON).toLocaleString('en-IN')} Staff Salary
                        </strong>
                      </div>
                    </div>
                  </div>
                )}

                {/* TWO MANDATORY SUB-SECTIONS IN EVERY SECTION: VEG FOOD & NON-VEG FOOD */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',
                    gap: '1rem'
                  }}
                >
                  {/* Sub-section 1: Veg Food */}
                  <div
                    style={{
                      padding: '0.95rem',
                      borderRadius: '14px',
                      background: 'var(--bg-ivory)',
                      border: '1px solid rgba(76, 130, 82, 0.32)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          fontSize: '0.84rem',
                          fontWeight: 700,
                          color: '#2D6A35'
                        }}
                      >
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#2D6A35', display: 'inline-block' }} />
                        Veg Food (சைவம்)
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-warm-grey)' }}>
                        {sec.vegItems.length} items
                      </span>
                    </div>
                    <div style={{ display: 'grid', gap: '0.45rem' }}>
                      {sec.vegItems.map((item) => renderItemButton(item, sec.title, 'Veg'))}
                    </div>
                  </div>

                  {/* Sub-section 2: Non-Veg Food */}
                  <div
                    style={{
                      padding: '0.95rem',
                      borderRadius: '14px',
                      background: 'var(--bg-ivory)',
                      border: '1px solid rgba(167, 79, 75, 0.32)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          fontSize: '0.84rem',
                          fontWeight: 700,
                          color: '#9B3834'
                        }}
                      >
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#9B3834', display: 'inline-block' }} />
                        Non-Veg Food (அசைவம்)
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-warm-grey)' }}>
                        {sec.nonVegItems.length} items
                      </span>
                    </div>
                    <div style={{ display: 'grid', gap: '0.45rem' }}>
                      {sec.nonVegItems.map((item) => renderItemButton(item, sec.title, 'Non-Veg'))}
                    </div>
                  </div>
                </div>

                {/* Additional Food Items (Included Across All Food Menu Sections) */}
                <div
                  style={{
                    marginTop: '1rem',
                    padding: '0.85rem',
                    borderRadius: '12px',
                    background: 'var(--bg-ivory)',
                    border: '1px solid var(--border-gold)'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.6rem'
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        color: 'var(--accent-gold-dark)'
                      }}
                    >
                      Additional Food Items (கூடுதல் உணவுகள்)
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-warm-grey)' }}>
                      {siteAdditionalFoodItems.length} items
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
                      gap: '0.45rem'
                    }}
                  >
                    {siteAdditionalFoodItems.map((item) =>
                      renderItemButton(
                        { ...item, id: `${sec.id}-${item.id}` },
                        sec.title,
                        'Additional'
                      )
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
