import { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, RotateCw } from 'lucide-react';

/**
 * Continuous 60fps 360-degree 3D carousel:
 * - Always rotates smoothly on mount via requestAnimationFrame.
 * - Client can manually stop/step rotation.
 * - Whenever stopped manually, displays a 10-second countdown and automatically resumes rotating.
 */
export function Carousel360({
  items,
  title,
  subtitle,
  onSelectItem,
  cardWidth = 'clamp(165px, 24vw, 265px)',
  cardHeight = 'clamp(108px, 15vw, 168px)',
  stageHeight = 'clamp(225px, 34vw, 325px)',
  desktopRadius = 315,
  tabletRadius = 235,
  mobileRadius = 165
}) {
  const ringRef = useRef(null);
  const angleRef = useRef(0);
  const lastTimeRef = useRef(null);

  const [isRotating, setIsRotating] = useState(true);
  const [stopNonce, setStopNonce] = useState(0);
  const [resumeCountdown, setResumeCountdown] = useState(0);
  const [radius, setRadius] = useState(desktopRadius);

  const angleStep = 360 / Math.max(items.length, 1);

  useEffect(() => {
    const updateRadius = () => {
      if (window.innerWidth < 520) setRadius(mobileRadius);
      else if (window.innerWidth < 860) setRadius(tabletRadius);
      else setRadius(desktopRadius);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, [desktopRadius, tabletRadius, mobileRadius]);

  const applyTransform = (deg) => {
    if (ringRef.current) {
      ringRef.current.style.transform = `translateZ(-${radius}px) rotateY(${deg}deg)`;
    }
  };

  // Continuous 60fps requestAnimationFrame rotation whenever isRotating is true
  useEffect(() => {
    if (!isRotating) {
      lastTimeRef.current = null;
      return;
    }

    let rafId;
    const tick = (now) => {
      if (lastTimeRef.current !== null) {
        const dt = Math.min((now - lastTimeRef.current) / 1000, 0.1);
        angleRef.current -= dt * 18; // Smooth 18 deg/sec continuous rotation
        applyTransform(angleRef.current);
      }
      lastTimeRef.current = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isRotating, radius]);

  // Ensure initial/radius changes apply cleanly when paused
  useEffect(() => {
    applyTransform(angleRef.current);
  }, [radius]);

  // 10-second auto-resume countdown whenever manually stopped
  useEffect(() => {
    if (isRotating) {
      setResumeCountdown(0);
      return;
    }

    setResumeCountdown(10);
    const interval = setInterval(() => {
      setResumeCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRotating(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRotating, stopNonce]);

  const handleManualStop = () => {
    setIsRotating(false);
    setStopNonce((n) => n + 1);
  };

  const handleResumeNow = () => {
    setResumeCountdown(0);
    setIsRotating(true);
  };

  const handleStep = (deltaDeg) => {
    // Pause and reset 10s timer if user steps manually
    setIsRotating(false);
    setStopNonce((n) => n + 1);
    angleRef.current += deltaDeg;
    if (ringRef.current) {
      ringRef.current.style.transition = 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
      applyTransform(angleRef.current);
      setTimeout(() => {
        if (ringRef.current) ringRef.current.style.transition = 'none';
      }, 560);
    }
  };

  return (
    <div
      className="ivory-card"
      style={{
        padding: 'clamp(1rem, 2.5vw, 1.5rem)',
        background: 'var(--bg-ivory)',
        border: '1px solid var(--border-gold)'
      }}
    >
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
        <div>
          <h3 className="font-display" style={{ fontSize: '1.35rem' }}>
            {title}
          </h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            {isRotating
              ? subtitle
              : `Rotation stopped — automatically resumes in ${resumeCountdown}s`}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => handleStep(angleStep)}
            className="btn-outline-gold btn-sm"
          >
            <RotateCcw size={14} />
            Left
          </button>

          {isRotating ? (
            <button
              type="button"
              onClick={handleManualStop}
              className="btn-gold btn-sm"
            >
              <Pause size={14} />
              Stop 360°
            </button>
          ) : (
            <button
              type="button"
              onClick={handleResumeNow}
              className="btn-gold btn-sm"
            >
              <Play size={14} />
              Resume ({resumeCountdown}s)
            </button>
          )}

          <button
            type="button"
            onClick={() => handleStep(-angleStep)}
            className="btn-outline-gold btn-sm"
          >
            <RotateCw size={14} />
            Right
          </button>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          height: stageHeight,
          perspective: '1250px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '16px',
          background: 'var(--bg-carousel-stage)',
          border: '1px solid var(--border-sand)'
        }}
      >
        <div
          ref={ringRef}
          style={{
            width: cardWidth,
            height: cardHeight,
            position: 'relative',
            transformStyle: 'preserve-3d',
            transform: `translateZ(-${radius}px) rotateY(0deg)`
          }}
        >
          {items.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => {
                handleManualStop();
                onSelectItem(item);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleManualStop();
                  onSelectItem(item);
                }
              }}
              style={{
                position: 'absolute',
                inset: 0,
                transform: `rotateY(${idx * angleStep}deg) translateZ(${radius}px)`,
                borderRadius: '12px',
                overflow: 'hidden',
                border: '2px solid rgba(176,141,87,0.75)',
                background: 'var(--bg-card)',
                boxShadow: '0 14px 30px rgba(41,35,31,0.2)',
                cursor: 'pointer'
              }}
            >
              <img
                src={item.image}
                alt={item.modelNo || item.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  background: 'var(--bg-frame)',
                  display: 'block'
                }}
              />
              {(item.modelNo || item.priceLabel) && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: 4,
                    left: 6,
                    right: 6,
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '0.15rem 0.5rem',
                    borderRadius: '999px',
                    background: 'var(--bg-glass-strong)',
                    fontSize: '0.68rem',
                    fontWeight: 700
                  }}
                >
                  <span>{item.modelNo}</span>
                  <span style={{ color: 'var(--accent-gold-dark)' }}>{item.priceLabel}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
