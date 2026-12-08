// ITIHASA QUEST — 15 Distinct Ready-Made Full-Body 3D Avatars Catalog

export type EyeShape = 'almond' | 'round' | 'noble' | 'sharp';
export type BrowArch = 'calm' | 'determined' | 'regal' | 'wise';
export type SmileType = 'warm' | 'confident' | 'serene' | 'grin';

export type HairStyle3D =
  | 'royal_topknot'
  | 'braided_diadem'
  | 'prince_locks'
  | 'sage_bun_beard'
  | 'hooded_ranger'
  | 'banded_explorer'
  | 'plumed_helm'
  | 'temple_knot'
  | 'desert_wrap'
  | 'ocean_crest'
  | 'fur_hood'
  | 'scholar_turban'
  | 'sun_crown'
  | 'crystal_diadem'
  | 'mythic_halo';

export type AccessoryType3D =
  | 'scepter'
  | 'shield_sword'
  | 'dagger_cape'
  | 'scroll_mala'
  | 'nature_staff'
  | 'satchel_compass'
  | 'quiver_bow'
  | 'brass_lamp'
  | 'scimitar_sash'
  | 'trident_shell'
  | 'axe_fur'
  | 'astrolabe_book'
  | 'sun_halberd'
  | 'diamond_orb'
  | 'cosmic_wings';

export interface Avatar3DDefinition {
  id: string;
  name: string;
  title: string;
  description: string;
  unlockRequirement: string;
  costCoins: number;
  costDiamonds: number;
  rarity: 'starter' | 'common' | 'rare' | 'epic' | 'legendary';
  icon: string;
  // Distinct Character Morphology & Features
  bodyBuild: 'athletic' | 'slender' | 'broad' | 'regal' | 'elder' | 'heroic';
  skinColor: number;
  irisColor: number;
  eyeShape: EyeShape;
  browArch: BrowArch;
  smileType: SmileType;
  hairStyle: HairStyle3D;
  hairColor: number;
  primaryColor: number;
  secondaryColor: number;
  trimColor: number;
  bootColor: number;
  cloakColor?: number;
  emissiveColor?: number;
  metalness: number;
  roughness: number;
  hasShoulderArmor: boolean;
  hasBeard?: boolean;
  hasTilakOrMark?: boolean;
  accessoryType: AccessoryType3D;
}

