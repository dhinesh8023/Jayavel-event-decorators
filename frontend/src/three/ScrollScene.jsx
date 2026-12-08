import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SECTION_WAYPOINTS = [
  { id: 'home', x: 0, y: 0.04, zOffset: 0, fovOffset: 0 },
  { id: 'about', x: -0.42, y: 0.12, zOffset: -0.65, fovOffset: -2 },
  { id: 'decorations', x: 0.38, y: -0.05, zOffset: -0.95, fovOffset: -3 },
  { id: 'catering', x: -0.35, y: -0.1, zOffset: -0.5, fovOffset: -1.5 },
  { id: 'packages', x: 0.25, y: 0.14, zOffset: 0.35, fovOffset: 2 },
  { id: 'how-it-works', x: -0.25, y: 0.02, zOffset: -0.3, fovOffset: -1 },
  { id: 'reviews', x: 0.22, y: -0.06, zOffset: 0.15, fovOffset: 1 },
  { id: 'booking', x: 0, y: 0.04, zOffset: -0.45, fovOffset: -1.5 },
  { id: 'contact', x: 0, y: 0.08, zOffset: 0.55, fovOffset: 2.5 }
];

/**
 * Synchronizes GSAP ScrollTrigger across the continuous 10-section page
 * with the Three.js camera waypoint ref. Reverses naturally on upward scroll.
 */
export function useScrollCameraSync({
  scrollWaypointRef,
  scrollProgressRef,
  setActiveSection,
  reducedMotion
}) {
  useEffect(() => {
    const triggers = [];

    // Overall page progress tracker
    const mainTrigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        if (scrollProgressRef) {
          scrollProgressRef.current = self.progress;
        }
      }
    });
    triggers.push(mainTrigger);

    SECTION_WAYPOINTS.forEach((wp) => {
      const el = document.getElementById(wp.id);
      if (!el) return;

      const t = ScrollTrigger.create({
        trigger: el,
        start: 'top 60%',
        end: 'bottom 40%',
        onEnter: () => {
          setActiveSection(wp.id);
          if (!reducedMotion && scrollWaypointRef) {
            gsap.to(scrollWaypointRef.current, {
              x: wp.x,
              y: wp.y,
              zOffset: wp.zOffset,
              fovOffset: wp.fovOffset,
              duration: 1.1,
              ease: 'power2.out',
              overwrite: 'auto'
            });
          }
        },
        onEnterBack: () => {
          setActiveSection(wp.id);
          if (!reducedMotion && scrollWaypointRef) {
            gsap.to(scrollWaypointRef.current, {
              x: wp.x,
              y: wp.y,
              zOffset: wp.zOffset,
              fovOffset: wp.fovOffset,
              duration: 1.1,
              ease: 'power2.out',
              overwrite: 'auto'
            });
          }
        }
      });
      triggers.push(t);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [scrollWaypointRef, scrollProgressRef, setActiveSection, reducedMotion]);
}

export function ScrollScene() {
  // Architectural wrapper marker for scroll-linked 3D coordination
  return null;
}
