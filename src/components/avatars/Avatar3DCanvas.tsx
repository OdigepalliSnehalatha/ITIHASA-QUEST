import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Avatar3DDefinition, getAvatar3DById } from '../../data/avatars3dCatalog';
import { animateAvatarJoints, AvatarAnimState, buildAvatar3DCharacter } from './buildAvatar3DMesh';

export type AvatarViewAngle = 'front' | 'side' | 'back' | 'turntable';

interface Avatar3DCanvasProps {
  avatarId: string;
  animation?: AvatarAnimState;
  viewAngle?: AvatarViewAngle;
  quality?: 'low' | 'medium' | 'high';
  interactive?: boolean;
  compact?: boolean;
  className?: string;
}

export const Avatar3DCanvas: React.FC<Avatar3DCanvasProps> = ({
  avatarId,
  animation = 'idle',
  viewAngle = 'front',
  quality = 'high',
  interactive = true,
  compact = false,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AvatarAnimState>(animation);
  const viewAngleRef = useRef<AvatarViewAngle>(viewAngle);
  const manualYawRef = useRef<number>(0);
  const draggingRef = useRef<{ active: boolean; lastX: number }>({ active: false, lastX: 0 });
  const [webglOk, setWebglOk] = useState(true);

  const def: Avatar3DDefinition = getAvatar3DById(avatarId);

  useEffect(() => {
    animRef.current = animation;
  }, [animation]);

  useEffect(() => {
    viewAngleRef.current = viewAngle;
    if (viewAngle === 'front') manualYawRef.current = 0;
    else if (viewAngle === 'side') manualYawRef.current = Math.PI / 2;
    else if (viewAngle === 'back') manualYawRef.current = Math.PI;
  }, [viewAngle]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = Math.max(compact ? 64 : 180, container.clientWidth || (compact ? 80 : 280));
    const height = Math.max(compact ? 72 : 220, container.clientHeight || (compact ? 90 : 340));

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: quality !== 'low',
        alpha: true,
        powerPreference: quality === 'low' ? 'low-power' : 'high-performance'
      });
    } catch {
      setWebglOk(false);
      return;
    }

    const dpr = quality === 'low' ? 1 : quality === 'medium' ? Math.min(window.devicePixelRatio, 1.5) : Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(compact ? 38 : 34, width / height, 0.1, 40);
    camera.position.set(0, compact ? 0.18 : 0.12, compact ? 3.55 : 4.1);
    camera.lookAt(0, -0.08, 0);

    const ambient = new THREE.AmbientLight(0xfffbeb, 0.9);
    const keyLight = new THREE.DirectionalLight(0xfef08a, 1.5);
    keyLight.position.set(2.5, 4, 3.5);
    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.65);
    fillLight.position.set(-3, 2, -2.5);
    scene.add(ambient, keyLight, fillLight);

    const segs = quality === 'low' ? 10 : quality === 'medium' ? 16 : 22;
    const joints = buildAvatar3DCharacter(def, segs);
    scene.add(joints.root);

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const t = (now - startTime) * 0.001;

      if (viewAngleRef.current === 'turntable' && !draggingRef.current.active) {
        manualYawRef.current += 0.012;
      }

      joints.root.rotation.y += (manualYawRef.current - joints.root.rotation.y) * 0.14;
      animateAvatarJoints(joints, animRef.current, t);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    const handleResize = () => {
      if (!container) return;
      const nw = container.clientWidth || width;
      const nh = container.clientHeight || height;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
          else mesh.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [def, quality, compact]);

  if (!webglOk) {
    return (
      <div className={`flex flex-col items-center justify-center bg-stone-900/80 rounded-2xl ${className}`}>
        <span className={compact ? 'text-3xl' : 'text-6xl'}>{def.icon}</span>
        {!compact && <span className="text-xs text-amber-200 font-serif mt-2">{def.name}</span>}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        if (!interactive) return;
        draggingRef.current = { active: true, lastX: e.clientX };
      }}
      onPointerMove={(e) => {
        if (!interactive || !draggingRef.current.active) return;
        const dx = e.clientX - draggingRef.current.lastX;
        draggingRef.current.lastX = e.clientX;
        manualYawRef.current += dx * 0.015;
      }}
      onPointerUp={() => {
        draggingRef.current.active = false;
      }}
      onPointerLeave={() => {
        draggingRef.current.active = false;
      }}
      className={`${interactive ? 'cursor-grab active:cursor-grabbing touch-pan-y' : ''} ${className}`}
      aria-label={`3D Model of ${def.name}`}
    />
  );
};
