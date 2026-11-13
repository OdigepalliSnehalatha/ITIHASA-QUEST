import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface WorldViewer3DProps {
  worldKey: 'ancient_india' | 'medieval_india' | 'freedom_struggle' | 'ramayana' | 'mahabharata' | 'sacred_books' | 'culture' | 'science' | 'world_history';
  height?: string;
  className?: string;
}

export const WorldViewer3D: React.FC<WorldViewer3DProps> = ({
  worldKey,
  height = '320px',
  className = ''
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webGLAvailable, setWebGLAvailable] = useState<boolean>(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebGLAvailable(false);
        return;
      }
    } catch {
      setWebGLAvailable(false);
      return;
    }

    const width = container.clientWidth || 600;
    const heightPx = container.clientHeight || 320;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0d17, 0.04);

    const camera = new THREE.PerspectiveCamera(45, width / heightPx, 0.1, 100);
    camera.position.set(0, 3, 9);
    camera.lookAt(0, 1.2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, heightPx);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 2. Lights
    const ambientLight = new THREE.AmbientLight(0xfff7ed, 0.7);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfef08a, 1.5);
    dirLight.position.set(5, 10, 7);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0xf59e0b, 2, 15);
    pointLight.position.set(0, 3, 2);
    scene.add(pointLight);

    // Group to hold world geometry
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Ground Plane with Grid
    const groundGeo = new THREE.PlaneGeometry(24, 24);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x1e1b4b,
      roughness: 0.8,
      metalness: 0.2
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Grid helper for architectural feel
    const gridHelper = new THREE.GridHelper(24, 24, 0xf59e0b, 0x312e81);
    gridHelper.position.y = 0.01;
    scene.add(gridHelper);

    // 3. Build Unique 3D Architecture per World
    if (worldKey === 'ancient_india') {
      // Nalanda University Stupa & Ashoka Pillar
      // Stupa Dome
      const domeGeo = new THREE.SphereGeometry(1.6, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2);
      const domeMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.7 });
      const dome = new THREE.Mesh(domeGeo, domeMat);
      dome.position.set(0, 0, 0);
      worldGroup.add(dome);

      // Harmika square on top
      const harmikaGeo = new THREE.BoxGeometry(0.6, 0.4, 0.6);
      const harmikaMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b });
      const harmika = new THREE.Mesh(harmikaGeo, harmikaMat);
      harmika.position.set(0, 1.8, 0);
      worldGroup.add(harmika);

      // Ashoka Pillar on side
      const pillarGeo = new THREE.CylinderGeometry(0.2, 0.25, 4, 16);
      const pillarMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.4 });
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(-3.5, 2, 0);
      worldGroup.add(pillar);

      // Ashoka Chakra on top of pillar
      const chakraGeo = new THREE.TorusGeometry(0.35, 0.05, 12, 24);
      const chakraMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.3 });
      const chakra = new THREE.Mesh(chakraGeo, chakraMat);
      chakra.position.set(-3.5, 4.3, 0);
      worldGroup.add(chakra);

    } else if (worldKey === 'medieval_india') {
      // Grand Fort Bastions & Royal Jharokha Towers
      const towerGeo = new THREE.CylinderGeometry(0.9, 1.1, 4.5, 8);
      const towerMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.6 });

      const tower1 = new THREE.Mesh(towerGeo, towerMat);
      tower1.position.set(-2.5, 2.25, 0);
      worldGroup.add(tower1);

      const tower2 = new THREE.Mesh(towerGeo, towerMat);
      tower2.position.set(2.5, 2.25, 0);
      worldGroup.add(tower2);

      // Connecting Gate Arch
      const wallGeo = new THREE.BoxGeometry(4, 3, 0.8);
      const wall = new THREE.Mesh(wallGeo, towerMat);
      wall.position.set(0, 1.5, 0);
      worldGroup.add(wall);

      // Royal Gold Domes on towers
      const royalDomeGeo = new THREE.SphereGeometry(1, 16, 12);
      const royalDomeMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.8, roughness: 0.3 });
      const rDome1 = new THREE.Mesh(royalDomeGeo, royalDomeMat);
      rDome1.position.set(-2.5, 4.8, 0);
      worldGroup.add(rDome1);

      const rDome2 = new THREE.Mesh(royalDomeGeo, royalDomeMat);
      rDome2.position.set(2.5, 4.8, 0);
      worldGroup.add(rDome2);

    } else if (worldKey === 'freedom_struggle') {
      // Monument Obelisk & National Charkha Wheel
      const obeliskGeo = new THREE.ConeGeometry(0.7, 5, 4);
      const obeliskMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.3 });
      const obelisk = new THREE.Mesh(obeliskGeo, obeliskMat);
      obelisk.position.set(0, 2.5, 0);
      worldGroup.add(obelisk);

      // Charkha / Wheel of Independence
      const wheelGeo = new THREE.TorusGeometry(1.6, 0.08, 16, 32);
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.4 });
      const wheel = new THREE.Mesh(wheelGeo, wheelMat);
      wheel.position.set(0, 2.5, -0.5);
      worldGroup.add(wheel);

    } else if (worldKey === 'ramayana') {
      // Golden Ayodhya Spires & Floating Setu Stones
      const spireMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.6, roughness: 0.3 });
      [-2, 0, 2].forEach((x, idx) => {
        const height = idx === 1 ? 5 : 3.8;
        const spireGeo = new THREE.ConeGeometry(0.8, height, 8);
        const spire = new THREE.Mesh(spireGeo, spireMat);
        spire.position.set(x, height / 2, 0);
        worldGroup.add(spire);
      });

      // Floating Setu Stones
      for (let i = -4; i <= 4; i += 1.5) {
        const stoneGeo = new THREE.DodecahedronGeometry(0.4);
        const stoneMat = new THREE.MeshStandardMaterial({ color: 0x78716c });
        const stone = new THREE.Mesh(stoneGeo, stoneMat);
        stone.position.set(i, 0.2, 2.5);
        worldGroup.add(stone);
      }

    } else if (worldKey === 'mahabharata') {
      // Kurukshetra Chariot Wheel & Hastinapura Royal Colonnade
      const charWheelGeo = new THREE.TorusGeometry(1.8, 0.15, 12, 18);
      const charWheelMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 });
      const charWheel = new THREE.Mesh(charWheelGeo, charWheelMat);
      charWheel.position.set(0, 2, 0);
      worldGroup.add(charWheel);

      // Spokes
      for (let a = 0; a < Math.PI; a += Math.PI / 6) {
        const spokeGeo = new THREE.CylinderGeometry(0.04, 0.04, 3.6);
        const spoke = new THREE.Mesh(spokeGeo, charWheelMat);
        spoke.rotation.z = a;
        spoke.position.set(0, 2, 0);
        worldGroup.add(spoke);
      }

      // Pillars
      [-3, 3].forEach(px => {
        const pilGeo = new THREE.CylinderGeometry(0.3, 0.35, 4, 12);
        const pilMat = new THREE.MeshStandardMaterial({ color: 0x475569 });
        const pil = new THREE.Mesh(pilGeo, pilMat);
        pil.position.set(px, 2, -1);
        worldGroup.add(pil);
      });

    } else if (worldKey === 'sacred_books') {
      // Glowing Ancient Manuscripts & Shelves
      const libWallGeo = new THREE.BoxGeometry(6, 4, 0.6);
      const libWallMat = new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.8 });
      const libWall = new THREE.Mesh(libWallGeo, libWallMat);
      libWall.position.set(0, 2, -1.5);
      worldGroup.add(libWall);

      // Floating Glowing Sacred Books / Manuscripts
      const bookColors = [0xfef08a, 0xfacc15, 0x34d399, 0x60a5fa];
      [-2, -0.7, 0.7, 2].forEach((bx, idx) => {
        const bookGeo = new THREE.BoxGeometry(0.8, 1.2, 0.2);
        const bookMat = new THREE.MeshStandardMaterial({
          color: bookColors[idx],
          emissive: bookColors[idx],
          emissiveIntensity: 0.4
        });
        const book = new THREE.Mesh(bookGeo, bookMat);
        book.position.set(bx, 2.2, 0.5);
        book.rotation.y = 0.3 * (idx - 1.5);
        worldGroup.add(book);
      });

    } else if (worldKey === 'culture') {
      // Towering Dravidian Temple Gopuram Silhouette
      for (let tier = 0; tier < 5; tier++) {
        const tierWidth = 3.6 - tier * 0.55;
        const tierGeo = new THREE.BoxGeometry(tierWidth, 0.8, tierWidth * 0.7);
        const tierMat = new THREE.MeshStandardMaterial({
          color: tier % 2 === 0 ? 0xdb2777 : 0xbe185d,
          roughness: 0.6
        });
        const tierMesh = new THREE.Mesh(tierGeo, tierMat);
        tierMesh.position.set(0, 0.4 + tier * 0.85, 0);
        worldGroup.add(tierMesh);
      }
      // Kalashas on top
      const kalashaGeo = new THREE.SphereGeometry(0.2, 8, 8);
      const kalashaMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.9, roughness: 0.1 });
      [-0.4, 0, 0.4].forEach(kx => {
        const k = new THREE.Mesh(kalashaGeo, kalashaMat);
        k.position.set(kx, 4.6, 0);
        worldGroup.add(k);
      });

    } else if (worldKey === 'science') {
      // Jantar Mantar Samrat Yantra & Planetary Ring Orbits
      const rampGeo = new THREE.CylinderGeometry(0, 2.5, 4, 3);
      const rampMat = new THREE.MeshStandardMaterial({ color: 0x0891b2, roughness: 0.4 });
      const ramp = new THREE.Mesh(rampGeo, rampMat);
      ramp.position.set(0, 2, 0);
      worldGroup.add(ramp);

      // Armillary / Planetary Rings
      const ring1Geo = new THREE.TorusGeometry(2.2, 0.05, 12, 32);
      const ringMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.5 });
      const ring1 = new THREE.Mesh(ring1Geo, ringMat);
      ring1.position.set(0, 2.5, 0);
      ring1.rotation.x = Math.PI / 4;
      worldGroup.add(ring1);

      const ring2 = new THREE.Mesh(ring1Geo, ringMat);
      ring2.position.set(0, 2.5, 0);
      ring2.rotation.y = Math.PI / 3;
      worldGroup.add(ring2);

    } else {
      // World History: Ancient Pyramid & Global Pillars
      const pyrGeo = new THREE.ConeGeometry(2.5, 3.5, 4);
      const pyrMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.7 });
      const pyr = new THREE.Mesh(pyrGeo, pyrMat);
      pyr.position.set(0, 1.75, 0);
      pyr.rotation.y = Math.PI / 4;
      worldGroup.add(pyr);

      [-3, 3].forEach(cx => {
        const colGeo = new THREE.CylinderGeometry(0.3, 0.3, 3.2, 16);
        const colMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9 });
        const col = new THREE.Mesh(colGeo, colMat);
        col.position.set(cx, 1.6, 1.5);
        worldGroup.add(col);
      });
    }

    // 4. Subtle Floating Particles
    const particleCount = 40;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 12;
      positions[i + 1] = Math.random() * 5 + 0.5;
      positions[i + 2] = (Math.random() - 0.5) * 10;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xfde68a,
      size: 0.08,
      transparent: true,
      opacity: 0.7
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 5. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Gentle scenic rotation
      worldGroup.rotation.y = Math.sin(elapsed * 0.3) * 0.25;

      // Pulse point light
      pointLight.intensity = 1.6 + Math.sin(elapsed * 2) * 0.4;

      // Float particles
      const pos = particleGeo.attributes.position.array as Float32Array;
      for (let i = 1; i < pos.length; i += 3) {
        pos[i] += Math.sin(elapsed + i) * 0.003;
      }
      particleGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [worldKey]);

  return (
    <div
      ref={mountRef}
      className={`relative w-full rounded-2xl overflow-hidden border border-amber-500/30 bg-gradient-to-b from-slate-950 via-indigo-950/40 to-slate-950 shadow-2xl flex items-center justify-center ${className}`}
      style={{ height }}
    >
      {/* 3D Canvas will mount here */}
      {!webGLAvailable && (
        <div className="text-center p-6 bg-slate-900/90 rounded-xl border border-amber-500/40">
          <div className="text-4xl mb-2">🏛️</div>
          <h4 className="font-serif text-lg font-bold text-amber-300">Ancient World Heritage</h4>
          <p className="text-xs text-amber-100/70 max-w-sm mt-1">
            Immersive 3D environment rendered in high performance 2D fallback mode.
          </p>
        </div>
      )}

      {/* Floating World Watermark */}
      <div className="absolute bottom-3 right-4 pointer-events-none select-none flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-amber-500/30 text-[11px] text-amber-300 font-serif">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>3D World Engine Active</span>
      </div>
    </div>
  );
};
