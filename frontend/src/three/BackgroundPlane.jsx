import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

export const STAGE_BACKGROUNDS = [
  {
    id: 'bg-2',
    url: '/images/backgrounds/bg-stage-2.jpg',
    aspect: 1024 / 457, // 2.241 panoramic ivory & maroon swag stage
    label: 'Royal Ivory & Floral Ring Stage'
  },
  {
    id: 'bg-3',
    url: '/images/backgrounds/bg-stage-3.jpg',
    aspect: 1024 / 768, // 1.333 heart floral emerald stage
    label: 'Floral Heart & Golden Pillar Stage'
  },
  {
    id: 'bg-4',
    url: '/images/backgrounds/bg-stage-4.jpg',
    aspect: 1024 / 781, // 1.311 gold lattice & diamond trellis stage
    label: 'Golden Lattice & Trellis Lighting Stage'
  },
  {
    id: 'bg-1',
    url: '/images/backgrounds/bg-stage-1.jpg',
    aspect: 1024 / 576, // 1.778 golden kalash & floral circle stage
    label: 'Heritage Kalash & Floral Halo Stage'
  }
];

export const SECTION_TO_BG_INDEX = {
  home: 0,
  about: 0,
  decorations: 1,
  catering: 2,
  packages: 2,
  'how-it-works': 3,
  reviews: 3,
  booking: 3,
  contact: 0
};

/**
 * Multi-photo 3D Background Environment:
 * Uses the 4 clean uploaded stage photographs with exact aspect ratios,
 * smooth 3D video-like depth cross-transitions between sections,
 * slow cinematic drift, and multi-layer parallax.
 */
