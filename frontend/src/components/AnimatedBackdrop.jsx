import { useMemo } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Reusable smooth motion backdrop for Entrance Subpage, Stage Videos Subpage, and Admin Page
 * so EVERY page across the platform has continuous living background motion.
 */
export function AnimatedBackdrop({
  imageUrl = '/images/backgrounds/bg-stage-2.jpg',
  opacity = 0.28
}) {
  const reducedMotion = useReducedMotion();

  const motes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 7) % 94}%`,
        top: `${(i * 23 + 11) % 90}%`,
        size: 6 + (i % 4) * 4,
        delay: `${(i % 6) * 0.9}s`,
        duration: `${7 + (i % 5) * 2}s`
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        backgroundColor: 'var(--bg-ivory)'
      }}
    >
      {/* Continuous Ken Burns Slow Pan & Zoom Photo Layer */}
      <div
        style={{
          position: 'absolute',
          inset: '-4%',
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity,
          animation: reducedMotion ? 'none' : 'jayavelKenBurns 26s ease-in-out infinite alternate'
        }}
      />

      {/* Theme-Aware Ivory / Obsidian Atmospheric Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'var(--bg-backdrop-overlay)'
        }}
      />

      {/* Floating Champagne Golden Motes */}
      {!reducedMotion &&
        motes.map((m) => (
          <span
            key={m.id}
            style={{
              position: 'absolute',
              left: m.left,
              top: m.top,
              width: m.size,
              height: m.size,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(255,245,220,0.95) 0%, rgba(176,141,87,0.45) 60%, transparent 100%)',
              animation: `jayavelFloatMote ${m.duration} ease-in-out ${m.delay} infinite alternate`
            }}
          />
        ))}

      <style>{`
        @keyframes jayavelKenBurns {
          0% {
            transform: scale(1) translate3d(0%, 0%, 0);
          }
          50% {
            transform: scale(1.065) translate3d(-1.4%, -1%, 0);
          }
          100% {
            transform: scale(1.035) translate3d(1.4%, 1%, 0);
          }
        }
        @keyframes jayavelFloatMote {
          0% {
            transform: translate3d(0, 0, 0) scale(0.9);
            opacity: 0.35;
          }
          100% {
            transform: translate3d(14px, -28px, 0) scale(1.25);
            opacity: 0.8;
          }
        }
      `}</style>
    </div>
  );
}
