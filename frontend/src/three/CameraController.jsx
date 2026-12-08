import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { STAGE_BACKGROUNDS } from './BackgroundPlane';

/**
 * Perspective Camera Controller with:
 * - Cinematic wide-to-subject intro dolly
 * - Dynamic Z distance adapting cleanly to each active photo's aspect ratio + mobile/desktop screen ratio
 * - Smooth 3D video-like subtle dolly sweep when transitioning between backgrounds
 */
export function CameraController({
  scrollWaypointRef,
  activeBgIndex = 0,
  cameraResetNonce,
  immersivePreview,
  reducedMotion
}) {
  const { camera, size } = useThree();
  const introOffset = useRef({
    z: reducedMotion ? 0 : 2.6,
    y: reducedMotion ? 0 : 0.32,
    fov: reducedMotion ? 44 : 52
  });
  const transitionPulse = useRef({ z: 0, roll: 0 });
  const targetVec = useRef(new THREE.Vector3(0, 0, 7.6));

  const getBaseDistance = () => {
    const aspect = size.width / Math.max(size.height, 1);
    const bgAspect = STAGE_BACKGROUNDS[activeBgIndex]?.aspect || 1.778;
    const wideBoost = bgAspect > 1.9 ? 1.45 : bgAspect > 1.6 ? 0.65 : 0;

    if (aspect < 0.72) return 11.4 + wideBoost; // Mobile portrait
    if (aspect < 1.05) return 9.6 + wideBoost * 0.8; // Tablet / square
    if (aspect < 1.45) return 8.2 + wideBoost * 0.6; // 1366x768 laptop
    return 7.3 + wideBoost * 0.45; // Desktop
  };

  useEffect(() => {
    if (reducedMotion) {
      introOffset.current = { z: 0, y: 0, fov: 44 };
      return;
    }
    introOffset.current = { z: 2.8, y: 0.3, fov: 52 };
    const tween = gsap.to(introOffset.current, {
      z: 0,
      y: 0,
      fov: 44,
      duration: 2.1,
      ease: 'power3.out'
    });
    return () => tween.kill();
  }, [cameraResetNonce, reducedMotion]);

  // Subtle 3D camera sweep whenever the active section switches to a new uploaded background photo
  useEffect(() => {
    if (reducedMotion) return;
    transitionPulse.current.z = 0.85;
    const tween = gsap.to(transitionPulse.current, {
      z: 0,
      duration: 1.35,
      ease: 'power2.out'
    });
    return () => tween.kill();
  }, [activeBgIndex, reducedMotion]);

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.getElapsedTime();
    const baseZ = getBaseDistance();
    const wp = scrollWaypointRef?.current ?? { x: 0, y: 0, zOffset: 0, fovOffset: 0 };

    const driftX = reducedMotion ? 0 : Math.sin(t * 0.25) * 0.16;
    const driftY = reducedMotion ? 0 : Math.cos(t * 0.2) * 0.08;
    const mouseX = reducedMotion ? 0 : pointer.x * (immersivePreview ? 0.55 : 0.28);
    const mouseY = reducedMotion ? 0 : pointer.y * (immersivePreview ? 0.3 : 0.15);

    const desiredX = wp.x + driftX + mouseX;
    const desiredY = wp.y + driftY + introOffset.current.y + mouseY;
    const desiredZ =
      baseZ +
      wp.zOffset +
      introOffset.current.z +
      transitionPulse.current.z -
      (immersivePreview ? 0.7 : 0);
    const desiredFov = introOffset.current.fov + (wp.fovOffset || 0);

    camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredX, 3.4, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredY, 3.4, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredZ, 3.2, delta);

    if (Math.abs(camera.fov - desiredFov) > 0.02) {
      camera.fov = THREE.MathUtils.damp(camera.fov, desiredFov, 3.4, delta);
      camera.updateProjectionMatrix();
    }

    targetVec.current.set(wp.x * 0.4, wp.y * 0.4, 0);
    camera.lookAt(targetVec.current);
  });

  return null;
}
