import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Soft floating champagne-gold dust motes across multiple Z depth layers.
 */
export function Particles({ count = 110, reducedMotion }) {
  const pointsRef = useRef();

  const softCircleTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 245, 224, 1)');
    grad.addColorStop(0.4, 'rgba(205, 166, 104, 0.75)');
    grad.addColorStop(1, 'rgba(176, 141, 87, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = 0.35 + Math.random() * 4.2;
      spd[i] = 0.15 + Math.random() * 0.35;
    }
    return { positions: pos, speeds: spd };
  }, [count]);

  useFrame(({ clock }, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const t = clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      let y = posAttr.getY(i) + speeds[i] * delta * 0.32;
      const x = posAttr.getX(i) + Math.sin(t * 0.35 + i) * delta * 0.04;
      if (y > 4.2) y = -4.2;
      posAttr.setXY(i, x, y);
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        map={softCircleTexture}
        size={0.14}
        transparent
        opacity={0.72}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}
