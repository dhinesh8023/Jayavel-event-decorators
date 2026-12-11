import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Eye,
  CalendarCheck,
  Sparkles,
  SlidersHorizontal,
  ArrowRight,
  Film,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { DECORATION_SERVICE_TYPES, JSD_MODELS } from '../data/decorationModels';
import { usePlatform } from '../context/PlatformContext';
import { LightboxModal } from '../components/LightboxModal';
import { BrandLogo } from '../components/BrandLogo';
import { Carousel360 } from '../components/Carousel360';
import { Book3DModels } from '../components/Book3DModels';

const MODEL_CATEGORIES = [
  'All',
  'Wedding Stage',
  'Reception',
  'Engagement',
  'Birthday & Baby Shower',
  'Haldi & Traditional',
  'Mehendi & Traditional'
];

const PRICE_FILTERS = [
  { label: 'All Prices', value: 'all' },
  { label: '₹15,000', value: 15000 },
  { label: '₹20,000', value: 20000 },
  { label: '₹25,000', value: 25000 },
  { label: '₹30,000', value: 30000 },
  { label: '₹35,000', value: 35000 }
];

const FEATURED_360_MODELS = [
  JSD_MODELS[0],
  JSD_MODELS[7],
  JSD_MODELS[9],
  JSD_MODELS[15],
  JSD_MODELS[17],
  JSD_MODELS[20],
  JSD_MODELS[25],
  JSD_MODELS[29]
];

const SERVICE_TA_MAP = {
  'Wedding Stage Decoration': {
    title: 'திருமண மேடை அலங்காரம்',
    description: 'ராயல் ஐவரி துணிகள், செதுக்கப்பட்ட சோபாக்கள், பூ வளையங்கள் மற்றும் தங்க நிற விளக்குகளுடன் பிரம்மாண்ட முகூர்த்த மேடை அமைப்பு.',
    startingPrice: 'ஆரம்பம் ₹15,000 – ₹35,000 (JSD மாடல்கள்)'
  },
  'Reception Decoration': {
    title: 'வரவேற்பு மேடை அலங்காரம்',
    description: 'நவீன ஆர்ச்சுகள், ஒளிரும் இதழ் அமைப்புகள், சரவிளக்குகள் மற்றும் கிரிஸ்டல் பூ தூண்களுடன் மாலை வரவேற்பு அலங்காரம்.',
    startingPrice: 'ஆரம்பம் ₹20,000 – ₹35,000 (JSD மாடல்கள்)'
  },
  'Engagement Decoration': {
    title: 'நிச்சயதார்த்த அலங்காரம்',
    description: 'அழகிய மோனோகிராம் பின்னணி, இதய பூ பிரேம்கள், மென்மையான துணிகள் மற்றும் ஜோடி இருக்கை அமைப்பு.',
    startingPrice: 'ஆரம்பம் ₹15,000 – ₹25,000 (JSD மாடல்கள்)'
  },
  'Birthday & Baby Shower Decoration': {
    title: 'பிறந்தநாள் & வளைகாப்பு அலங்காரம்',
    description: 'வளைகாப்பு (மாடல் 9) மற்றும் வண்ணமயமான பிறந்தநாள் மேடை அலங்காரம் தீம் பொருட்கள் & விளக்குகளுடன்.',
    startingPrice: 'ஆரம்பம் ₹15,000 (மாடல் 9 & JSD வரிசை)'
  }
};