export function BackgroundPlane({ activeIndex = 0, scrollProgressRef, reducedMotion, isDark = false }) {
  const textures = useTexture(STAGE_BACKGROUNDS.map((b) => b.url));
  const { viewport } = useThree();
  const groupRef = useRef();
  const layerRefs = useRef([]);
  const matRefs = useRef([]);
  const foregroundVeilRef = useRef();

  useMemo(() => {
    textures.forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
    });
  }, [textures]);

  const planeDimsList = useMemo(() => {
    const baseHeight = 6.35;
    return STAGE_BACKGROUNDS.map((bg) => ({
      width: baseHeight * bg.aspect,
      height: baseHeight
    }));
  }, []);

  const vignetteTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(256, 256, 155, 256, 256, 260);
    if (isDark) {
      grad.addColorStop(0, 'rgba(22, 18, 16, 0)');
      grad.addColorStop(0.74, 'rgba(22, 18, 16, 0.22)');
      grad.addColorStop(1, 'rgba(22, 18, 16, 0.92)');
    } else {
      grad.addColorStop(0, 'rgba(245, 240, 230, 0)');
      grad.addColorStop(0.74, 'rgba(245, 240, 230, 0.12)');
      grad.addColorStop(1, 'rgba(245, 240, 230, 0.88)');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [isDark]);

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.getElapsedTime();
    const p = scrollProgressRef?.current ?? 0;

    if (groupRef.current && !reducedMotion) {
      const targetRotY = pointer.x * 0.042 + Math.sin(t * 0.32) * 0.024;
      const targetRotX = -pointer.y * 0.028 + Math.cos(t * 0.24) * 0.014;

      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        targetRotY,
        3,
        delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        targetRotX,
        3,
        delta
      );
    }

    // 3D Video-style smooth cross-dissolve, gentle Ken Burns motion & Z-depth fly-through across the 4 photos
    STAGE_BACKGROUNDS.forEach((_, idx) => {
      const mesh = layerRefs.current[idx];
      const mat = matRefs.current[idx];
      if (!mesh || !mat) return;

      const isActive = idx === activeIndex;
      const targetOpacity = isActive ? 1 : 0;
      const targetZ = isActive ? 0 : idx < activeIndex ? 1.15 : -1.35;
      const targetScale = isActive
        ? reducedMotion
          ? 1
          : 1.032 + Math.sin(t * 0.34 + idx) * 0.028
        : 0.94;

      mat.opacity = THREE.MathUtils.damp(mat.opacity, targetOpacity, 3.2, delta);
      mesh.position.z = THREE.MathUtils.damp(mesh.position.z, targetZ, 2.8, delta);
      if (isActive && !reducedMotion) {
        mesh.position.x = THREE.MathUtils.damp(mesh.position.x, Math.sin(t * 0.25) * 0.14, 2.4, delta);
        mesh.position.y = THREE.MathUtils.damp(mesh.position.y, Math.cos(t * 0.21) * 0.08, 2.4, delta);
      }
      const nextScale = THREE.MathUtils.damp(mesh.scale.x, targetScale, 2.6, delta);
      mesh.scale.set(nextScale, nextScale, 1);
      mesh.visible = mat.opacity > 0.01;
    });

    if (foregroundVeilRef.current && !reducedMotion) {
      foregroundVeilRef.current.position.x = THREE.MathUtils.damp(
        foregroundVeilRef.current.position.x,
        pointer.x * 0.25 + Math.sin(p * Math.PI * 2) * 0.2,
        3,
        delta
      );
    }
  });

  const activeDims = planeDimsList[activeIndex] || planeDimsList[0];
  const backdropWidth = Math.max(activeDims.width * 2.5, viewport.width * 2.6);
  const backdropHeight = Math.max(activeDims.height * 2.3, viewport.height * 2.4);

  return (
    <group ref={groupRef}>
      {/* Deep Atmosphere Backdrop */}
      <mesh position={[0, 0, -2.2]}>
        <planeGeometry args={[backdropWidth, backdropHeight]} />
        <meshBasicMaterial color={isDark ? '#1B1512' : '#EFE6D5'} />
      </mesh>

      {/* Warm Champagne Rim Aura */}
      <mesh position={[0, 0, -0.55]}>
        <planeGeometry args={[activeDims.width + 0.55, activeDims.height + 0.55]} />
        <meshStandardMaterial
          color="#C9A875"
          emissive="#B08D57"
          emissiveIntensity={0.22}
          roughness={0.5}
          metalness={0.3}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* 4 Uploaded Stage Photograph Depth Planes with 3D Cross-Transitions */}
      {STAGE_BACKGROUNDS.map((bg, idx) => (
        <mesh
          key={bg.id}
          ref={(el) => {
            layerRefs.current[idx] = el;
          }}
          position={[0, 0, idx === 0 ? 0 : -1.2]}
        >
          <planeGeometry args={[planeDimsList[idx].width, planeDimsList[idx].height]} />
          <meshBasicMaterial
            ref={(el) => {
              matRefs.current[idx] = el;
            }}
            map={textures[idx]}
            toneMapped={false}
            transparent
            opacity={idx === 0 ? 1 : 0}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Soft Ivory Edge Vignette */}
      <mesh position={[0, 0, 0.22]}>
        <planeGeometry args={[activeDims.width + 0.2, activeDims.height + 0.2]} />
        <meshBasicMaterial map={vignetteTexture} transparent depthWrite={false} />
      </mesh>

      {/* Subtle Foreground Parallax Glass Columns */}
      <group ref={foregroundVeilRef} position={[0, 0, 1.0]}>
        <mesh position={[-activeDims.width * 0.53, 0, 0]}>
          <planeGeometry args={[1.3, activeDims.height * 1.15]} />
          <meshStandardMaterial
            color={isDark ? '#241D19' : '#F5F0E6'}
            transparent
            opacity={0.24}
            roughness={0.4}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[activeDims.width * 0.53, 0, 0]}>
          <planeGeometry args={[1.3, activeDims.height * 1.15]} />
          <meshStandardMaterial
            color={isDark ? '#241D19' : '#F5F0E6'}
            transparent
            opacity={0.24}
            roughness={0.4}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}
