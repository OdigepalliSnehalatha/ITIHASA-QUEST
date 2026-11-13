import { AdventureWorld, LevelData } from '../types/game';

export const ADVENTURE_WORLDS: AdventureWorld[] = [
  {
    id: 'world_ancient_india',
    name: 'Ancient India',
    subtitle: 'Kingdoms, Stupas & Nalanda',
    description: 'Travel through the Indus Valley brick cities, Mauryan pillars of righteousness, and the ancient halls of Nalanda University.',
    themeColor: '#D97706',
    totalLevels: 5,
    categoryMatch: 'indian_history',
    visualModelKey: 'ancient_india',
    backgroundStyle: 'from-amber-950 via-slate-900 to-amber-900'
  },
  {
    id: 'world_medieval_india',
    name: 'Medieval India',
    subtitle: 'Forts, Palaces & Royal Grandeur',
    description: 'Explore the golden bastions of Hampi, Chittorgarh Fort, Raigad, and majestic royal courts across medieval India.',
    themeColor: '#B45309',
    totalLevels: 5,
    categoryMatch: 'indian_history',
    visualModelKey: 'medieval_india',
    backgroundStyle: 'from-yellow-950 via-slate-900 to-stone-900'
  },
  {
    id: 'world_freedom_struggle',
    name: 'Freedom Struggle',
    subtitle: 'Courage, Satyagraha & Independence',
    description: 'Stand beside great freedom fighters from the 1857 revolt, the shores of Dandi, and the march to independence in 1947.',
    themeColor: '#EA580C',
    totalLevels: 5,
    categoryMatch: 'indian_history',
    visualModelKey: 'freedom_struggle',
    backgroundStyle: 'from-orange-950 via-slate-900 to-emerald-950'
  },
  {
    id: 'world_ramayana',
    name: 'Ramayana World',
    subtitle: 'Ayodhya, Dandaka & The Ocean Bridge',
    description: 'Journey from the golden spires of Ayodhya across Dandakaranya, Kishkindha, and the floating Rama Setu to Lanka.',
    themeColor: '#DC2626',
    totalLevels: 5,
    categoryMatch: 'ramayana',
    visualModelKey: 'ramayana',
    backgroundStyle: 'from-red-950 via-slate-900 to-rose-950'
  },
  {
    id: 'world_mahabharata',
    name: 'Mahabharata World',
    subtitle: 'Hastinapura & Kurukshetra',
    description: 'Walk through the grand court of Hastinapura and witness the sacred dialogue of the Bhagavad Gita upon the battlefield of Kurukshetra.',
    themeColor: '#7C3AED',
    totalLevels: 5,
    categoryMatch: 'mahabharata',
    visualModelKey: 'mahabharata',
    backgroundStyle: 'from-purple-950 via-slate-900 to-indigo-950'
  },
  {
    id: 'world_sacred_books',
    name: 'Sacred Books World',
    subtitle: 'The Eternal Vedic Library',
    description: 'Explore radiant sanctuaries housing the four Vedas, the Upanishads, the Gita, Tripitaka, Agamas, and Guru Granth Sahib.',
    themeColor: '#059669',
    totalLevels: 5,
    categoryMatch: 'sacred_literature',
    visualModelKey: 'sacred_books',
    backgroundStyle: 'from-emerald-950 via-slate-900 to-teal-950'
  },
  {
    id: 'world_culture',
    name: 'Indian Culture World',
    subtitle: 'Temples, Dance & Festivals',
    description: 'Immerse yourself in towering Gopurams, classical Bharatanatyam rhythms, vibrant Diwali diyas, and UNESCO heritage wonders.',
    themeColor: '#DB2777',
    totalLevels: 5,
    categoryMatch: 'culture_heritage',
    visualModelKey: 'culture',
    backgroundStyle: 'from-pink-950 via-slate-900 to-purple-950'
  },
  {
    id: 'world_science',
    name: 'Science & Discovery',
    subtitle: 'Aryabhata to Modern Space',
    description: 'Discover ancient astronomical sundials at Jantar Mantar, Sushruta\'s healing halls, zero\'s invention, and ISRO\'s cosmic quests.',
    themeColor: '#0891B2',
    totalLevels: 5,
    categoryMatch: 'science_math',
    visualModelKey: 'science',
    backgroundStyle: 'from-cyan-950 via-slate-900 to-blue-950'
  },
  {
    id: 'world_world_history',
    name: 'World History World',
    subtitle: 'Ancient Civilizations & Wonders',
    description: 'Travel along the Silk Road connecting ancient India to Mesopotamia, Egypt, Greece, Rome, and monumental wonders of the world.',
    themeColor: '#F97316',
    totalLevels: 5,
    categoryMatch: 'general_knowledge',
    visualModelKey: 'world_history',
    backgroundStyle: 'from-amber-950 via-slate-900 to-zinc-900'
  }
];

export function generateLevelsForWorld(worldId: string): LevelData[] {
  const world = ADVENTURE_WORLDS.find(w => w.id === worldId);
  const total = world ? world.totalLevels : 5;
  const levels: LevelData[] = [];

  const titles = [
    'The First Quest',
    'Whispers of the Sages',
    'The Guardian Trial',
    'The Royal Challenge',
    'The Grand Master Sanctuary'
  ];

  const difficulties = ['Beginner', 'Easy', 'Medium', 'Hard', 'Expert'] as const;

  for (let i = 1; i <= total; i++) {
    levels.push({
      worldId,
      levelNumber: i,
      title: titles[i - 1] || `Quest Level ${i}`,
      targetScore: i * 300,
      questionCount: 5 + i,
      difficulty: difficulties[i - 1] || 'Medium',
      isUnlocked: i === 1, // First level unlocked by default
      highScore: 0,
      starsEarned: 0,
      completed: false
    });
  }

  return levels;
}
