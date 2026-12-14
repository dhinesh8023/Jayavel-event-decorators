import { useState } from 'react';
import { Check, UtensilsCrossed, CalendarCheck, Trash2, Users, IndianRupee } from 'lucide-react';
import { CATERING_SECTIONS, CATERING_SHOWCASE_PHOTOS } from '../data/cateringMenu';
import { usePlatform } from '../context/PlatformContext';
import { BrandLogo } from '../components/BrandLogo';

const DISH_TA_MAP = {
  'Ghee Ven Pongal & Arachuvitta Sambar': 'நெய் வெண் பொங்கல் & அரைத்துவிட்ட சாம்பார்',
  'Soft Mallige Idli, Mini Uttapam & Medhu Vadai': 'மல்லிகை இட்லி, மினி ஊத்தப்பம் & மெது வடை',
  'Poori with Urulaikizhangu Masala': 'பூரி & உருளைக்கிழங்கு மசாலா',
  'Rava Kesari / Pineapple Kesari & 3 Chutneys': 'ரவா கேசரி / பைனாப்பிள் கேசரி & 3 சட்னிகள்',
  'Kumbakonam / Dharmapuri Degree Filter Coffee': 'கும்பகோணம் / தருமபுரி டிகிரி பில்டர் காபி',
  'Soft Idli & Appam with Nattu Kozhi Kulambu': 'இட்லி & ஆப்பம் — நாட்டுக்கோழி குழம்பு',
  'Idiyappam with Traditional Mutton Paya': 'இடியாப்பம் & பாரம்பரிய மட்டன் பாயா',
  'Flaky Parotta with Chicken Salna': 'பரோட்டா & சிக்கன் சால்னா',
  'Pepper Egg Roast / Omelette Station': 'மிளகு முட்டை ரோஸ்ட் / ஆம்லெட்',
  'Traditional Tamil Nadu Banana Leaf Virundhu': 'பாரம்பரிய தமிழ்நாடு வாழை இலை விருந்து',
  'Coconut Milk Pulao / Kuska & Veg Kurma': 'தேங்காய்ப்பால் புலாவ் / குஸ்கா & வெஜ் குருமா',
  'Aviyal, Vazhakkai Poriyal, Kootu & Appalam': 'அவியல், வாழைக்காய் பொரியல், கூட்டு & அப்பளம்',
  'Arachuvitta Sambar, Milagu Rasam & Curd Rice': 'அரைத்துவிட்ட சாம்பார், மிளகு ரசம் & தயிர் சாதம்',
  'Elaneer Payasam, Mysore Pak & Ice Cream': 'இளநீர் பாயசம், மைசூர் பாக் & ஐஸ்கிரீம்',
  'Dharmapuri Seeraga Samba Mutton Biryani': 'தருமபுரி சீரக சம்பா மட்டன் பிரியாணி',
  'Seeraga Samba Chicken Biryani & Brinjal Gravy': 'சீரக சம்பா சிக்கன் பிரியாணி & கத்திரிக்காய் கிரேவி',
  'Crispy Chicken 65 & Pepper Chicken Fry': 'கிரிஸ்பி சிக்கன் 65 & மிளகு சிக்கன் வறுவல்',
  'Mutton Chukka with Parotta & Salna': 'மட்டன் சுக்கா, பரோட்டா & சால்னா',
  'Grand Banana Leaf Wedding Sadhya / Virundhu': 'பிரம்மாண்ட வாழை இலை திருமண விருந்து',
  'Ghee Sambar Sadham, Vatha Kuzhambu & Rasam': 'நெய் சாம்பார் சாதம், வத்தக்குழம்பு & ரசம்',
  'Urulaikizhangu Kara Curry & Beans Usili': 'உருளைக்கிழங்கு காரக் கறி & பீன்ஸ் உசிலி',
  'Paal Payasam, Jangiri & Hot Gulab Jamun': 'பால் பாயசம், ஜாங்கிரி & சூடான குலாப் ஜாமுன்',
  'Thayir Pachadi, Pickle & Beeda': 'தயிர் பச்சடி, ஊறுகாய் & பீடா',
  'Special Mutton Dum Biryani with Onion Raita': 'ஸ்பெஷல் மட்டன் தம் பிரியாணி & வெங்காய ரைத்தா',
  'Vanjaram / Vavval Tawa Fish Fry': 'வஞ்சிரம் / வாவ்வால் தவா மீன் வறுவல்',
  'Nattu Kozhi Varuval & Boiled Egg Masala': 'நாட்டுக்கோழி வறுவல் & முட்டை மசாலா',
  'Mutton Pepper Roast & Chicken Lollipop': 'மட்டன் மிளகு ரோஸ்ட் & சிக்கன் லாலிபாப்',
  'Live Kal Dosa, Podi Dosa & Idiyappam Counter': 'லைவ் கல் தோசை, பொடி தோசை & இடியாப்பம்',
  'Parotta & Veg Salna / Chettinad Veg Kurma': 'பரோட்டா & வெஜ் சால்னா / செட்டிநாடு வெஜ் குருமா',
  'Gobi 65, Veg Manchurian & Mini Vadai': 'கோபி 65, வெஜ் மஞ்சூரியன் & மினி வடை',
  'Curd Rice with Pomegranate & Carrot Halwa': 'மாதுளை தயிர் சாதம் & கேரட் அல்வா',
  'Kulfi / Scoop Ice Cream & Rose Milk': 'குல்பி / ஐஸ்கிரீம் & ரோஸ் மில்க்',
  'Seeraga Samba Chicken & Mutton Biryani': 'சீரக சம்பா சிக்கன் & மட்டன் பிரியாணி',
  'Kal Dosa / Parotta with Mutton Kari Kuzhambu': 'கல் தோசை / பரோட்டா & மட்டன் கறிக்குழம்பு',
  'Chicken 65 Bone-in / Boneless & Pepper Fry': 'சிக்கன் 65 & மிளகு வறுவல்',
  'Egg Kothu Parotta Live Counter': 'முட்டை கொத்து பரோட்டா லைவ் கவுண்டர்',
  'Tamil Style Veg Pulao & Cauliflower 65': 'தமிழ் ஸ்டைல் வெஜ் புலாவ் & காலிஃபிளவர் 65',
  'Mini Masala Dosa & Sambar Vadai': 'மினி மசாலா தோசை & சாம்பார் வடை',
  'Sweet Corn, Veg Cutlet & Tomato Sauce': 'ஸ்வீட் கார்ன், வெஜ் கட்லெட் & சாஸ்',
  'Hot Gulab Jamun with Vanilla / Butterscotch Ice Cream': 'சூடான குலாப் ஜாமுன் & ஐஸ்கிரீம்',
  'Chicken Biryani & Boneless Chicken 65': 'சிக்கன் பிரியாணி & போன்லெஸ் சிக்கன் 65',
  'Madurai Mutton Kola Urundai': 'மதுரை மட்டன் கோலா உருண்டை',
  'Chicken Fried Rice & Chilli Chicken (Tamil Style)': 'சிக்கன் ஃபிரைட் ரைஸ் & சில்லி சிக்கன்',
  'Egg Masala & Pepper Chicken Bites': 'முட்டை மசாலா & மிளகு சிக்கன் பைட்ஸ்',
  'Gobi 65, Mushroom Pepper Fry & Baby Corn Fry': 'கோபி 65, காளான் மிளகு வறுவல் & பேபி கார்ன் ஃபிரை',
  'Ghee Kuska, Parotta & Chettinad Veg Gravy': 'நெய் குஸ்கா, பரோட்டா & செட்டிநாடு வெஜ் கிரேவி',
  'Curd Semiya / Bagalabath & Boondi Laddu': 'தயிர் சேமியா / பாகலாபாத் & பூந்தி லட்டு',
  'Fresh Fruit Custard & Badam Kheer': 'ஃபிரெஷ் ஃப்ரூட் கஸ்டர்ட் & பாதாம் கீர்',
  'Chettinad Pepper Chicken & Chicken 65': 'செட்டிநாடு மிளகு சிக்கன் & சிக்கன் 65',
  'Mutton Sukka Varuval & Fish Finger': 'மட்டன் சுக்கா வறுவல் & ஃபிஷ் ஃபிங்கர்',
  'Seeraga Samba Mutton / Chicken Biryani': 'சீரக சம்பா மட்டன் / சிக்கன் பிரியாணி',
  'Kothu Parotta with Chicken Salna': 'கொத்து பரோட்டா & சிக்கன் சால்னா',
  'Hot Medhu Vadai, Onion Bajji & Vazhakkai Bajji': 'சூடான மெது வடை, வெங்காய பஜ்ஜி & வாழைக்காய் பஜ்ஜி',
  'Kara Pori, Sundal & Murukku Welcome Packs': 'காரப் பொரி, சுண்டல் & முறுக்கு வெல்கம் பேக்',
  'Crispy Veg Samosa, Veg Puff & Cutlet': 'கிரிஸ்பி வெஜ் சமோசா, வெஜ் பஃப் & கட்லெட்',
  'Degree Filter Coffee, Masala Chai & Badam Milk': 'டிகிரி பில்டர் காபி, மசாலா டீ & பாதாம் பால்',
  'Chicken 65 Skewers & Pepper Chicken Pops': 'சிக்கன் 65 ஸ்க்யூவர்ஸ் & மிளகு சிக்கன் பாப்ஸ்',
  'Madurai Mutton Kola Urundai Bites': 'மதுரை மட்டன் கோலா உருண்டை',
  'Hot Egg Bonda & Bakery Egg Puff': 'சூடான முட்டை போண்டா & முட்டை பஃப்',
  'Crispy Fish Fingers & Mint Dip': 'கிரிஸ்பி ஃபிஷ் ஃபிங்கர்ஸ் & புதினா டிப்',
  'Butter Naan, Garlic Naan & Tandoori Roti': 'பட்டர் நான், கார்லிக் நான் & தந்தூரி ரொட்டி',
  'Paneer Butter Masala & Kadai Paneer': 'பன்னீர் பட்டர் மசாலா & கடாய் பன்னீர்',
  'Dal Makhani, Jeera Pulao & Veg Dum Biryani': 'தால் மக்கனி, ஜீரா புலாவ் & வெஜ் தம் பிரியாணி',
  'Chole Bhature, Gobi Manchurian & Rasmalai': 'சோலே பட்டுரா, கோபி மஞ்சூரியன் & ரசமலாய்',
  'Classic Butter Chicken & Chicken Tikka Masala': 'கிளாசிக் பட்டர் சிக்கன் & சிக்கன் டிக்கா மசாலா',
  'Mutton Rogan Josh & Kadai Chicken': 'மட்டன் ரோகன் ஜோஷ் & கடாய் சிக்கன்',
  'Tandoori Chicken & Chicken Malai Tikka': 'தந்தூரி சிக்கன் & சிக்கன் மலாய் டிக்கா',
  'Hyderabadi / Mughlai Chicken Dum Biryani': 'ஹைதராபாத் / முகலாய் சிக்கன் தம் பிரியாணி',
  '5-Variety Traditional Rice (Elumichai, Puli, Thengai, Thayir, Sakkarai Pongal)': '5 வகை பாரம்பரிய சாதம் (எலுமிச்சை, புளி, தேங்காய், தயிர், சர்க்கரை பொங்கல்)',
  'Crispy Ulundhu Vadai & Masala Vadai': 'உளுந்து வடை & மசாலா வடை',
  'Aviyal, Potato Fry, Appalam & Mango Pachadi': 'அவியல், உருளைக்கிழங்கு வறுவல், அப்பளம் & மாங்காய் பச்சடி',
  'Traditional Paal Payasam & Boondi Laddu': 'பால் பாயசம் & பூந்தி லட்டு',
  'Seeraga Samba Chicken Biryani & Raita': 'சீரக சம்பா சிக்கன் பிரியாணி & ரைத்தா',
  'Nattu Kozhi Roast & Mutton Kuzhambu with Rice': 'நாட்டுக்கோழி ரோஸ்ட் & மட்டன் குழம்பு சாதம்',
  'Egg Podimas & Chicken 65': 'முட்டை பொடிமாஸ் & சிக்கன் 65',
  'Fish Curry & Crispy Fish Fry': 'மீன் குழம்பு & மீன் வறுவல்'
};

