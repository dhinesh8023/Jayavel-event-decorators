import { motion, AnimatePresence } from 'framer-motion';

/**
 * Fast, smooth luxury ivory & champagne curtain transition between pages.
 */
export function CurtainTransition({ routeKey }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={routeKey}
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        exit={{ scaleX: 1 }}
        transition={{ duration: 0.36, ease: [0.65, 0, 0.35, 1] }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 110,
          pointerEvents: 'none',
          transformOrigin: 'left center',
          background: 'linear-gradient(135deg, #F7F5F0 0%, #E8DFD0 50%, #C6AE8C 100%)'
        }}
      />
    </AnimatePresence>
  );
}
