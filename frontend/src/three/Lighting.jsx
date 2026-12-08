import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Warm cinematic lighting tailored for the ivory & champagne gold palette.
 * Enhances depth layers without distorting or overexposing the uploaded photograph.
 */
export function Lighting({ scrollProgressRef, reducedMotion, isDark = false }) {
  const keyLightRef = useRef();
  const warmSpotRef = useRef();

  useFrame((_, delta) => {
    if (reducedMotion || !keyLightRef.current || !warmSpotRef.current) return;
    const p = scrollProgressRef?.current ?? 0;
    const targetX = Math.sin(p * Math.PI * 2) * 2.2;
    const targetIntensity = 0.85 + Math.sin(p * Math.PI) * 0.25;

    keyLightRef.current.position.x = THREE.MathUtils.damp(
      keyLightRef.current.position.x,
      targetX,
      3,
      delta
    );
    warmSpotRef.current.intensity = THREE.MathUtils.damp(
      warmSpotRef.current.intensity,
      targetIntensity,
      3,
      delta
    );
  });

  const sceneColor = isDark ? '#161210' : '#F5F0E6';

  return (
    <>
      <color attach="background" args={[sceneColor]} />
      <fog attach="fog" args={[sceneColor, 9.5, 22]} />
      <ambientLight intensity={isDark ? 0.88 : 1.05} color={isDark ? '#F5DFC2' : '#FFF8EE'} />
      <directionalLight
        ref={keyLightRef}
        position={[1.8, 3.2, 5.5]}
        intensity={0.7}
        color="#FFE9C7"
      />
      <spotLight
        ref={warmSpotRef}
        position={[0, 4.2, 6.2]}
        angle={0.75}
        penumbra={0.9}
        intensity={0.9}
        color="#E6C792"
      />
      <pointLight position={[-4.5, -1.5, 3.5]} intensity={0.35} color="#D8B37C" />
      <pointLight position={[4.5, 1.5, 3.5]} intensity={0.35} color="#F2DCC0" />
    </>
  );
}
