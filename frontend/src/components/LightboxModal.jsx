import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, CheckCircle2, Sparkles, CalendarCheck } from 'lucide-react';

export function LightboxModal({ model, onClose, onPrev, onNext, onEnquire }) {
  const touchStartX = useRef(null);
  useEffect(() => {
    if (!model) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [model, onClose, onPrev, onNext]);

  if (!model) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${model.modelNo} Details`}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(41, 35, 31, 0.72)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const diff = touchStartX.current - e.changedTouches[0].clientX;
          if (diff > 45 && onNext) onNext();
          else if (diff < -45 && onPrev) onPrev();
          touchStartX.current = null;
        }}
        className="glass-panel-strong"
        style={{
          maxWidth: '1040px',
          width: '100%',
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: '1.5rem',
          background: 'var(--bg-card)',
          position: 'relative'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '1rem'
          }}
        >
          <div>
            <span className="section-eyebrow" style={{ marginBottom: '0.35rem' }}>
              {model.modelNo} · {model.category}
            </span>
            <h3 className="font-display" style={{ fontSize: '1.65rem' }}>
              {model.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{
              width: 40,
              height: 40,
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

        {/* Exact Uploaded Photo Preserved Without Cropping */}
        <div
          style={{
            position: 'relative',
            borderRadius: '16px',
            overflow: 'hidden',
            border: '1px solid var(--border-gold)',
            background: 'var(--bg-frame)'
          }}
        >
          <img
            src={model.image}
            alt={`${model.modelNo} - ${model.title}`}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              objectFit: 'contain'
            }}
          />

          {onPrev && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous model"
              style={{
                position: 'absolute',
                left: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: 42,
                height: 42,
                borderRadius: '999px',
                border: '1px solid var(--border-gold)',
                background: 'var(--bg-glass-strong)',
                color: 'var(--text-espresso)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ChevronLeft size={20} />
            </button>
          )}
          {onNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next model"
              style={{
                position: 'absolute',
                right: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: 42,
                height: 42,
                borderRadius: '999px',
                border: '1px solid var(--border-gold)',
                background: 'var(--bg-glass-strong)',
                color: 'var(--text-espresso)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        <div
          style={{
            marginTop: '1.25rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '1rem',
            alignItems: 'start'
          }}
        >
          <div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-warm-grey)', textTransform: 'uppercase' }}>
              {model.priceType} (Exact Image Price)
            </div>
            <div className="font-display" style={{ fontSize: '2rem', color: 'var(--accent-gold-dark)', fontWeight: 700 }}>
              {model.priceLabel}
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
              {model.notes}
            </p>
          </div>

          <div>
            <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.4rem' }}>
              Included in Setup:
            </div>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.35rem', fontSize: '0.88rem' }}>
              {model.includes.map((inc) => (
                <li key={inc} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <CheckCircle2 size={15} color="#B08D57" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.4rem' }}>
              Optional Add-Ons:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
              {model.addOns.map((add) => (
                <span
                  key={add}
                  style={{
                    fontSize: '0.8rem',
                    padding: '0.28rem 0.7rem',
                    borderRadius: '999px',
                    background: 'var(--bg-ivory)',
                    border: '1px solid var(--border-sand)'
                  }}
                >
                  <Sparkles size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} color="#B08D57" />
                  {add}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onEnquire(model);
              }}
              className="btn-gold"
              style={{ width: '100%' }}
            >
              <CalendarCheck size={17} />
              Enquire for {model.modelNo}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
