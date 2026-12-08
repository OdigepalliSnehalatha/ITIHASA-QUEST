import * as THREE from 'three';
import { Avatar3DDefinition } from '../../data/avatars3dCatalog';

export interface AvatarJoints {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  headGroup: THREE.Group;
  leftArmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  cloakMesh?: THREE.Object3D;
  haloMesh?: THREE.Object3D;
  orbMesh?: THREE.Object3D;
  auraRing?: THREE.Mesh;
}

export type AvatarAnimState = 'idle' | 'walk' | 'run' | 'victory' | 'unlock' | 'select';

export function buildAvatar3DCharacter(def: Avatar3DDefinition, segments = 20): AvatarJoints {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const scaleMap: Record<Avatar3DDefinition['bodyBuild'], [number, number, number]> = {
    slender: [0.92, 1.02, 0.92],
    athletic: [1.0, 1.0, 1.0],
    broad: [1.14, 1.04, 1.12],
    regal: [1.04, 1.05, 1.02],
    elder: [0.98, 0.98, 0.98],
    heroic: [1.1, 1.08, 1.08]
  };
  const [bw, bh, bd] = scaleMap[def.bodyBuild] || [1, 1, 1];

  const skinMat = new THREE.MeshStandardMaterial({
    color: def.skinColor,
    roughness: 0.58,
    metalness: 0.04
  });
  const primaryMat = new THREE.MeshStandardMaterial({
    color: def.primaryColor,
    roughness: def.roughness,
    metalness: def.metalness,
    emissive: def.emissiveColor ? new THREE.Color(def.emissiveColor) : new THREE.Color(0x000000),
    emissiveIntensity: def.emissiveColor ? 0.16 : 0
  });
  const secondaryMat = new THREE.MeshStandardMaterial({
    color: def.secondaryColor,
    roughness: Math.min(0.9, def.roughness + 0.15),
    metalness: Math.max(0.1, def.metalness * 0.6)
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: def.trimColor,
    roughness: 0.25,
    metalness: 0.8,
    emissive: def.emissiveColor ? new THREE.Color(def.emissiveColor) : new THREE.Color(def.trimColor),
    emissiveIntensity: def.emissiveColor ? 0.35 : 0.08
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: def.hairColor,
    roughness: 0.65,
    metalness: 0.08
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: def.bootColor,
    roughness: 0.5,
    metalness: 0.25
  });
  const cloakMat = new THREE.MeshStandardMaterial({
    color: def.cloakColor ?? def.secondaryColor,
    roughness: 0.72,
    metalness: 0.12,
    side: THREE.DoubleSide
  });

  // Pedestal Glowing Disc
  const baseGeo = new THREE.CylinderGeometry(0.68, 0.78, 0.1, segments);
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x1c1917,
    metalness: 0.65,
    roughness: 0.35
  });
  const pedestal = new THREE.Mesh(baseGeo, baseMat);
  pedestal.position.y = -1.45;
  pedestal.receiveShadow = true;
  root.add(pedestal);

  const auraGeo = new THREE.RingGeometry(0.56, 0.68, 32);
  const auraMat = new THREE.MeshBasicMaterial({
    color: def.emissiveColor || def.trimColor,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.55
  });
  const auraRing = new THREE.Mesh(auraGeo, auraMat);
  auraRing.rotation.x = -Math.PI / 2;
  auraRing.position.y = -1.39;
  root.add(auraRing);

  // ================= LEGS & BOOTS =================
  const buildLeg = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.2 * bw, -0.35, 0);

    const thigh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13 * bw, 0.105 * bw, 0.55 * bh, 14),
      secondaryMat
    );
    thigh.position.y = -0.26 * bh;
    thigh.castShadow = true;
    pivot.add(thigh);

    // Knee / Greave trim
    const knee = new THREE.Mesh(new THREE.TorusGeometry(0.11 * bw, 0.022, 8, 16), trimMat);
    knee.rotation.x = Math.PI / 2;
    knee.position.y = -0.52 * bh;
    pivot.add(knee);

    // Boot shaft + toe cap
    const bootShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.108 * bw, 0.095 * bw, 0.42 * bh, 14),
      bootMat
    );
    bootShaft.position.y = -0.74 * bh;
    bootShaft.castShadow = true;
    pivot.add(bootShaft);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.18 * bw, 0.12, 0.31), bootMat);
    foot.position.set(0, -0.96 * bh, 0.06);
    foot.castShadow = true;
    pivot.add(foot);

    return pivot;
  };

  const leftLegPivot = buildLeg(-1);
  const rightLegPivot = buildLeg(1);
  bodyGroup.add(leftLegPivot, rightLegPivot);

  // ================= TORSO, OUTFIT, BELT & CAPE =================
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36 * bw, 0.28 * bw, 0.78 * bh, segments),
    primaryMat
  );
  torso.position.y = 0.08;
  torso.scale.set(1, 1, 0.78 * bd);
  torso.castShadow = true;
  bodyGroup.add(torso);

  // Tunic Lower Skirt / Waist Flap
  const tunicSkirt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.29 * bw, 0.38 * bw, 0.36, segments, 1, false),
    primaryMat
  );
  tunicSkirt.position.y = -0.35;
  tunicSkirt.scale.set(1, 1, 0.8 * bd);
  bodyGroup.add(tunicSkirt);

  // Angavastram Sash / Armor Chest Trim
  const chestBand = new THREE.Mesh(
    new THREE.BoxGeometry(0.14 * bw, 0.82 * bh, 0.46 * bd),
    trimMat
  );
  chestBand.position.set(0, 0.1, 0.02);
  chestBand.rotation.z = 0.35;
  bodyGroup.add(chestBand);

  // Utility Belt + Gemstone Clasp
  const belt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.305 * bw, 0.305 * bw, 0.1, segments),
    bootMat
  );
  belt.position.y = -0.22;
  belt.scale.set(1, 1, 0.82 * bd);
  bodyGroup.add(belt);

  const buckle = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), trimMat);
  buckle.position.set(0, -0.22, 0.26 * bd);
  bodyGroup.add(buckle);

  if (def.accessoryType === 'satchel_compass') {
    const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.1), secondaryMat);
    pouch.position.set(0.32 * bw, -0.26, 0.1);
    bodyGroup.add(pouch);
  }

  // Shoulder Pauldrons if armored
  if (def.hasShoulderArmor) {
    const makePauldron = (sx: number) => {
      const p = new THREE.Mesh(
        new THREE.SphereGeometry(0.17 * bw, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.65),
        trimMat
      );
      p.position.set(sx * 0.43 * bw, 0.44, 0);
      p.rotation.z = -sx * 0.35;
      p.castShadow = true;
      return p;
    };
    bodyGroup.add(makePauldron(-1), makePauldron(1));
  }

  // Flowing Back Cloak / Cape
  let cloakMesh: THREE.Object3D | undefined;
  if (def.cloakColor || def.accessoryType === 'cosmic_wings') {
    const capeGeo = new THREE.BoxGeometry(0.68 * bw, 1.08 * bh, 0.05);
    const cape = new THREE.Mesh(capeGeo, cloakMat);
    cape.position.set(0, -0.05, -0.27 * bd);
    cape.rotation.x = 0.14;
    cape.castShadow = true;
    bodyGroup.add(cape);
    cloakMesh = cape;
  }

  // Rear Quiver / Relic Wings for Side/Back view richness
  if (def.accessoryType === 'quiver_bow') {
    const quiver = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.52, 10), secondaryMat);
    quiver.position.set(-0.18, 0.18, -0.27);
    quiver.rotation.z = 0.35;
    bodyGroup.add(quiver);
    for (let f = 0; f < 3; f++) {
      const fletch = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 6), trimMat);
      fletch.position.set(-0.27 + f * 0.025, 0.45, -0.27);
      bodyGroup.add(fletch);
    }
  }
  if (def.accessoryType === 'cosmic_wings') {
    const makeWing = (s: -1 | 1) => {
      const wing = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.95, 4), trimMat);
      wing.position.set(s * 0.46, 0.25, -0.32);
      wing.rotation.z = -s * 0.75;
      wing.rotation.y = s * 0.25;
      return wing;
    };
    bodyGroup.add(makeWing(-1), makeWing(1));
  }

  // Neck Collar
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.18, 12), skinMat);
  neck.position.y = 0.52;
  bodyGroup.add(neck);

  // ================= HEAD GROUP: EYES, BROWS, NOSE, MOUTH, HAIRSTYLES =================
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.78, 0);
  bodyGroup.add(headGroup);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.32, segments, segments), skinMat);
  cranium.scale.set(0.96, 1.05, 0.95);
  cranium.castShadow = true;
  headGroup.add(cranium);

  // Ears
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), skinMat);
    ear.scale.set(0.5, 1.0, 0.7);
    ear.position.set(side * 0.3, -0.02, 0);
    headGroup.add(ear);
    if (def.rarity === 'epic' || def.rarity === 'legendary' || def.hairStyle === 'braided_diadem') {
      const earring = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.008, 6, 12), trimMat);
      earring.position.set(side * 0.31, -0.09, 0.01);
      headGroup.add(earring);
    }
  });

  // Sculpted 3D Nose
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.1, 8), skinMat);
  nose.rotation.x = Math.PI * 0.42;
  nose.position.set(0, -0.02, 0.31);
  headGroup.add(nose);

  // Detailed Eyes (Sclera shaped by eyeShape + Iris + Pupil + Specular Highlight)
  const scleraMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 });
  const irisMat = new THREE.MeshStandardMaterial({
    color: def.irisColor,
    roughness: 0.2,
    emissive: def.emissiveColor ? new THREE.Color(def.irisColor) : new THREE.Color(0x000000),
    emissiveIntensity: def.emissiveColor ? 0.35 : 0
  });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x09090b });
  const shineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  const eyeYScale = def.eyeShape === 'round' ? 1.15 : def.eyeShape === 'sharp' ? 0.78 : 0.95;
  const eyeXScale = def.eyeShape === 'almond' ? 1.15 : def.eyeShape === 'noble' ? 1.05 : 1.0;

  [-1, 1].forEach((side) => {
    const eyeSocket = new THREE.Group();
    eyeSocket.position.set(side * 0.115, 0.045, 0.265);
    eyeSocket.rotation.y = side * 0.18;

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 12), scleraMat);
    sclera.scale.set(eyeXScale, eyeYScale, 0.55);
    eyeSocket.add(sclera);

    const iris = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.031, 0.015, 14), irisMat);
    iris.rotation.x = Math.PI / 2;
    iris.position.z = 0.022;
    eyeSocket.add(iris);

    const pupil = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.018, 12), pupilMat);
    pupil.rotation.x = Math.PI / 2;
    pupil.position.z = 0.026;
    eyeSocket.add(pupil);

    const highlight = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 8), shineMat);
    highlight.position.set(0.012, 0.012, 0.034);
    eyeSocket.add(highlight);

    headGroup.add(eyeSocket);

    // Distinct Eyebrows
    const browGeo = new THREE.BoxGeometry(0.11, 0.022, 0.03);
    const brow = new THREE.Mesh(browGeo, hairMat);
    brow.position.set(side * 0.115, 0.115, 0.275);
    if (def.browArch === 'determined') brow.rotation.z = -side * 0.2;
    else if (def.browArch === 'regal') brow.rotation.z = side * 0.1;
    else if (def.browArch === 'wise') brow.rotation.z = side * 0.14;
    else brow.rotation.z = side * 0.05;
    headGroup.add(brow);
  });

  // Forehead Tilak / Ornament Mark
  if (def.hasTilakOrMark) {
    const tilak = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.075, 0.02), trimMat);
    tilak.position.set(0, 0.13, 0.3);
    headGroup.add(tilak);
  }

  // Expressive Mouth / Smile
  const mouthMat = new THREE.MeshStandardMaterial({ color: 0x883a35, roughness: 0.6 });
  const mouthWidth = def.smileType === 'grin' ? 0.085 : def.smileType === 'serene' ? 0.058 : 0.07;
  const mouth = new THREE.Mesh(
    new THREE.TorusGeometry(mouthWidth, 0.014, 8, 14, Math.PI * 0.78),
    mouthMat
  );
  mouth.rotation.z = Math.PI * 1.11;
  mouth.position.set(0, -0.1, 0.285);
  headGroup.add(mouth);

  // Optional Scholar / Warrior Beard
  if (def.hasBeard) {
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.28, 12), hairMat);
    beard.rotation.x = Math.PI;
    beard.position.set(0, -0.25, 0.18);
    headGroup.add(beard);
  }

  // ================= 15 UNIQUE HAIRSTYLES & HEADGEAR =================
  // Hair cap
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.335, segments, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  hairCap.rotation.x = -0.18;
  headGroup.add(hairCap);

  let haloMesh: THREE.Object3D | undefined;
  switch (def.hairStyle) {
    case 'royal_topknot': {
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), hairMat);
      knot.position.set(0, 0.36, -0.05);
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 8, 16), trimMat);
      band.rotation.x = Math.PI / 2;
      band.position.set(0, 0.31, -0.05);
      headGroup.add(knot, band);
      break;
    }
    case 'braided_diadem': {
      const circlet = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.025, 8, 20), trimMat);
      circlet.rotation.x = Math.PI / 2 + 0.1;
      circlet.position.set(0, 0.16, 0);
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.055), trimMat);
      gem.position.set(0, 0.19, 0.31);
      const braid = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.04, 0.55, 10), hairMat);
      braid.position.set(0, -0.18, -0.3);
      braid.rotation.x = 0.18;
      headGroup.add(circlet, gem, braid);
      break;
    }
    case 'prince_locks': {
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 0.16, 8), trimMat);
      crown.position.set(0, 0.32, 0);
      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.18, 6), trimMat);
      crest.position.set(0, 0.45, 0.1);
      headGroup.add(crown, crest);
      break;
    }
    case 'sage_bun_beard': {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), hairMat);
      bun.position.set(0, 0.37, -0.06);
      headGroup.add(bun);
      break;
    }
    case 'hooded_ranger': {
      const hood = new THREE.Mesh(
        new THREE.ConeGeometry(0.42, 0.55, 14, 1, true),
        cloakMat
      );
      hood.position.set(0, 0.16, -0.05);
      hood.rotation.x = -0.35;
      headGroup.add(hood);
      break;
    }
    case 'banded_explorer': {
      const bandana = new THREE.Mesh(new THREE.TorusGeometry(0.325, 0.045, 8, 20), primaryMat);
      bandana.rotation.x = Math.PI / 2;
      bandana.position.set(0, 0.14, 0);
      const knotTail = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.22, 6), primaryMat);
      knotTail.position.set(0.26, 0.08, -0.24);
      knotTail.rotation.z = -0.8;
      headGroup.add(bandana, knotTail);
      break;
    }
    case 'plumed_helm': {
      const helm = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.18, 14), primaryMat);
      helm.position.set(0, 0.26, 0);
      const plume = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.36, 8), trimMat);
      plume.position.set(0, 0.42, -0.08);
      plume.rotation.x = -0.4;
      headGroup.add(helm, plume);
      break;
    }
    case 'temple_knot': {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), hairMat);
      bun.position.set(0, 0.26, -0.22);
      const lotusHalo = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.02, 8, 16), trimMat);
      lotusHalo.position.set(0, 0.26, -0.25);
      headGroup.add(bun, lotusHalo);
      break;
    }
    case 'desert_wrap': {
      const turban = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.1, 10, 20), secondaryMat);
      turban.rotation.x = Math.PI / 2 + 0.15;
      turban.position.set(0, 0.22, 0);
      const scarf = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.18), primaryMat);
      scarf.position.set(0, -0.24, 0.16);
      headGroup.add(turban, scarf);
      break;
    }
    case 'ocean_crest': {
      const finCrest = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.38, 6), trimMat);
      finCrest.position.set(0, 0.42, 0);
      const circ = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.03, 8, 18), primaryMat);
      circ.rotation.x = Math.PI / 2;
      circ.position.set(0, 0.17, 0);
      headGroup.add(finCrest, circ);
      break;
    }
    case 'fur_hood': {
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.09, 10, 18), secondaryMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(0, -0.22, 0);
      const hood = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.6), cloakMat);
      hood.rotation.x = -0.35;
      headGroup.add(collar, hood);
      break;
    }
    case 'scholar_turban': {
      const pagri = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.11, 10, 20), primaryMat);
      pagri.rotation.x = Math.PI / 2;
      pagri.position.set(0, 0.24, 0);
      const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.065), trimMat);
      jewel.position.set(0, 0.28, 0.34);
      headGroup.add(pagri, jewel);
      break;
    }
    case 'sun_crown': {
      const sunRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.035, 10, 20), trimMat);
      sunRing.rotation.x = Math.PI / 2;
      sunRing.position.set(0, 0.26, 0);
      for (let i = 0; i < 6; i++) {
        const ray = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.2, 5), trimMat);
        const angle = (i / 6) * Math.PI * 2;
        ray.position.set(Math.sin(angle) * 0.27, 0.38, Math.cos(angle) * 0.27);
        headGroup.add(ray);
      }
      headGroup.add(sunRing);
      break;
    }
    case 'crystal_diadem': {
      for (let i = -2; i <= 2; i++) {
        const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.065 - Math.abs(i) * 0.01), trimMat);
        shard.scale.set(0.7, 1.8, 0.7);
        shard.position.set(i * 0.09, 0.32 - Math.abs(i) * 0.02, 0.24);
        headGroup.add(shard);
      }
      break;
    }
    case 'mythic_halo': {
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.18, 12), trimMat);
      crown.position.set(0, 0.33, 0);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.028, 10, 28), trimMat);
      ring.position.set(0, 0.24, -0.25);
      headGroup.add(crown, ring);
      haloMesh = ring;
      break;
    }
  }

  // ================= ARMS & ACCESSORY PROPS =================
  let orbMesh: THREE.Object3D | undefined;
  const buildArm = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.44 * bw, 0.38, 0);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.42, 12), primaryMat);
    upper.position.y = -0.18;
    upper.castShadow = true;
    pivot.add(upper);

    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.092, 0.08, 12), trimMat);
    cuff.position.y = -0.38;
    pivot.add(cuff);

    const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.32, 12), skinMat);
    fore.position.y = -0.52;
    fore.castShadow = true;
    pivot.add(fore);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), skinMat);
    hand.position.y = -0.68;
    pivot.add(hand);

    // Attach Prop to Right Hand (or Shield to Left Hand)
    if (side === -1 && def.accessoryType === 'shield_sword') {
      const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 18), trimMat);
      shield.rotation.z = Math.PI / 2;
      shield.position.set(-0.08, -0.55, 0.1);
      pivot.add(shield);
    }

    if (side === 1) {
      if (
        def.accessoryType === 'scepter' ||
        def.accessoryType === 'nature_staff' ||
        def.accessoryType === 'trident_shell' ||
        def.accessoryType === 'sun_halberd'
      ) {
        const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.55, 10), trimMat);
        staff.position.set(0.04, -0.35, 0.14);
        staff.rotation.x = 0.25;
        pivot.add(staff);
        const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), trimMat);
        finial.position.set(0.04, 0.44, 0.34);
        pivot.add(finial);
      } else if (
        def.accessoryType === 'shield_sword' ||
        def.accessoryType === 'dagger_cape' ||
        def.accessoryType === 'scimitar_sash' ||
        def.accessoryType === 'axe_fur'
      ) {
        const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.04), trimMat);
        hilt.position.set(0, -0.68, 0.12);
        const blade = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.72, 4), trimMat);
        blade.position.set(0, -0.52, 0.46);
        blade.rotation.x = Math.PI / 2 - 0.2;
        pivot.add(hilt, blade);
      } else if (def.accessoryType === 'scroll_mala' || def.accessoryType === 'astrolabe_book') {
        const book = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.06), trimMat);
        book.position.set(-0.05, -0.66, 0.14);
        book.rotation.x = -0.6;
        pivot.add(book);
      } else if (def.accessoryType === 'quiver_bow') {
        const bow = new THREE.Mesh(
          new THREE.TorusGeometry(0.45, 0.025, 8, 20, Math.PI),
          trimMat
        );
        bow.rotation.z = -Math.PI / 2;
        bow.position.set(0.02, -0.66, 0.18);
        pivot.add(bow);
      } else if (def.accessoryType === 'diamond_orb' || def.accessoryType === 'brass_lamp') {
        const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 1), trimMat);
        orb.position.set(0.06, -0.6, 0.24);
        pivot.add(orb);
        orbMesh = orb;
      }
    }

    return pivot;
  };

  const leftArmPivot = buildArm(-1);
  const rightArmPivot = buildArm(1);
  bodyGroup.add(leftArmPivot, rightArmPivot);

  return {
    root,
    bodyGroup,
    headGroup,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    cloakMesh,
    haloMesh,
    orbMesh,
    auraRing
  };
}