export function CateringSection() {
  const {
    selectedCateringItems,
    toggleCateringItem,
    setSelectedCateringItems,
    setBookingServiceMode,
    siteCateringSections: CATERING_SECTIONS,
    siteAdditionalFoodItems = [],
    cateringStaffSalary: SALARY_PER_PERSON,
    language = 'en'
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

  const getSubMenuItems = (sec, type) => {
    const list = type === 'Veg' ? sec.vegItems : sec.nonVegItems;
    return list.map((i) => ({ ...i, category: `${sec.title} — ${type}` }));
  };

  const isSubMenuSelected = (sec, type) => {
    const items = getSubMenuItems(sec, type);
    return items.length > 0 && items.every((it) => selectedCateringItems.some((s) => s.id === it.id));
  };

  const toggleSubMenu = (sec, type) => {
    const items = getSubMenuItems(sec, type);
    const ids = new Set(items.map((i) => i.id));
    if (isSubMenuSelected(sec, type)) {
      setSelectedCateringItems((prev) => prev.filter((s) => !ids.has(s.id)));
    } else {
      setSelectedCateringItems((prev) => [
        ...prev.filter((s) => !ids.has(s.id)),
        ...items
      ]);
    }
  };

  const renderSelectableAdditionalItem = (item, sectionTitle) => {
    const isChecked = selectedCateringItems.some((s) => s.id === item.id);
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => toggleCateringItem(item, `${sectionTitle} — Additional`)}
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
          {language === 'ta' && DISH_TA_MAP[item.name] ? DISH_TA_MAP[item.name] : item.name}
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

  const renderItemButton = (item) => {
    const isChecked = selectedCateringItems.some((s) => s.id === item.id);
    return (
      <div
        key={item.id}
        style={{
          textAlign: 'left',
          padding: '0.58rem 0.72rem',
          borderRadius: '10px',
          border: isChecked ? '1px solid var(--accent-gold)' : '1px solid var(--border-sand)',
          background: isChecked ? 'rgba(176,141,87,0.14)' : 'var(--bg-card)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          width: '100%'
        }}
      >
        <span style={{ fontSize: '0.84rem', fontWeight: 500, color: 'var(--text-espresso)' }}>
          {language === 'ta' && DISH_TA_MAP[item.name] ? DISH_TA_MAP[item.name] : item.name}
        </span>
        {isChecked && (
          <span
            style={{
              width: 21,
              height: 21,
              borderRadius: '6px',
              background: 'var(--gradient-gold)',
              color: '#FFFDF8',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Check size={13} />
          </span>
        )}
      </div>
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
              <span className="section-eyebrow">
                {language === 'ta' ? 'ஜெயவேல் கேட்டரிங் சேவை · தமிழ்நாடு & வட இந்திய உணவுகள்' : 'Jayavel Catering Service · Tamil Nadu & North Indian'}
              </span>
              <h2 className="section-title">
                {language === 'ta' ? 'தரமான திருமண & விழா சமையல் சேவை' : 'Authentic Wedding & Event Catering'}
              </h2>
            </div>
            <BrandLogo variant="catering" size={68} />
          </div>

          <p className="section-subtitle" style={{ marginBottom: '1.35rem' }}>
            {language === 'ta'
              ? 'திருமண காலை உணவு, திருமண இரவு விருந்து, வரவேற்பு மதிய/இரவு விருந்து, பிறந்தநாள், பார்ட்டி, வளைகாப்பு, சிற்றுண்டி மற்றும் தனி வட இந்திய உணவுப் பிரிவுகள் — அனைத்தும் சைவம் & அசைவம் வகைகளில்.'
              : (
                <>
                  Dedicated Tamil Nadu event menus (<strong>Marriage Breakfast, Marriage Dinner,
                  Reception Lunch, Reception Dinner, Birthday, Party, Baby Shower, Snacks</strong>) plus a
                  separate <strong>North Indian Food</strong> section. Every section includes both{' '}
                  <strong>Veg (சைவம்)</strong> and <strong>Non-Veg (அசைவம்)</strong> sub-sections.
                </>
              )}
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
                      <button
                        type="button"
                        onClick={() => toggleSubMenu(sec, 'Veg')}
                        className={isSubMenuSelected(sec, 'Veg') ? 'btn-gold btn-sm' : 'btn-outline-gold btn-sm'}
                        style={{ padding: '0.25rem 0.65rem', fontSize: '0.74rem' }}
                      >
                        {isSubMenuSelected(sec, 'Veg') ? (
                          <>
                            <Check size={13} />
                            {language === 'ta' ? 'சைவம் தேர்ந்தெடுக்கப்பட்டது' : 'Veg Selected'}
                          </>
                        ) : (
                          language === 'ta'
                            ? `சைவம் தேர்வு (${sec.vegItems.length})`
                            : `Select Veg (${sec.vegItems.length})`
                        )}
                      </button>
                    </div>
                    <div style={{ display: 'grid', gap: '0.45rem' }}>
                      {sec.vegItems.map((item) =>
                        sec.isSnacksWithPricing
                          ? renderSelectableAdditionalItem(item, `${sec.title} — Veg`)
                          : renderItemButton(item, sec.title, 'Veg')
                      )}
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
                      <button
                        type="button"
                        onClick={() => toggleSubMenu(sec, 'Non-Veg')}
                        className={isSubMenuSelected(sec, 'Non-Veg') ? 'btn-gold btn-sm' : 'btn-outline-gold btn-sm'}
                        style={{ padding: '0.25rem 0.65rem', fontSize: '0.74rem' }}
                      >
                        {isSubMenuSelected(sec, 'Non-Veg') ? (
                          <>
                            <Check size={13} />
                            {language === 'ta' ? 'அசைவம் தேர்ந்தெடுக்கப்பட்டது' : 'Non-Veg Selected'}
                          </>
                        ) : (
                          language === 'ta'
                            ? `அசைவம் தேர்வு (${sec.nonVegItems.length})`
                            : `Select Non-Veg (${sec.nonVegItems.length})`
                        )}
                      </button>
                    </div>
                    <div style={{ display: 'grid', gap: '0.45rem' }}>
                      {sec.nonVegItems.map((item) =>
                        sec.isSnacksWithPricing
                          ? renderSelectableAdditionalItem(item, `${sec.title} — Non-Veg`)
                          : renderItemButton(item, sec.title, 'Non-Veg')
                      )}
                    </div>
                  </div>
                </div>

                {/* Additional Food Items (Included Across All Food Menu Sections except Snacks) */}
                {!sec.isSnacksWithPricing && (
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
                      renderSelectableAdditionalItem(
                        { ...item, id: `${sec.id}-${item.id}` },
                        sec.title
                      )
                    )}
                  </div>
                </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
