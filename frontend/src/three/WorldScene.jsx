import { Component, Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Lighting } from './Lighting';
import { Particles } from './Particles';
import { WeddingVenue, VENUE_ZONES } from './WeddingVenue';
import { useReducedMotion } from '../hooks/useReducedMotion';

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
      return (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'linear-gradient(135deg, #FFFFFF 0%, #F7F5F0 60%, #E8DFD0 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            textAlign: 'center'
          }}
        >
          <p style={{ color: '#292929', fontWeight: 600 }}>
            3D Venue fallback active — use the zone buttons below to explore Jayavel Wedding Events &amp; Catering.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function ZoneCameraRig({ activeZone, reducedMotion, isMobile }) {
  const targetPos = useRef(new THREE.Vector3(0, 1.4, 14));
  const lookAtTarget = useRef(new THREE.Vector3(0, 0.2, 6));

  useFrame((state, delta) => {
    const zone = VENUE_ZONES.find((z) => z.id === activeZone) || VENUE_ZONES[0];
    const pointerX = reducedMotion || isMobile ? 0 : state.pointer.x * 0.85;
    const pointerY = reducedMotion || isMobile ? 0 : state.pointer.y * 0.35;

    targetPos.current.set(pointerX, (isMobile ? 1.65 : 1.35) + pointerY, zone.camZ);
    lookAtTarget.current.set(0, 0.2, zone.z - 2);

    const speed = reducedMotion ? 1 : Math.min(1, delta * 3.2);
    state.camera.position.lerp(targetPos.current, speed);
    state.camera.lookAt(lookAtTarget.current);
  });

  return null;
}

export function WorldScene({ activeZone, onSelectZone, language, accentColor = '#C6AE8C', bgColor = '#F7F5F0' }) {
  const reducedMotion = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

  return (
    <WebGLErrorBoundary>
      <div style={{ position: 'fixed', inset: 0, zIndex: 1 }}>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ fov: isMobile ? 62 : 50, near: 0.1, far: 160, position: [0, 1.4, 14] }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={[bgColor]} />
          <fog attach="fog" args={[bgColor, 16, 52]} />
          <Suspense fallback={null}>
            <Lighting />
            <ZoneCameraRig
              activeZone={activeZone}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
            />
            <WeddingVenue
              isMobile={isMobile}
              activeZone={activeZone}
              onSelectZone={onSelectZone}
              language={language}
              accentColor={accentColor}
            />
            <Particles count={isMobile ? 45 : 95} reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