export const AVATARS_3D_CATALOG: Avatar3DDefinition[] = [
  {
    id: 'royal_explorer',
    name: 'Royal Explorer',
    title: 'Keeper of Maps',
    description: 'Steadfast traveler dressed in saffron-gold adventure silk with brass compass clasp and royal topknot.',
    unlockRequirement: 'Included Free for Every Explorer',
    costCoins: 0,
    costDiamonds: 0,
    rarity: 'starter',
    icon: '🧭',
    bodyBuild: 'athletic',
    skinColor: 0xd99b72,
    irisColor: 0x3b2314,
    eyeShape: 'almond',
    browArch: 'calm',
    smileType: 'warm',
    hairStyle: 'royal_topknot',
    hairColor: 0x1c1411,
    primaryColor: 0xd97706,
    secondaryColor: 0x1e293b,
    trimColor: 0xfbbf24,
    bootColor: 0x451a03,
    cloakColor: 0x9a3412,
    metalness: 0.25,
    roughness: 0.65,
    hasShoulderArmor: false,
    hasTilakOrMark: true,
    accessoryType: 'scepter'
  },
  {
    id: 'warrior_princess',
    name: 'Warrior Princess',
    title: 'Defender of Citadels',
    description: 'Poised martial strategist wearing bronze-crimson breastplate, braided diadem, and buckler shield.',
    unlockRequirement: '500 Coins in Avatar Shop',
    costCoins: 500,
    costDiamonds: 0,
    rarity: 'common',
    icon: '🛡️',
    bodyBuild: 'slender',
    skinColor: 0xc6865c,
    irisColor: 0x1f4e43,
    eyeShape: 'noble',
    browArch: 'determined',
    smileType: 'confident',
    hairStyle: 'braided_diadem',
    hairColor: 0x181210,
    primaryColor: 0x991b1b,
    secondaryColor: 0x78350f,
    trimColor: 0xfde047,
    bootColor: 0x3f1d0b,
    cloakColor: 0x7f1d1d,
    metalness: 0.55,
    roughness: 0.38,
    hasShoulderArmor: true,
    hasTilakOrMark: true,
    accessoryType: 'shield_sword'
  },
  {
    id: 'brave_prince',
    name: 'Brave Prince',
    title: 'Lion of the Vanguard',
    description: 'Dashing royal heir with indigo brocade tunic, gleaming shoulder pauldrons, flowing cape, and twin boots.',
    unlockRequirement: '700 Coins in Avatar Shop',
    costCoins: 700,
    costDiamonds: 0,
    rarity: 'common',
    icon: '⚔️',
    bodyBuild: 'athletic',
    skinColor: 0xe3ac84,
    irisColor: 0x1e3a8a,
    eyeShape: 'noble',
    browArch: 'regal',
    smileType: 'confident',
    hairStyle: 'prince_locks',
    hairColor: 0x291a12,
    primaryColor: 0x3730a3,
    secondaryColor: 0xf59e0b,
    trimColor: 0xfef08a,
    bootColor: 0x1e1b4b,
    cloakColor: 0xb45309,
    metalness: 0.45,
    roughness: 0.45,
    hasShoulderArmor: true,
    accessoryType: 'dagger_cape'
  },
  {
    id: 'ancient_scholar',
    name: 'Ancient Scholar',
    title: 'Custodian of Palm Leaves',
    description: 'Serene university sage of Nalanda carrying sacred birch-bark manuscripts, rudraksha beads, and ivory shawl.',
    unlockRequirement: '900 Coins in Avatar Shop',
    costCoins: 900,
    costDiamonds: 0,
    rarity: 'common',
    icon: '📜',
    bodyBuild: 'elder',
    skinColor: 0xd0926b,
    irisColor: 0x451a03,
    eyeShape: 'round',
    browArch: 'wise',
    smileType: 'serene',
    hairStyle: 'sage_bun_beard',
    hairColor: 0xe5e7eb,
    primaryColor: 0xfef3c7,
    secondaryColor: 0xc2410c,
    trimColor: 0xd97706,
    bootColor: 0x78350f,
    cloakColor: 0x9a3412,
    metalness: 0.1,
    roughness: 0.85,
    hasShoulderArmor: false,
    hasBeard: true,
    hasTilakOrMark: true,
    accessoryType: 'scroll_mala'
  },
  {
    id: 'forest_guardian',
    name: 'Forest Guardian',
    title: 'Warden of Dandakaranya',
    description: 'Swift woodland scout wrapped in emerald moss cape, woven leaf tunic, and carved living wooden staff.',
    unlockRequirement: '1,200 Coins in Avatar Shop',
    costCoins: 1200,
    costDiamonds: 0,
    rarity: 'rare',
    icon: '🌿',
    bodyBuild: 'slender',
    skinColor: 0xb87a52,
    irisColor: 0x15803d,
    eyeShape: 'sharp',
    browArch: 'determined',
    smileType: 'warm',
    hairStyle: 'hooded_ranger',
    hairColor: 0x1c1917,
    primaryColor: 0x15803d,
    secondaryColor: 0x713f12,
    trimColor: 0x86efac,
    bootColor: 0x422006,
    cloakColor: 0x14532d,
    metalness: 0.15,
    roughness: 0.75,
    hasShoulderArmor: false,
    accessoryType: 'nature_staff'
  },
  {
    id: 'treasure_hunter',
    name: 'Treasure Hunter',
    title: 'Seeker of Lost Seals',
    description: 'Adventurous relic finder equipped with leather utility belt, bronze compass clasp, brimmed bandana, and satchel.',
    unlockRequirement: '1,500 Coins in Avatar Shop',
    costCoins: 1500,
    costDiamonds: 0,
    rarity: 'rare',
    icon: '🗝️',
    bodyBuild: 'athletic',
    skinColor: 0xc98a63,
    irisColor: 0x854d0e,
    eyeShape: 'round',
    browArch: 'determined',
    smileType: 'grin',
    hairStyle: 'banded_explorer',
    hairColor: 0x3b2314,
    primaryColor: 0x92400e,
    secondaryColor: 0x0f766e,
    trimColor: 0xfacc15,
    bootColor: 0x291509,
    metalness: 0.35,
    roughness: 0.55,
    hasShoulderArmor: false,
    accessoryType: 'satchel_compass'
  },
  {
    id: 'royal_archer',
    name: 'Royal Archer',
    title: 'Precision of the Bow',
    description: 'Sharp-eyed marksman in teal-bronze plated vest, feathered circlet, rear arrow quiver, and curved bow.',
    unlockRequirement: '1,800 Coins in Avatar Shop',
    costCoins: 1800,
    costDiamonds: 0,
    rarity: 'rare',
    icon: '🏹',
    bodyBuild: 'athletic',
    skinColor: 0xdba078,
    irisColor: 0x0f766e,
    eyeShape: 'sharp',
    browArch: 'determined',
    smileType: 'confident',
    hairStyle: 'plumed_helm',
    hairColor: 0x111827,
    primaryColor: 0x0f766e,
    secondaryColor: 0x7c2d12,
    trimColor: 0xfde047,
    bootColor: 0x1f2937,
    cloakColor: 0x134e4a,
    metalness: 0.45,
    roughness: 0.45,
    hasShoulderArmor: true,
    accessoryType: 'quiver_bow'
  },
  {
    id: 'temple_explorer',
    name: 'Temple Explorer',
    title: 'Illuminator of Sanctums',
    description: 'Heritage chronicler wearing carved lotus medallion, marigold silk borders, and an eternal brass diya lamp.',
    unlockRequirement: '2,000 Coins in Avatar Shop',
    costCoins: 2000,
    costDiamonds: 0,
    rarity: 'rare',
    icon: '🪔',
    bodyBuild: 'slender',
    skinColor: 0xae6f49,
    irisColor: 0x3f1d0b,
    eyeShape: 'almond',
    browArch: 'calm',
    smileType: 'warm',
    hairStyle: 'temple_knot',
    hairColor: 0x0f0d0c,
    primaryColor: 0xea580c,
    secondaryColor: 0x831843,
    trimColor: 0xfbbf24,
    bootColor: 0x451a03,
    cloakColor: 0x701a75,
    metalness: 0.35,
    roughness: 0.5,
    hasShoulderArmor: false,
    hasTilakOrMark: true,
    accessoryType: 'brass_lamp'
  },
  {
    id: 'desert_adventurer',
    name: 'Desert Adventurer',
    title: 'Nomad of Golden Dunes',
    description: 'Silk-scarved caravan navigator shielded against Thar sunstorms with copper buckles and desert sash blade.',
    unlockRequirement: '2,500 Coins in Avatar Shop',
    costCoins: 2500,
    costDiamonds: 0,
    rarity: 'rare',
    icon: '🐪',
    bodyBuild: 'athletic',
    skinColor: 0xb97b52,
    irisColor: 0x92400e,
    eyeShape: 'sharp',
    browArch: 'determined',
    smileType: 'confident',
    hairStyle: 'desert_wrap',
    hairColor: 0x261a14,
    primaryColor: 0xd97706,
    secondaryColor: 0xfef3c7,
    trimColor: 0x0d9488,
    bootColor: 0x57260b,
    cloakColor: 0x92400e,
    metalness: 0.3,
    roughness: 0.65,
    hasShoulderArmor: true,
    accessoryType: 'scimitar_sash'
  },
  {
    id: 'ocean_explorer',
    name: 'Ocean Explorer',
    title: 'Captain of Coromandel Winds',
    description: 'Deep-sea Chola & Lothal voyager attired in sapphire wave coat, pearl conch badge, and celestial trident.',
    unlockRequirement: '3,000 Coins in Avatar Shop',
    costCoins: 3000,
    costDiamonds: 0,
    rarity: 'epic',
    icon: '🌊',
    bodyBuild: 'athletic',
    skinColor: 0xc28359,
    irisColor: 0x0284c7,
    eyeShape: 'almond',
    browArch: 'regal',
    smileType: 'grin',
    hairStyle: 'ocean_crest',
    hairColor: 0x0f172a,
    primaryColor: 0x0369a1,
    secondaryColor: 0x164e63,
    trimColor: 0x67e8f9,
    bootColor: 0x0c4a6e,
    cloakColor: 0x075985,
    emissiveColor: 0x0ea5e9,
    metalness: 0.5,
    roughness: 0.35,
    hasShoulderArmor: true,
    accessoryType: 'trident_shell'
  },
  {
    id: 'mountain_warrior',
    name: 'Mountain Warrior',
    title: 'Sentinel of Himavat',
    description: 'Broad-shouldered Himalayan guardian wearing winter fur mantle, layered steel scales, and ice-forged axe.',
    unlockRequirement: '3,500 Coins in Avatar Shop',
    costCoins: 3500,
    costDiamonds: 0,
    rarity: 'epic',
    icon: '🏔️',
    bodyBuild: 'broad',
    skinColor: 0xe5b798,
    irisColor: 0x475569,
    eyeShape: 'sharp',
    browArch: 'determined',
    smileType: 'confident',
    hairStyle: 'fur_hood',
    hairColor: 0x334155,
    primaryColor: 0x334155,
    secondaryColor: 0xf1f5f9,
    trimColor: 0x38bdf8,
    bootColor: 0x1e293b,
    cloakColor: 0x475569,
    metalness: 0.6,
    roughness: 0.4,
    hasShoulderArmor: true,
    hasBeard: true,
    accessoryType: 'axe_fur'
  },
  {
    id: 'legendary_historian',
    name: 'Legendary Historian',
    title: 'Grand Chronicler of Ages',
    description: 'Distinguished archivist adorned in royal purple velvet, golden astrolabe collar, and gilded tome.',
    unlockRequirement: '4,000 Coins in Avatar Shop',
    costCoins: 4000,
    costDiamonds: 0,
    rarity: 'epic',
    icon: '🏛️',
    bodyBuild: 'regal',
    skinColor: 0xc58559,
    irisColor: 0x6d28d9,
    eyeShape: 'noble',
    browArch: 'wise',
    smileType: 'serene',
    hairStyle: 'scholar_turban',
    hairColor: 0xd1d5db,
    primaryColor: 0x581c87,
    secondaryColor: 0xf59e0b,
    trimColor: 0xfde047,
    bootColor: 0x3b0764,
    cloakColor: 0x4c1d95,
    metalness: 0.45,
    roughness: 0.4,
    hasShoulderArmor: true,
    hasTilakOrMark: true,
    accessoryType: 'astrolabe_book'
  },
  {
    id: 'golden_champion',
    name: 'Golden Champion',
    title: 'Sovereign of Victory',
    description: 'Radiant hero encased in hammered Surya-gold cuirass with blazing sun crest and radiant victory halberd.',
    unlockRequirement: '100 Diamonds in Avatar Shop',
    costCoins: 0,
    costDiamonds: 100,
    rarity: 'legendary',
    icon: '👑',
    bodyBuild: 'heroic',
    skinColor: 0xd4956a,
    irisColor: 0xf59e0b,
    eyeShape: 'noble',
    browArch: 'regal',
    smileType: 'confident',
    hairStyle: 'sun_crown',
    hairColor: 0x1f140e,
    primaryColor: 0xf59e0b,
    secondaryColor: 0x78350f,
    trimColor: 0xfef08a,
    bootColor: 0x78350f,
    cloakColor: 0xb91c1c,
    emissiveColor: 0xf59e0b,
    metalness: 0.85,
    roughness: 0.2,
    hasShoulderArmor: true,
    hasTilakOrMark: true,
    accessoryType: 'sun_halberd'
  },
  {
    id: 'diamond_guardian',
    name: 'Diamond Guardian',
    title: 'Sentinel of Koh-i-Noor Light',
    description: 'Luminous crystal protector wearing faceted cyan diamond armor plates, glowing diadem, and floating prism orb.',
    unlockRequirement: '150 Diamonds in Avatar Shop',
    costCoins: 0,
    costDiamonds: 150,
    rarity: 'legendary',
    icon: '💎',
    bodyBuild: 'heroic',
    skinColor: 0xe6baa0,
    irisColor: 0x06b6d4,
    eyeShape: 'almond',
    browArch: 'calm',
    smileType: 'serene',
    hairStyle: 'crystal_diadem',
    hairColor: 0x0f172a,
    primaryColor: 0x06b6d4,
    secondaryColor: 0x1e293b,
    trimColor: 0xa5f3fc,
    bootColor: 0x083344,
    cloakColor: 0x0e7490,
    emissiveColor: 0x22d3ee,
    metalness: 0.9,
    roughness: 0.15,
    hasShoulderArmor: true,
    accessoryType: 'diamond_orb'
  },
  {
    id: 'mythic_legend',
    name: 'Mythic Legend',
    title: 'Immortal Timeless Voyager',
    description: 'Supreme exclusive legend cloaked in starlight obsidian & celestial gold with floating halo wings.',
    unlockRequirement: '250 Diamonds in Avatar Shop',
    costCoins: 0,
    costDiamonds: 250,
    rarity: 'legendary',
    icon: '✨',
    bodyBuild: 'heroic',
    skinColor: 0xc98b62,
    irisColor: 0xfbbf24,
    eyeShape: 'noble',
    browArch: 'regal',
    smileType: 'serene',
    hairStyle: 'mythic_halo',
    hairColor: 0xf8fafc,
    primaryColor: 0x1e1b4b,
    secondaryColor: 0xf59e0b,
    trimColor: 0xfef08a,
    bootColor: 0x0f172a,
    cloakColor: 0x4338ca,
    emissiveColor: 0x818cf8,
    metalness: 0.85,
    roughness: 0.2,
    hasShoulderArmor: true,
    hasTilakOrMark: true,
    accessoryType: 'cosmic_wings'
  }
];

export function getAvatar3DById(id?: string): Avatar3DDefinition {
  return AVATARS_3D_CATALOG.find((a) => a.id === id) || AVATARS_3D_CATALOG[0];
}