export function DecorationsSection() {
  const { selectDecorationForEnquiry, siteModels: JSD_MODELS, language = 'en' } = usePlatform();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);
  const [showAllServices, setShowAllServices] = useState(false);
  const [showAllModels, setShowAllModels] = useState(false);
  const [catalogViewMode, setCatalogViewMode] = useState('book'); // 'book' | 'grid'

  const filteredModels = useMemo(() => {
    return JSD_MODELS.filter((m) => {
      const catOk = selectedCategory === 'All' || m.category === selectedCategory;
      const priceOk = selectedPrice === 'all' || m.price === selectedPrice;
      const q = searchQuery.trim().toLowerCase();
      const searchOk =
        !q ||
        m.modelNo.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q) ||
        m.notes.toLowerCase().includes(q) ||
        m.priceLabel.toLowerCase().includes(q);
      return catOk && priceOk && searchOk;
    });
  }, [selectedCategory, selectedPrice, searchQuery]);

  const visibleServices = showAllServices
    ? DECORATION_SERVICE_TYPES
    : DECORATION_SERVICE_TYPES.slice(0, 4);

  const isFiltered =
    selectedCategory !== 'All' || selectedPrice !== 'all' || searchQuery.trim() !== '';

  const displayedModels =
    showAllModels || isFiltered ? filteredModels : filteredModels.slice(0, 6);

  const activeModalModel =
    activeLightboxIndex !== null ? displayedModels[activeLightboxIndex] ?? null : null;

  return (
    <section id="decorations" className="section-shell">
      <div className="section-container">
        <div className="glass-panel" style={{ padding: 'clamp(1.25rem, 4vw, 3rem)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.4rem' }}>
            <div>
              <span className="section-eyebrow">
                {language === 'ta' ? 'ஜெயவேல் திருமண நிகழ்வுகள் · தருமபுரி' : 'Jayavel Wedding Events · Owner M. Jayavel'}
              </span>
              <h2 className="section-title">
                {language === 'ta' ? 'திருமண மேடை அலங்காரங்கள் & 32+ JSD மாடல்கள்' : 'Wedding Decorations & All 32 Uploaded JSD Models'}
              </h2>
            </div>
            <BrandLogo variant="wedding" size={68} />
          </div>
          <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
            Explore our 360° Wedding Decoration Stage Carousel, visit our dedicated Entrance
            Decoration subpage (with 5 photos &amp; 4 videos), and browse all 32 exact uploaded JSD
            photographs with original pricing preserved (`₹15,000` – `₹35,000`).
          </p>

          {/* Highlighted Wedding Decoration Subpages (Entrance + Stage Videos) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '1rem',
              marginBottom: '1.75rem'
            }}
          >
            <div
              className="ivory-card"
              style={{
                padding: '1rem 1.15rem',
                background: 'var(--bg-gradient-panel)',
                border: '1px solid var(--border-gold)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.85rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0, flex: '1 1 220px' }}>
                <img
                  src="/images/entrance/entrance-2-welcome-corridor.jpg"
                  alt="Entrance Decoration Subpage Preview"
                  style={{ width: 76, height: 56, objectFit: 'cover', borderRadius: '10px', border: '1px solid var(--border-gold)', flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent-gold-dark)', textTransform: 'uppercase' }}>
                    Subpage · 5 Photos + 4 Videos
                  </div>
                  <div className="font-display" style={{ fontSize: '1.12rem', fontWeight: 700 }}>
                    Entrance Decoration
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Welcome corridors, Ganesha altar, fairy-light tunnels.
                  </div>
                </div>
              </div>
              <Link to="/decorations/entrance" className="btn-gold btn-sm">
                <Film size={14} />
                Open Entrance
                <ArrowRight size={14} />
              </Link>
            </div>

            <div
              className="ivory-card"
              style={{
                padding: '1rem 1.15rem',
                background: 'var(--bg-gradient-panel)',
                border: '1px solid var(--border-gold)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.85rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0, flex: '1 1 220px' }}>
                <img
                  src="/images/models/model-01.jpeg"
                  alt="Stage Videos Subpage Preview"
                  style={{ width: 76, height: 56, objectFit: 'cover', borderRadius: '10px', border: '1px solid var(--border-gold)', flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent-gold-dark)', textTransform: 'uppercase' }}>
                    Subpage · 6 Live Stage Videos
                  </div>
                  <div className="font-display" style={{ fontSize: '1.12rem', fontWeight: 700 }}>
                    Stage Decoration Videos
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Decor 1, 2, 4, 5, 6 &amp; 13 real video walkthroughs.
                  </div>
                </div>
              </div>
              <Link to="/decorations/stage-videos" className="btn-gold btn-sm">
                <Film size={14} />
                Open Stage Videos
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* 360° Continuous Wedding Decoration Showcase (Manual Stop + 10s Auto-Resume) */}
          <div style={{ marginBottom: '2.5rem' }}>
            <Carousel360
              items={FEATURED_360_MODELS}
              title="360° Wedding Decoration Showcase"
              subtitle="Always rotating 360° — click Stop or tap a card to pause (resumes automatically in 10s)."
              onSelectItem={selectDecorationForEnquiry}
            />
          </div>

          {/* Core Decoration Service Categories — Compact Cards (No Repetitive Image Clutter) */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1rem'
            }}
          >
            <h3 className="font-display" style={{ fontSize: '1.45rem' }}>
              {language === 'ta' ? 'நாங்கள் வழங்கும் அலங்கார சேவைகள்' : 'Decoration Services We Provide'}
            </h3>
            <button
              type="button"
              onClick={() => setShowAllServices((v) => !v)}
              className="btn-outline-gold btn-sm"
            >
              {showAllServices ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              {language === 'ta'
                ? (showAllServices ? 'குறைவான சேவைகள்' : `அனைத்து ${DECORATION_SERVICE_TYPES.length} சேவைகளையும் பார்க்க`)
                : (showAllServices ? 'Show Fewer Services' : `View All ${DECORATION_SERVICE_TYPES.length} Services`)}
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 245px), 1fr))',
              gap: '0.95rem',
              marginBottom: '2.75rem'
            }}
          >
            {visibleServices.map((srv) => {
              const taSrv = language === 'ta' ? SERVICE_TA_MAP[srv.title] : null;
              return (
              <div
                key={srv.id}
                className="ivory-card"
                style={{ padding: '1.1rem', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
                  <Sparkles size={16} color="#B08D57" />
                  <h4 style={{ fontSize: '1.05rem' }}>{taSrv ? taSrv.title : srv.title}</h4>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', flex: 1 }}>
                  {taSrv ? taSrv.description : srv.description}
                </p>
                <div
                  style={{
                    marginTop: '0.65rem',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: 'var(--accent-gold-dark)'
                  }}
                >
                  {taSrv ? taSrv.startingPrice : srv.startingPrice}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                  {srv.subpagePath ? (
                    <Link
                      to={srv.subpagePath}
                      className="btn-outline-gold btn-sm"
                      style={{ flex: 1, fontSize: '0.78rem' }}
                    >
                      {language === 'ta' ? 'பக்கம் திறக்க' : 'Open Subpage'}
                    </Link>
                  ) : (
                    <a
                      href="#jsd-catalogue"
                      className="btn-outline-gold btn-sm"
                      style={{ flex: 1, fontSize: '0.78rem' }}
                    >
                      {language === 'ta' ? 'மாடல்கள் பார்க்க' : 'View Models'}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => selectDecorationForEnquiry(JSD_MODELS[0])}
                    className="btn-gold btn-sm"
                    style={{ flex: 1, fontSize: '0.78rem' }}
                  >
                    {language === 'ta' ? 'விசாரிக்க' : 'Enquire'}
                  </button>
                </div>
              </div>
              );
            })}
          </div>

          {/* Complete 32 Uploaded JSD Model Photos with Exact Prices */}
          <div id="jsd-catalogue" style={{ scrollMarginTop: '95px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: '1rem',
                marginBottom: '1.25rem'
              }}
            >
              <div>
                <h3 className="font-display" style={{ fontSize: '1.6rem' }}>
                  Uploaded JSD Decoration Models ({filteredModels.length} of {JSD_MODELS.length})
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Exact uploaded images &amp; prices kept as-is (₹15,000 – ₹35,000). Flip through
                  our 3D Book or switch to Grid View.
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={() => setCatalogViewMode('book')}
                  className={`filter-chip ${catalogViewMode === 'book' ? 'active' : ''}`}
                >
                  3D Book View
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogViewMode('grid')}
                  className={`filter-chip ${catalogViewMode === 'grid' ? 'active' : ''}`}
                >
                  Grid View
                </button>
              </div>

              <div style={{ position: 'relative', width: '100%', maxWidth: '320px' }}>
                <Search
                  size={16}
                  color="#81766B"
                  style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search model (e.g. JSD-015, 25000)"
                  aria-label="Search JSD decoration models"
                  style={{
                    width: '100%',
                    padding: '0.62rem 0.9rem 0.62rem 2.35rem',
                    borderRadius: '999px',
                    border: '1px solid var(--border-sand)',
                    background: 'var(--bg-card)',
                    fontSize: '0.88rem'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                <SlidersHorizontal size={15} color="#8C6B3B" />
                {MODEL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-warm-grey)', fontWeight: 600 }}>
                  Price Tier:
                </span>
                {PRICE_FILTERS.map((pf) => (
                  <button
                    key={pf.label}
                    type="button"
                    onClick={() => setSelectedPrice(pf.value)}
                    className={`filter-chip ${selectedPrice === pf.value ? 'active' : ''}`}
                  >
                    {pf.label}
                  </button>
                ))}
              </div>
            </div>

            {catalogViewMode === 'book' && filteredModels.length > 0 ? (
              <Book3DModels
                models={filteredModels}
                onInspect={(idx) => setActiveLightboxIndex(idx)}
                onEnquire={selectDecorationForEnquiry}
              />
            ) : (
            <div className="responsive-grid-cards">
              {displayedModels.map((model, idx) => (
                <article
                  key={model.id}
                  className="ivory-card"
                  style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                >
                  <div
                    onClick={() => setActiveLightboxIndex(idx)}
                    style={{
                      cursor: 'pointer',
                      background: 'var(--bg-frame)',
                      aspectRatio: `${model.width} / ${model.height}`,
                      overflow: 'hidden',
                      borderBottom: '1px solid var(--border-sand)'
                    }}
                  >
                    <img
                      src={model.image}
                      alt={`${model.modelNo} - ${model.title} (${model.priceLabel})`}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        display: 'block'
                      }}
                    />
                  </div>

                  <div style={{ padding: '1.05rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.4rem'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          color: 'var(--accent-gold-dark)',
                          background: 'rgba(176,141,87,0.12)',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '999px'
                        }}
                      >
                        {model.modelNo}
                      </span>
                      <span style={{ fontSize: '0.76rem', color: 'var(--text-warm-grey)' }}>
                        {model.category}
                      </span>
                    </div>

                    <h4 style={{ fontSize: '1.08rem', marginBottom: '0.35rem' }}>{model.title}</h4>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', flex: 1 }}>
                      {model.notes}
                    </p>

                    <div
                      style={{
                        marginTop: '0.85rem',
                        paddingTop: '0.75rem',
                        borderTop: '1px solid var(--border-sand)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-warm-grey)', textTransform: 'uppercase' }}>
                          {model.priceType}
                        </div>
                        <div
                          className="font-display"
                          style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--accent-gold-dark)' }}
                        >
                          {model.priceLabel}
                        </div>
                      </div>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Sparkles size={13} color="#B08D57" />
                        Exact Price
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.55rem', marginTop: '0.85rem' }}>
                      <button
                        type="button"
                        onClick={() => setActiveLightboxIndex(idx)}
                        className="btn-outline-gold btn-sm"
                        style={{ flex: 1 }}
                      >
                        <Eye size={15} />
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => selectDecorationForEnquiry(model)}
                        className="btn-gold btn-sm"
                        style={{ flex: 1 }}
                      >
                        <CalendarCheck size={15} />
                        Enquire
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            )}

            {catalogViewMode === 'grid' && !isFiltered && filteredModels.length > 6 && (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowAllModels((v) => !v)}
                  className="btn-outline-gold"
                >
                  {showAllModels ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                  {showAllModels
                    ? 'Show Fewer Models (Top 6)'
                    : `Show All ${filteredModels.length} Uploaded JSD Models`}
                </button>
              </div>
            )}

            {filteredModels.length === 0 && (
              <div className="ivory-card" style={{ padding: '2rem', textAlign: 'center', marginTop: '1rem' }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                  No JSD models match your current filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedPrice('all');
                    setSearchQuery('');
                  }}
                  className="btn-outline-gold btn-sm"
                >
                  Show Models
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <LightboxModal
        model={activeModalModel}
        onClose={() => setActiveLightboxIndex(null)}
        onPrev={
          displayedModels.length > 1
            ? () =>
                setActiveLightboxIndex((prev) =>
                  prev === 0 ? displayedModels.length - 1 : prev - 1
                )
            : null
        }
        onNext={
          displayedModels.length > 1
            ? () =>
                setActiveLightboxIndex((prev) =>
                  prev === displayedModels.length - 1 ? 0 : prev + 1
                )
            : null
        }
        onEnquire={selectDecorationForEnquiry}
      />
    </section>
  );
}
