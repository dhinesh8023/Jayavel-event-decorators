import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Lighting } from './Lighting';
import {
  BackgroundPlane,
  SECTION_TO_BG_INDEX,
  STAGE_BACKGROUNDS
} from './BackgroundPlane';
import { Particles } from './Particles';
import { WeddingVenue } from './WeddingVenue';
import { CameraController } from './CameraController';
import { useScrollCameraSync } from './ScrollScene';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { usePlatform } from '../context/PlatformContext';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function FallbackImageEnvironment({ activeIndex, isDark }) {
  return (
    <div
      className="canvas-backdrop-layer"
      style={{
        backgroundColor: isDark ? '#161210' : '#F5F0E6',
        overflow: 'hidden'
      }}
    >
      {STAGE_BACKGROUNDS.map((bg, idx) => (
        <img
          key={bg.id}
          src={bg.url}
          alt={bg.label}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            opacity: idx === activeIndex ? 0.92 : 0,
            transform: idx === activeIndex ? 'scale(1.03)' : 'scale(1)',
            transition: 'opacity 1.1s ease, transform 6s ease'
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isDark
            ? 'radial-gradient(circle at center, rgba(22,18,16,0.22) 0%, rgba(22,18,16,0.82) 100%)'
            : 'radial-gradient(circle at center, rgba(245,240,230,0.08) 0%, rgba(245,240,230,0.7) 100%)'
        }}
      />
    </div>
  );
}

export function Scene() {
  const reducedMotion = useReducedMotion();
  const {
    activeSection,
    setActiveSection,
    cameraResetNonce,
    immersivePreview,
    manualBgIndex,
    theme
  } = usePlatform();

  const isDark = theme === 'dark';

  const scrollWaypointRef = useRef({ x: 0, y: 0.04, zOffset: 0, fovOffset: 0 });
  const scrollProgressRef = useRef(0);
  const [webglAvailable, setWebglAvailable] = useState(true);

  const activeBgIndex =
    manualBgIndex !== null
      ? manualBgIndex
      : SECTION_TO_BG_INDEX[activeSection] ?? 0;

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglAvailable(false);
    } catch {
      setWebglAvailable(false);
    }
  }, []);

  useScrollCameraSync({
    scrollWaypointRef,
    scrollProgressRef,
    setActiveSection,
    reducedMotion
  });

  if (!webglAvailable) {
    return <FallbackImageEnvironment activeIndex={activeBgIndex} isDark={isDark} />;
  }

  return (
    <WebGLErrorBoundary fallback={<FallbackImageEnvironment activeIndex={activeBgIndex} isDark={isDark} />}>
      <div className="canvas-backdrop-layer" aria-hidden="true">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.3, 10.4], fov: 52, near: 0.1, far: 50 }}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        >
          <Lighting scrollProgressRef={scrollProgressRef} reducedMotion={reducedMotion} isDark={isDark} />
          <Suspense fallback={null}>
            <BackgroundPlane
              activeIndex={activeBgIndex}
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
              isDark={isDark}
            />
          </Suspense>
          <WeddingVenue isMobile={typeof window !== 'undefined' && window.innerWidth <= 768} />
          <Particles count={95} reducedMotion={reducedMotion} />
          <CameraController
            scrollWaypointRef={scrollWaypointRef}
            activeBgIndex={activeBgIndex}
            cameraResetNonce={cameraResetNonce}
            immersivePreview={immersivePreview}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
