import { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'ta', label: 'தமிழ்', flag: '🇮🇳' }
];

export function LanguageDropdown() {
  const { language, setLanguage } = usePlatform();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const current = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        title="Select Language (English / தமிழ்)"
        className="btn-outline-gold btn-sm"
        style={{
          padding: '0.38rem 0.65rem',
          fontWeight: 700,
          fontSize: '0.78rem',
          whiteSpace: 'nowrap',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.32rem'
        }}
      >
        <Globe size={14} />
        <span>{current.flag}</span>
        <span>{current.label}</span>
        <ChevronDown size={13} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Language options"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            right: 0,
            minWidth: '148px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-gold)',
            borderRadius: '12px',
            boxShadow: '0 14px 32px rgba(41, 35, 31, 0.18)',
            padding: '0.35rem',
            zIndex: 80,
            display: 'grid',
            gap: '0.25rem'
          }}
        >
          {LANGUAGES.map((opt) => {
            const active = language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLanguage(opt.code);
                  setOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.48rem 0.65rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: active ? 'rgba(176, 141, 87, 0.16)' : 'transparent',
                  color: 'var(--text-espresso)',
                  fontWeight: active ? 700 : 500,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span>{opt.flag}</span>
                  <span>{opt.label}</span>
                </span>
                {active && <Check size={14} color="#8C6B3B" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
