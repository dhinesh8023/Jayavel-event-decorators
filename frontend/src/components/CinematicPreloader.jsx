import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

export function CinematicPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 2000;
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setDismissed(true);
          onComplete?.();
        }, 250);
      }
    }, 35);
    return () => clearInterval(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setDismissed(true);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeOut' } }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            background: 'linear-gradient(160deg, #FFFFFF 0%, #F7F5F0 55%, #E8DFD0 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            textAlign: 'center'
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: '1rem' }}
          >
            <BrandLogo variant="decor" size={88} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="font-display"
            style={{
              fontSize: 'clamp(1.6rem, 4vw, 2.5rem)',
              color: '#292929',
              letterSpacing: '0.06em',
              marginBottom: '0.35rem'
            }}
          >
            JAYAVEL WEDDING EVENTS &amp; CATERING
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="font-editorial"
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.35rem)',
              fontStyle: 'italic',
              color: '#8C6B3B',
              marginBottom: '1.75rem'
            }}
          >
            “Creating Moments. Crafting Memories.”
          </motion.p>

          <div
            style={{
              width: 'min(280px, 78vw)',
              height: '4px',
              borderRadius: '999px',
              background: 'rgba(198, 174, 140, 0.28)',
              overflow: 'hidden',
              marginBottom: '0.6rem'
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #C6AE8C, #8C6B3B)',
                transition: 'width 0.08s linear'
              }}
            />
          </div>

          <span style={{ fontSize: '0.75rem', color: '#6E655E', marginBottom: '1.5rem' }}>
            {progress}%
          </span>

          <button
            type="button"
            onClick={handleSkip}
            className="btn-outline-gold btn-sm"
            style={{ fontSize: '0.78rem', padding: '0.4rem 1rem' }}
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
