// ITIHASA QUEST — Official 11 Adventure Themes Registry
// Each theme is a completely separate adventure with its own level map,
// unique environment illustrations, background styling, and verified question bank.
// No unrelated animals or generic filler images!

import { ACTUAL_CATEGORY_COUNTS } from './questions/bankLoader';
import { QUESTIONS_PER_LEVEL } from '../services/adventureProgressService';

export interface ThemeLandmark {
  atLevel: number;
  title: string;
  emoji: string;
  description: string;
}

export interface AdventureThemeConfig {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  categoryFileKey: string;
  icon: string;
  heroEmoji: string;
  totalQuestions: number;
  totalLevels: number;
  accentGradient: string;
  mapBackgroundGradient: string;
  borderColor: string;
  pathColor: string;
  glowColor: string;
  landmarks: ThemeLandmark[];
  environmentElements: {
    title: string;
    description: string;
    emojis: string[];
  };
}

export const ADVENTURE_THEMES: AdventureThemeConfig[] = [
  {
    id: 'ramayana',
    name: 'Ramayana',
    subtitle: 'Epic of Dharma, Sri Rama & the Journey to Lanka',
    description: 'Ayodhya palace, Panchavati forest, golden deer, ocean bridge of Rama Setu & the golden citadel of Lanka.',
    categoryFileKey: 'ramayana',
    icon: '🏹',
    heroEmoji: '🏹',
    totalQuestions: ACTUAL_CATEGORY_COUNTS.ramayana || 655,
    totalLevels: Math.ceil((ACTUAL_CATEGORY_COUNTS.ramayana || 655) / QUESTIONS_PER_LEVEL), // 66 levels
    accentGradient: 'from-amber-600/30 via-orange-600/20 to-amber-950/50',
    mapBackgroundGradient: 'from-amber-950/95 via-orange-950/90 to-stone-950/95',
    borderColor: 'border-amber-500/50',
    pathColor: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    landmarks: [
      { atLevel: 1, title: 'Gates of Ayodhya', emoji: '🏰', description: 'Begin your journey in the sacred capital of Kosala' },
      { atLevel: 10, title: 'Dandakaranya Hermitage', emoji: '🌿', description: 'Sacred grove of sage Agastya' },
      { atLevel: 20, title: 'Panchavati on Godavari', emoji: '🌴', description: 'Peaceful forest hermitage by the sacred river' },
      { atLevel: 35, title: 'Kishkindha Mountain Kingdom', emoji: '⛰️', description: 'Alliance with Sugriva, Hanuman & Jambavan' },
      { atLevel: 50, title: 'Rama Setu Oceanic Bridge', emoji: '🌊', description: 'Floating stones bridging the southern ocean' },
      { atLevel: 66, title: 'Golden Citadel of Lanka', emoji: '👑', description: 'Triumph of Dharma and coronation of Sri Rama' }
    ],
    environmentElements: {
      title: 'Ayodhya & Sacred Forests of Ramayana',
      description: 'Golden gateways, forest hermitages, bow & arrows, floating Rama Setu stones',
      emojis: ['🏹', '🏰', '⛰️', '🌊', '🌴', '👑']
    }
  },
  {
    id: 'mahabharata',
    name: 'Mahabharata',
    subtitle: 'Kurukshetra Battlefield, Krishna’s Chariot & Bhagavad Gita',
    description: 'Hastinapura, Indraprastha, divine chariot of Krishna & Arjuna, Gandiva bow & eternal wisdom of the Gita.',
    categoryFileKey: 'mahabharata',
    icon: '🛞',
    heroEmoji: '🛞',
    totalQuestions: ACTUAL_CATEGORY_COUNTS.mahabharata || 620,
    totalLevels: Math.ceil((ACTUAL_CATEGORY_COUNTS.mahabharata || 620) / QUESTIONS_PER_LEVEL), // 62 levels
    accentGradient: 'from-indigo-600/30 via-blue-600/20 to-amber-950/50',
    mapBackgroundGradient: 'from-indigo-950/95 via-blue-950/90 to-stone-950/95',
    borderColor: 'border-indigo-500/50',
    pathColor: '#6366F1',
    glowColor: 'rgba(99, 102, 241, 0.4)',
    landmarks: [
      { atLevel: 1, title: 'Royal Court of Hastinapura', emoji: '👑', description: 'Lineage of the Kuru dynasty' },
      { atLevel: 12, title: 'Grand Hall of Indraprastha', emoji: '🏛️', description: 'Maya Sabha built by the celestial architect' },
      { atLevel: 25, title: 'Kamyaka Forest Exile', emoji: '🏕️', description: 'Years of spiritual preparation and penance' },
      { atLevel: 40, title: 'The Gita Revealed on the Chariot', emoji: '📜', description: 'Bhagavan Krishna reveals eternal wisdom to Arjuna' },
      { atLevel: 55, title: 'Eighteen Days of Kurukshetra', emoji: '⚔️', description: 'The righteous struggle upholding universal Dharma' },
      { atLevel: 62, title: 'Sudarshana Cosmic Victory', emoji: '☸️', description: 'Restoration of righteous sovereign rule' }
    ],
    environmentElements: {
      title: 'Kurukshetra & Celestial Kingdoms',
      description: 'Chariots, Sudarshana Chakra, Gandiva bow, conch shells & Gita scrolls',
      emojis: ['🛞', '☸️', '🏹', '📜', '🐚', '⚔️']
    }
  },
  {
    id: 'ancient_history',
    name: 'Ancient Indian History',
    subtitle: 'Indus Valley, Vedic Age, Mauryan & Gupta Golden Age',
    description: 'Harappa, Mohenjo-daro, Ashoka the Great, Sarnath Lion Capital, Nalanda & Gupta arts and metallurgy.',
    categoryFileKey: 'ancient_history',
    icon: '🏛️',
    heroEmoji: '🏛️',
    totalQuestions: ACTUAL_CATEGORY_COUNTS.ancient_history || 615,
    totalLevels: Math.ceil((ACTUAL_CATEGORY_COUNTS.ancient_history || 615) / QUESTIONS_PER_LEVEL), // 62 levels
    accentGradient: 'from-amber-700/30 via-stone-700/20 to-stone-950/50',
    mapBackgroundGradient: 'from-stone-950/95 via-amber-950/90 to-stone-900/95',
    borderColor: 'border-amber-600/50',
    pathColor: '#D97706',
    glowColor: 'rgba(217, 119, 6, 0.4)',
    landmarks: [
      { atLevel: 1, title: 'Great Bath of Mohenjo-daro', emoji: '🏛️', description: 'Advanced urban planning of Harappan civilization' },
      { atLevel: 15, title: 'Dockyard of Lothal', emoji: '⚓', description: 'World’s earliest known maritime tidal dock' },
      { atLevel: 30, title: 'Pataliputra Mauryan Capital', emoji: '🦁', description: 'Empire of Chandragupta & Chanakya' },
      { atLevel: 45, title: 'Sarnath Lion Capital of Ashoka', emoji: '🏛️', description: 'Edicts of peace, Dhamma and universal compassion' },
      { atLevel: 62, title: 'Golden Age of the Guptas', emoji: '🪙', description: 'Classical flowering of literature, science and arts' }
    ],
    environmentElements: {
      title: 'Indus Cities & Ashokan Monoliths',
      description: 'Terracotta architecture, polished sandstone pillars, Buddhist stupas & bronze art',
      emojis: ['🏛️', '🦁', '🪙', '🏺', '🏛️', '⚓']
    }
  },
  {
    id: 'medieval_history',
    name: 'Medieval Indian History',
    subtitle: 'Chola Navy, Vijayanagara, Rajput Forts & Maratha Swarajya',
    description: 'Brihadisvara Temple, Hampi Stone Chariot, Chittorgarh Fortress & Chhatrapati Shivaji Maharaj.',
    categoryFileKey: 'medieval_history',
    icon: '🏰',
    heroEmoji: '🏰',
    totalQuestions: ACTUAL_CATEGORY_COUNTS.medieval_history || 615,
    totalLevels: Math.ceil((ACTUAL_CATEGORY_COUNTS.medieval_history || 615) / QUESTIONS_PER_LEVEL), // 62 levels
    accentGradient: 'from-orange-600/30 via-red-700/20 to-stone-950/50',
    mapBackgroundGradient: 'from-orange-950/95 via-red-950/90 to-stone-950/95',
    borderColor: 'border-orange-500/50',
    pathColor: '#EA580C',
    glowColor: 'rgba(234, 88, 12, 0.4)',
    landmarks: [
      { atLevel: 1, title: 'Thanjavur Chola Temple', emoji: '🛕', description: 'Granite architectural marvel of Rajaraja Chola' },
      { atLevel: 15, title: 'Hampi Stone Chariot', emoji: '🏛️', description: 'Golden splendor of the Vijayanagara Empire' },
      { atLevel: 30, title: 'Hill Forts of Rajasthan', emoji: '🏰', description: 'Unconquered valor of Mewar & Chittorgarh' },
      { atLevel: 48, title: 'Raigad Capital of Swarajya', emoji: '⚔️', description: 'Coronation of Chhatrapati Shivaji Maharaj' },
      { atLevel: 62, title: 'Empire of Maratha Swarajya', emoji: '🚩', description: 'Expansion of indigenous sovereignty across India' }
    ],
    environmentElements: {
      title: 'Imperial Fortresses & Stone Chariots',
      description: 'Chola bronze, towering battlements, cavalry shields, Maratha saffron flag',
      emojis: ['🏰', '🛕', '⚔️', '🚩', '🏛️', '🛡️']
    }
  },
  {
    id: 'modern_history',
    name: 'Modern Indian History',
    subtitle: '1857 First War, Social Renaissance & Freedom Movement',
    description: 'Revolt of 1857, Raja Ram Mohan Roy, Swadeshi Movement, Dandi Salt March & Indian Independence.',
    categoryFileKey: 'modern_history',
    icon: '📜',
    heroEmoji: '📜',
    totalQuestions: ACTUAL_CATEGORY_COUNTS.modern_history || 615,
    totalLevels: Math.ceil((ACTUAL_CATEGORY_COUNTS.modern_history || 615) / QUESTIONS_PER_LEVEL), // 62 levels
    accentGradient: 'from-sky-700/30 via-stone-700/20 to-stone-950/50',
    mapBackgroundGradient: 'from-sky-950/95 via-stone-950/90 to-amber-950/90',
    borderColor: 'border-sky-600/50',
    pathColor: '#0284C7',
    glowColor: 'rgba(2, 132, 199, 0.4)',
    landmarks: [
      { atLevel: 1, title: 'Meerut & 1857 Uprising', emoji: '⚔️', description: 'The spark of the First War of National Independence' },
      { atLevel: 18, title: 'Bengal Social Renaissance', emoji: '📖', description: 'Education, social reform and cultural awakening' },
      { atLevel: 32, title: 'Swadeshi & Boycott Movement', emoji: '🧵', description: 'Self-reliance, national schools and indigenous trade' },
      { atLevel: 48, title: 'Dandi March to the Sea', emoji: '🧂', description: 'Civil disobedience shaking imperial monopoly' },
      { atLevel: 62, title: 'Midnight of 15 August 1947', emoji: '🇮🇳', description: 'India’s tryst with destiny and birth of a free nation' }
    ],
    environmentElements: {
      title: 'Awakening of the Modern Nation',
      description: 'Historic proclamations, freedom marches, press awakening, national tricolour',
      emojis: ['📜', '🇮🇳', '⚔️', '🧵', '📖', '🕊️']
    }
  },
  {
    id: 'freedom_fighters',
    name: 'Indian Freedom Fighters',
    subtitle: 'Mahatma Gandhi, Bhagat Singh, Netaji Bose & Rani Lakshmibai',
    description: 'Fearless warriors, revolutionaries and leaders who sacrificed everything for Bharat Mata’s freedom.',
    categoryFileKey: 'freedom_fighters',
    icon: '🚩',
    heroEmoji: '🚩',
    totalQuestions: ACTUAL_CATEGORY_COUNTS.freedom_fighters || 615,
    totalLevels: Math.ceil((ACTUAL_CATEGORY_COUNTS.freedom_fighters || 615) / QUESTIONS_PER_LEVEL), // 62 levels
    accentGradient: 'from-emerald-600/30 via-amber-600/20 to-stone-950/50',
    mapBackgroundGradient: 'from-emerald-950/95 via-amber-950/90 to-stone-950/95',
    borderColor: 'border-emerald-500/50',
    pathColor: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    landmarks: [
      { atLevel: 1, title: 'Rani Lakshmibai of Jhansi', emoji: '🐎', description: 'Fearless warrior queen leading the front lines' },
      { atLevel: 15, title: 'Mahatma Gandhi & Satyagraha', emoji: '🧵', description: 'Power of truth, non-violence and mass unity' },
      { atLevel: 30, title: 'Netaji Subhas Chandra Bose & INA', emoji: '🧢', description: 'Give me blood and I will give you freedom!' },
      { atLevel: 45, title: 'Bhagat Singh, Sukhdev & Rajguru', emoji: '⭐', description: 'Inquilab Zindabad echoing through the nation' },
      { atLevel: 62, title: 'Sardar Patel & United Bharat', emoji: '🇮🇳', description: 'Iron will uniting 565 princely states into one Union' }
    ],
    environmentElements: {
      title: 'Memorials of National Heroes',
      description: 'Spinning Charkha, INA soldier badge, revolutionary stars, Tricolour flutter',
      emojis: ['🚩', '🐎', '🧵', '🧢', '⭐', '🇮🇳']
    }
  },
  {
    id: 'culture_heritage',
    name: 'Indian Culture & Heritage',
    subtitle: 'Classical Dances, Temple Gopurams, Ragas & Festivals',
    description: 'Bharatanatyam, Kathakali, sitar ragas, temple sculptures, Diwali lights & UNESCO World Heritage Sites.',
    categoryFileKey: 'culture_heritage',
    icon: '🛕',
    heroEmoji: '🛕',
    totalQuestions: ACTUAL_CATEGORY_COUNTS.culture_heritage || 615,
    totalLevels: Math.ceil((ACTUAL_CATEGORY_COUNTS.culture_heritage || 615) / QUESTIONS_PER_LEVEL), // 62 levels
    accentGradient: 'from-teal-600/30 via-emerald-600/20 to-amber-950/50',
    mapBackgroundGradient: 'from-teal-950/95 via-emerald-950/90 to-amber-950/90',
    borderColor: 'border-teal-500/50',
    pathColor: '#14B8A6',
    glowColor: 'rgba(20, 184, 166, 0.4)',
    landmarks: [
      { atLevel: 1, title: 'Festival of Lights (Diwali)', emoji: '🪔', description: 'Golden diyas celebrating triumph of light over darkness' },
      { atLevel: 15, title: 'Nataraja Cosmic Dance of Shiva', emoji: '🎭', description: 'Rhythm of creation, preservation and dissolution' },
      { atLevel: 30, title: 'Carnatic & Hindustani Sitar Ragas', emoji: '🪕', description: 'Seven sacred Swaras and melodic ragas of Bharat' },
      { atLevel: 45, title: 'Dravidian Temple Gopurams', emoji: '🛕', description: 'Granite sculptures preserving millennia of iconography' },
      { atLevel: 62, title: 'UNESCO Living World Heritage', emoji: '🛕', description: 'Cultural treasure trove recognized across the world' }
    ],
    environmentElements: {
      title: 'Living Traditions & Classical Arts',
      description: 'Diya lamps, Kathakali masks, brass Ghungroo bells, Temple towers',
      emojis: ['🛕', '🪔', '🎭', '🪕', '🩰', '🕯️']
    }
  },
  {
    id: 'science_math',
    name: 'Indian Science & Mathematics',
    subtitle: 'Aryabhata, Invention of Zero, Sushruta Surgery & Space',
    description: 'Invention of zero, place-value decimal system, Sushruta surgery, Brahmagupta algebra, Ramanujan & ISRO.',
    categoryFileKey: 'science_math',
    icon: '🌐',
    heroEmoji: '🌐',
    totalQuestions: ACTUAL_CATEGORY_COUNTS.science_math || 615,
    totalLevels: Math.ceil((ACTUAL_CATEGORY_COUNTS.science_math || 615) / QUESTIONS_PER_LEVEL), // 62 levels
    accentGradient: 'from-cyan-600/30 via-blue-600/20 to-slate-950/50',
    mapBackgroundGradient: 'from-cyan-950/95 via-blue-950/90 to-slate-950/95',
    borderColor: 'border-cyan-500/50',
    pathColor: '#06B6D4',
    glowColor: 'rgba(6, 182, 212, 0.4)',
    landmarks: [
      { atLevel: 1, title: 'The Sacred Invention of Zero (Shunya)', emoji: '⭕', description: 'Foundation of mathematics and computing given to the world' },
      { atLevel: 15, title: 'Aryabhata’s Observatory', emoji: '🌐', description: 'Calculating Earth’s rotation, solar year & eclipses' },
      { atLevel: 30, title: 'Sushruta Samhita Surgical Hall', emoji: '🌿', description: 'Earliest rhinoplasty, cataract and surgical procedures' },
      { atLevel: 45, title: 'Srinivasa Ramanujan’s Theorems', emoji: '📐', description: 'Infinite series, modular equations & mock theta functions' },
      { atLevel: 62, title: 'Chandrayaan & Aditya-L1 at ISRO', emoji: '🚀', description: 'India reaching the Moon’s south pole and studying the Sun' }
    ],
    environmentElements: {
      title: 'Scientific Discoveries of Ancient & Modern India',
      description: 'Armillary spheres, Zero numeral, surgical yantras, sundials & Chandrayaan satellites',
      emojis: ['🌐', '⭕', '🚀', '🌿', '📐', '☀️']
    }
  },
  {
    id: 'sacred_literature',
    name: 'Sacred Books & Literature',
    subtitle: 'Four Vedas, Upanishads, Puranas, Kalidasa Classics & Nalanda',
    description: 'Rigveda, Upanishadic dialogues, 18 Mahapuranas, Meghaduta, Nalanda University Library & Sanskrit classics.',
    categoryFileKey: 'sacred_literature',
    icon: '📖',
    heroEmoji: '📖',
    totalQuestions: ACTUAL_CATEGORY_COUNTS.sacred_literature || 615,
    totalLevels: Math.ceil((ACTUAL_CATEGORY_COUNTS.sacred_literature || 615) / QUESTIONS_PER_LEVEL), // 62 levels
    accentGradient: 'from-rose-600/30 via-stone-700/20 to-amber-950/50',
    mapBackgroundGradient: 'from-rose-950/95 via-stone-900/90 to-amber-950/90',
    borderColor: 'border-rose-500/50',
    pathColor: '#F43F5E',
    glowColor: 'rgba(244, 63, 94, 0.4)',
    landmarks: [
      { atLevel: 1, title: 'Rigveda Hymns of Shruti', emoji: '📜', description: 'Humanity’s oldest preserved spiritual literature' },
      { atLevel: 15, title: 'Upanishadic Dialogues of Truth', emoji: '🪷', description: 'Profound inquiries into Atman and Brahman' },
      { atLevel: 30, title: 'The 18 Mahapuranas of Vyasa', emoji: '📖', description: 'Encyclopedic cosmic chronicles and moral allegories' },
      { atLevel: 45, title: 'Kalidasa’s Poetry and Drama', emoji: '🪶', description: 'Masterworks of classical Sanskrit literature' },
      { atLevel: 62, title: 'Dharmaganja Library of Nalanda', emoji: '🏛️', description: 'Universal seat of global learning and knowledge' }
    ],
    environmentElements: {
      title: 'Sacred Manuscripts & Palm-Leaf Archives',
      description: 'Birch bark scrolls, golden feather quills, lotus seals, Nalanda towers',
      emojis: ['📖', '📜', '🪶', '🪷', '🏛️', '☸️']
    }
  },
  {
    id: 'world_history',
    name: 'World History & Civilizations',
    subtitle: 'Pyramids of Giza, Greece, Rome, the Great Wall & World Heritage',
    description: 'Mesopotamia, Pharaohs of Egypt, Parthenon of Athens, Colosseum of Rome & global cultural milestones.',
    categoryFileKey: 'world_history',
    icon: '🔺',
    heroEmoji: '🔺',
    totalQuestions: ACTUAL_CATEGORY_COUNTS.world_history || 615,
    totalLevels: Math.ceil((ACTUAL_CATEGORY_COUNTS.world_history || 615) / QUESTIONS_PER_LEVEL), // 62 levels
    accentGradient: 'from-purple-600/30 via-indigo-600/20 to-amber-950/50',
    mapBackgroundGradient: 'from-purple-950/95 via-indigo-950/90 to-slate-950/95',
    borderColor: 'border-purple-500/50',
    pathColor: '#A855F7',
    glowColor: 'rgba(168, 85, 247, 0.4)',
    landmarks: [
      { atLevel: 1, title: 'Fertile Crescent of Mesopotamia', emoji: '🏺', description: 'Cuneiform script and early human city-states' },
      { atLevel: 15, title: 'Great Pyramids of Giza', emoji: '🔺', description: 'Monumental limestone marvels along the River Nile' },
      { atLevel: 30, title: 'Parthenon & Ancient Athens', emoji: '🏛️', description: 'Birthplace of philosophical discourse and democracy' },
      { atLevel: 45, title: 'Colosseum & Roman Forum', emoji: '🛡️', description: 'Engineering, aqueducts and law of the Roman Republic' },
      { atLevel: 62, title: 'Caravans of the Great Silk Road', emoji: '🧭', description: 'Global exchange of knowledge, goods and cultural ideas' }
    ],
    environmentElements: {
      title: 'Wonders of the Ancient World',
      description: 'Pyramids of Egypt, Roman arches, Greek marble pillars, navigational astrolabes',
      emojis: ['🔺', '🏛️', '🧱', '🧭', '🏺', '🛡️']
    }
  },
  {
    id: 'general_knowledge',
    name: 'Indian Constitution & General Knowledge',
    subtitle: 'Dr. B.R. Ambedkar, Constitution Book, Parliament & National Symbols',
    description: 'Preamble, Fundamental Rights, Parliament of India, Ashoka Lion Emblem, geography & national identity.',
    categoryFileKey: 'general_knowledge',
    icon: '🦁',
    heroEmoji: '🦁',
    totalQuestions: ACTUAL_CATEGORY_COUNTS.general_knowledge || 615,
    totalLevels: Math.ceil((ACTUAL_CATEGORY_COUNTS.general_knowledge || 615) / QUESTIONS_PER_LEVEL), // 62 levels
    accentGradient: 'from-blue-600/30 via-indigo-600/20 to-amber-950/50',
    mapBackgroundGradient: 'from-blue-950/95 via-slate-900/90 to-stone-950/95',
    borderColor: 'border-blue-500/50',
    pathColor: '#3B82F6',
    glowColor: 'rgba(59, 130, 246, 0.4)',
    landmarks: [
      { atLevel: 1, title: 'Preamble to the Constitution', emoji: '📜', description: 'Sovereign, Socialist, Secular, Democratic Republic' },
      { atLevel: 15, title: 'Dr. B.R. Ambedkar Drafting Hall', emoji: '📖', description: 'Framing the world’s most comprehensive living constitution' },
      { atLevel: 30, title: 'Sansad Bhavan (Parliament of India)', emoji: '🏛️', description: 'Temple of Indian democracy and national debate' },
      { atLevel: 45, title: 'Satyameva Jayate State Emblem', emoji: '🦁', description: 'Truth Alone Triumphs — four lions of Sarnath' },
      { atLevel: 62, title: 'Sovereign Republic of India', emoji: '🇮🇳', description: 'Celebrating national symbols, biodiversity and civic unity' }
    ],
    environmentElements: {
      title: 'Constitutional Hall & National Symbols',
      description: 'Constitution book, Parliament dome, Ashoka Chakra, State Emblem & Scales of Justice',
      emojis: ['🦁', '📜', '🏛️', '⚖️', '🗺️', '🇮🇳']
    }
  }
];

export function getThemeById(themeId: string): AdventureThemeConfig | undefined {
  return ADVENTURE_THEMES.find(t => t.id === themeId);
}