export function animateAvatarJoints(joints: AvatarJoints, anim: AvatarAnimState, t: number): void {
  joints.headGroup.rotation.set(0, 0, 0);
  joints.bodyGroup.position.set(0, 0, 0);
  joints.bodyGroup.rotation.set(0, 0, 0);
  joints.leftArmPivot.rotation.set(0, 0, 0);
  joints.rightArmPivot.rotation.set(0, 0, 0);
  joints.leftLegPivot.rotation.set(0, 0, 0);
  joints.rightLegPivot.rotation.set(0, 0, 0);

  if (joints.haloMesh) {
    joints.haloMesh.rotation.z = t * 0.9;
  }
  if (joints.orbMesh) {
    joints.orbMesh.rotation.y = t * 2.2;
    joints.orbMesh.position.y = -0.58 + Math.sin(t * 3.5) * 0.04;
  }

  switch (anim) {
    case 'idle': {
      joints.bodyGroup.position.y = Math.sin(t * 2.2) * 0.035;
      joints.headGroup.rotation.y = Math.sin(t * 1.1) * 0.08;
      joints.leftArmPivot.rotation.z = -0.1 + Math.sin(t * 2.2) * 0.03;
      joints.rightArmPivot.rotation.z = 0.1 - Math.sin(t * 2.2) * 0.03;
      break;
    }
    case 'walk': {
      const w = Math.sin(t * 5.0);
      joints.bodyGroup.position.y = Math.abs(w) * 0.05;
      joints.leftLegPivot.rotation.x = w * 0.55;
      joints.rightLegPivot.rotation.x = -w * 0.55;
      joints.leftArmPivot.rotation.x = -w * 0.45;
      joints.rightArmPivot.rotation.x = w * 0.45;
      joints.headGroup.rotation.y = Math.sin(t * 2.5) * 0.05;
      break;
    }
    case 'run': {
      const r = Math.sin(t * 9.5);
      joints.bodyGroup.position.y = Math.abs(r) * 0.11;
      joints.bodyGroup.rotation.x = 0.16;
      joints.leftLegPivot.rotation.x = r * 0.9;
      joints.rightLegPivot.rotation.x = -r * 0.9;
      joints.leftArmPivot.rotation.x = -r * 0.85;
      joints.rightArmPivot.rotation.x = r * 0.85;
      if (joints.cloakMesh) {
        joints.cloakMesh.rotation.x = 0.48 + Math.sin(t * 10) * 0.08;
      }
      break;
    }
    case 'victory': {
      const bounce = Math.abs(Math.sin(t * 6.0)) * 0.16;
      joints.bodyGroup.position.y = bounce;
      joints.leftArmPivot.rotation.z = -2.4 + Math.sin(t * 8) * 0.15;
      joints.rightArmPivot.rotation.z = 2.4 - Math.sin(t * 8) * 0.15;
      joints.headGroup.rotation.x = -0.1;
      break;
    }
    case 'unlock': {
      joints.bodyGroup.rotation.y = t * 3.8;
      joints.bodyGroup.position.y = Math.abs(Math.sin(t * 5)) * 0.18;
      joints.leftArmPivot.rotation.z = -1.7;
      joints.rightArmPivot.rotation.z = 1.7;
      break;
    }
    case 'select': {
      joints.bodyGroup.position.y = Math.abs(Math.sin(t * 6)) * 0.12;
      joints.rightArmPivot.rotation.z = 1.65;
      joints.headGroup.rotation.y = Math.sin(t * 4) * 0.2;
      break;
    }
  }
}
