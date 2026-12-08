// Singleton Offscreen Three.js WebGL Snapshotter for the 15-Avatar Grid
// Avoids opening 15 separate WebGL contexts (browser context limit) by rendering crisp
// 3D portraits on demand using one shared offscreen WebGLRenderer and caching data URLs.

import * as THREE from 'three';
import { Avatar3DDefinition } from '../../data/avatars3dCatalog';
import { buildAvatar3DCharacter } from './buildAvatar3DMesh';

const THUMB_CACHE = new Map<string, string>();
let sharedRenderer: THREE.WebGLRenderer | null = null;

function getRenderer(): THREE.WebGLRenderer | null {
  if (typeof window === 'undefined') return null;
  if (sharedRenderer) return sharedRenderer;
  try {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setSize(220, 260);
    renderer.setPixelRatio(1);
    sharedRenderer = renderer;
    return renderer;
  } catch {
    return null;
  }
}

export function renderAvatarThumbnail(def: Avatar3DDefinition): string | null {
  const cached = THUMB_CACHE.get(def.id);
  if (cached) return cached;

  const renderer = getRenderer();
  if (!renderer) return null;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 220 / 260, 0.1, 40);
  camera.position.set(0.35, 0.25, 3.85);
  camera.lookAt(0, -0.05, 0);

  const amb = new THREE.AmbientLight(0xfffbeb, 0.9);
  const key = new THREE.DirectionalLight(0xfef08a, 1.5);
  key.position.set(2.5, 4, 3);
  const rim = new THREE.DirectionalLight(0x60a5fa, 0.65);
  rim.position.set(-3, 2, -2);
  scene.add(amb, key, rim);

  const joints = buildAvatar3DCharacter(def, 18);
  joints.root.rotation.y = -0.22;
  scene.add(joints.root);

  renderer.render(scene, camera);
  const url = renderer.domElement.toDataURL('image/png');
  THUMB_CACHE.set(def.id, url);

  // Dispose scene geometries/materials cleanly after snapshot
  scene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    if (mesh.material) {
      if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
      else mesh.material.dispose();
    }
  });

  return url;
}
