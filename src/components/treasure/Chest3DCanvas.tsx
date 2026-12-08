import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { TreasureRarity } from '../../services/economyAndStateService';

interface Chest3DCanvasProps {
  rarity: TreasureRarity;
  isOpen: boolean;
  opening?: boolean;
  className?: string;
}

const RARITY_ACCENTS: Record<TreasureRarity, { trim: number; glow: number; body: number }> = {
  common: { body: 0x78350f, trim: 0xd97706, glow: 0xfbbf24 },
  rare: { body: 0x1e3a8a, trim: 0xfacc15, glow: 0x38bdf8 },
  epic: { body: 0x581c87, trim: 0xfbbf24, glow: 0xc084fc },
  legendary: { body: 0x7f1d1d, trim: 0xfef08a, glow: 0x22d3ee }
};

export const Chest3DCanvas: React.FC<Chest3DCanvasProps> = ({
  rarity,
  isOpen,
  opening = false,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(isOpen);
  const openingRef = useRef(opening);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    openRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    openingRef.current = opening;
  }, [opening]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const w = Math.max(200, container.clientWidth || 260);
    const h = Math.max(180, container.clientHeight || 220);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglOk(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const palette = RARITY_ACCENTS[rarity] || RARITY_ACCENTS.common;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 40);
    camera.position.set(1.3, 1.35, 3.2);
    camera.lookAt(0, 0.15, 0);

    scene.add(new THREE.AmbientLight(0xfffbeb, 0.9));
    const dir = new THREE.DirectionalLight(0xfef08a, 1.7);
    dir.position.set(3, 5, 4);
    scene.add(dir);
    const glowLight = new THREE.PointLight(palette.glow, 1.8, 8);
    glowLight.position.set(0, 0.65, 0.4);
    scene.add(glowLight);

    const chestGroup = new THREE.Group();
    scene.add(chestGroup);

    const woodMat = new THREE.MeshStandardMaterial({ color: palette.body, roughness: 0.55, metalness: 0.2 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: palette.trim,
      roughness: 0.22,
      metalness: 0.88,
      emissive: new THREE.Color(palette.trim),
      emissiveIntensity: 0.15
    });
    const gemMat = new THREE.MeshStandardMaterial({
      color: palette.glow,
      roughness: 0.1,
      metalness: 0.9,
      emissive: new THREE.Color(palette.glow),
      emissiveIntensity: 0.6
    });

    // Base Box
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.68, 0.95), woodMat);
    base.position.y = -0.1;
    chestGroup.add(base);

    // Metallic Rim Straps
    [-0.52, 0.52].forEach((x) => {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.71, 0.98), goldMat);
      strap.position.set(x, -0.1, 0);
      chestGroup.add(strap);
    });

    // Lock Clasp Plate
    const lock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.08), goldMat);
    lock.position.set(0, 0.12, 0.49);
    const keyGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.065), gemMat);
    keyGem.position.set(0, 0.12, 0.55);
    chestGroup.add(lock, keyGem);

    // Lid Hinge Pivot at Rear Edge
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.24, -0.475);
    chestGroup.add(lidPivot);

    const lidArc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.475, 0.475, 1.4, 16, 1, false, 0, Math.PI),
      woodMat
    );
    lidArc.rotation.z = Math.PI / 2;
    lidArc.position.set(0, 0, 0.475);
    lidPivot.add(lidArc);

    [-0.52, 0.52].forEach((x) => {
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(0.495, 0.495, 0.11, 16, 1, false, 0, Math.PI),
        goldMat
      );
      band.rotation.z = Math.PI / 2;
      band.position.set(x, 0, 0.475);
      lidPivot.add(band);
    });

    // Floating Coins & Diamonds inside/rising when open
    const treasureGroup = new THREE.Group();
    chestGroup.add(treasureGroup);
    for (let i = 0; i < 6; i++) {
      const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 14), goldMat);
      coin.rotation.x = Math.PI / 3;
      coin.position.set(-0.42 + i * 0.17, 0.22 + (i % 2) * 0.06, -0.1 + (i % 3) * 0.12);
      treasureGroup.add(coin);
    }
    const diamondCenter = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), gemMat);
    diamondCenter.position.set(0, 0.36, 0);
    treasureGroup.add(diamondCenter);

    let rafId = 0;
    const t0 = performance.now();
    let currentLidRot = openRef.current ? -1.15 : 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const t = (now - t0) * 0.001;

      const targetLid = openRef.current ? -1.18 : 0;
      currentLidRot += (targetLid - currentLidRot) * 0.12;
      lidPivot.rotation.x = currentLidRot;

      chestGroup.rotation.y = Math.sin(t * 0.8) * 0.22;
      if (openingRef.current) {
        chestGroup.position.y = Math.abs(Math.sin(t * 14)) * 0.12;
      } else {
        chestGroup.position.y = Math.sin(t * 2) * 0.03;
      }

      treasureGroup.visible = currentLidRot < -0.12;
      diamondCenter.rotation.y = t * 2.4;
      diamondCenter.position.y = 0.42 + Math.sin(t * 3.2) * 0.07;

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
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
  }, [rarity]);

  if (!webglOk) {
    return (
      <div className={`flex items-center justify-center text-6xl ${className}`}>
        {isOpen ? '🪙💎✨' : '🧰'}
      </div>
    );
  }

  return <div ref={containerRef} className={className} aria-label={`${rarity} 3D Treasure Chest`} />;
};
