// Comprehensive Category Theme & Illustration Registry for ITIHASA QUEST
// Supports all 9 official categories and their subcategories with custom gradients,
// ambient watermark patterns, and child-friendly topic-specific illustrations.

export interface TopicIllustration {
  id: string;
  name: string;
  description: string;
  emoji: string;
  color: string;
  keywords: string[];
  svgPath?: string;
  badgePosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

export interface CategoryTheme {
  id: string;
  name: string;
  subtitle: string;
  gradientClass: string;
  ambientGlow: string;
  borderTone: string;
  watermarkPattern: string;
  illustrations: TopicIllustration[];
}

export const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  ramayana: {
    id: 'ramayana',
    name: 'Ramayana',
    subtitle: 'Epic of Dharma, Devotion & Righteousness',
    gradientClass: 'from-amber-950/90 via-orange-950/80 to-red-950/85',
    ambientGlow: 'rgba(245, 158, 11, 0.25)',
    borderTone: 'border-amber-500/40',
    watermarkPattern: 'ramayana-shikhara',
    illustrations: [
      {
        id: 'kodanda_bow',
        name: 'Kodanda Bow & Arrow',
        description: 'Celestial bow of Sri Rama symbol of righteousness',
        emoji: '🏹',
        color: '#F59E0B',
        keywords: ['rama', 'bow', 'arrow', 'kodanda', 'shiva', 'dhanush', 'swayamvar'],
        badgePosition: 'top-left'
      },
      {
        id: 'hanuman_sanjeevani',
        name: 'Flying Hanuman & Sanjeevani',
        description: 'Hanuman carrying the healing golden mountain Dronagiri',
        emoji: '⛰️',
        color: '#EF4444',
        keywords: ['hanuman', 'sanjeevani', 'lakshmana', 'dronagiri', 'mountain', 'anjaneya'],
        badgePosition: 'top-right'
      },
      {
        id: 'ayodhya_palace',
        name: 'Ayodhya Palace Gates',
        description: 'Grand royal gateway of the sacred Kosala capital',
        emoji: '🏰',
        color: '#FBBF24',
        keywords: ['ayodhya', 'dasharatha', 'palace', 'kosala', 'sarayu', 'birthplace'],
        badgePosition: 'bottom-left'
      },
      {
        id: 'rama_setu',
        name: 'Rama Setu Floating Stones',
        description: 'Bridge across the ocean built by Nala, Nila and the Vanaras',
        emoji: '🌊',
        color: '#06B6D4',
        keywords: ['setu', 'bridge', 'ocean', 'sea', 'lanka', 'floating', 'stone', 'vanara'],
        badgePosition: 'bottom-right'
      },
      {
        id: 'panchavati_forest',
        name: 'Panchavati Sacred Forest',
        description: 'Peaceful hermitage on the banks of river Godavari',
        emoji: '🌴',
        color: '#10B981',
        keywords: ['panchavati', 'forest', 'godavari', 'sita', 'deer', 'maricha', 'cottage'],
        badgePosition: 'top-left'
      },
      {
        id: 'golden_lanka',
        name: 'Golden Lanka Citadel',
        description: 'Citadel of gold built by Vishwakarma in the southern sea',
        emoji: '🔱',
        color: '#EAB308',
        keywords: ['lanka', 'ravana', 'ashok', 'vatika', 'golden', 'citadel', 'vibheeshana'],
        badgePosition: 'top-right'
      }
    ]
  },

  mahabharata: {
    id: 'mahabharata',
    name: 'Mahabharata',
    subtitle: 'The Great Epic of Dharma, Destiny & the Kurukshetra War',
    gradientClass: 'from-indigo-950/95 via-blue-950/85 to-amber-950/75',
    ambientGlow: 'rgba(99, 102, 241, 0.25)',
    borderTone: 'border-indigo-500/40',
    watermarkPattern: 'mahabharata-chakra',
    illustrations: [
      {
        id: 'sudarshana_chakra',
        name: 'Sudarshana Chakra',
        description: 'Divine spinning discus of Bhagavan Sri Krishna',
        emoji: '🦚',
        color: '#3B82F6',
        keywords: ['krishna', 'chakra', 'sudarshana', 'vasudeva', 'yadava', 'dwarka'],
        badgePosition: 'top-left'
      },
      {
        id: 'arjuna_chariot',
        name: 'Arjuna’s Golden Chariot',
        description: 'Divine war chariot steered by Partha-sarathi Krishna',
        emoji: '🛞',
        color: '#F59E0B',
        keywords: ['arjuna', 'chariot', 'sarathi', 'horses', 'kurukshetra', 'war', 'kandiva'],
        badgePosition: 'top-right'
      },
      {
        id: 'gandiva_bow',
        name: 'Gandiva Bow',
        description: 'Varuna’s divine indestructible bow wielded by Arjuna',
        emoji: '🏹',
        color: '#8B5CF6',
        keywords: ['gandiva', 'pandavas', 'pandava', 'bow', 'arrows', 'quiver'],
        badgePosition: 'bottom-left'
      },
      {
        id: 'bhagavad_gita_scroll',
        name: 'Bhagavad Gita Manuscript',
        description: 'The 700 verses of timeless wisdom revealed on the battlefield',
        emoji: '📜',
        color: '#FBBF24',
        keywords: ['gita', 'bhagavad', 'verse', 'dharma', 'karma', 'yoga', 'wisdom'],
        badgePosition: 'bottom-right'
      },
      {
        id: 'panchajanya_conch',
        name: 'Panchajanya Divine Conch',
        description: 'Sacred conch sounded at the dawn of the Kurukshetra battle',
        emoji: '🐚',
        color: '#EC4899',
        keywords: ['conch', 'panchajanya', 'sound', 'kurukshetra', 'battlefield', 'bhishma', 'karna'],
        badgePosition: 'top-left'
      },
      {
        id: 'draupadi_lamp',
        name: 'Akshaya Patra & Sacred Flame',
        description: 'Inexhaustible vessel given by Surya to Draupadi',
        emoji: '🔥',
        color: '#F97316',
        keywords: ['draupadi', 'akshaya', 'patra', 'vessel', 'surya', 'flame', 'dharma'],
        badgePosition: 'top-right'
      }
    ]
  },

  indian_history: {
    id: 'indian_history',
    name: 'Indian History & Ancient Kingdoms',
    subtitle: 'From the Indus Valley to Empires & Historic Leaders',
    gradientClass: 'from-stone-950/95 via-amber-950/80 to-stone-900/85',
    ambientGlow: 'rgba(217, 119, 6, 0.25)',
    borderTone: 'border-amber-600/40',
    watermarkPattern: 'history-fortress',
    illustrations: [
      {
        id: 'indus_seal',
        name: 'Indus Valley Unicorn Seal',
        description: 'Steatite seal of the Harappan Civilization (3300–1300 BCE)',
        emoji: '🐂',
        color: '#D97706',
        keywords: ['indus', 'harappa', 'mohenjo', 'seal', 'bull', 'dholavira', 'lothal', 'civilization'],
        badgePosition: 'top-left'
      },
      {
        id: 'ashoka_capital',
        name: 'Lion Capital of Ashoka',
        description: 'Mauryan polished sandstone pillar at Sarnath with Dharma Chakra',
        emoji: '🦁',
        color: '#F59E0B',
        keywords: ['ashoka', 'maurya', 'sarnath', 'capital', 'lions', 'pillar', 'edicts', 'chandragupta'],
        badgePosition: 'top-right'
      },
      {
        id: 'gupta_coin',
        name: 'Gupta Gold Dinar Coin',
        description: 'Golden age of Indian coinage celebrating art and music',
        emoji: '🪙',
        color: '#EAB308',
        keywords: ['gupta', 'gold', 'coin', 'samudragupta', 'chandragupta', 'dinar', 'golden age'],
        badgePosition: 'bottom-left'
      },
      {
        id: 'rajput_fort',
        name: 'Hill Forts of Rajasthan',
        description: 'Magnificent battlements of Chittorgarh, Mehrangarh & Kumbhalgarh',
        emoji: '🏰',
        color: '#EA580C',
        keywords: ['fort', 'chittorgarh', 'rajput', 'palace', 'monument', 'kumbhalgarh', 'amber'],
        badgePosition: 'bottom-right'
      },
      {
        id: 'shivaji_sword',
        name: 'Bhavani Sword & Royal Seal',
        description: 'Emblem of Swarajya and Chhatrapati Shivaji Maharaj',
        emoji: '⚔️',
        color: '#EF4444',
        keywords: ['shivaji', 'maratha', 'swarajya', 'sword', 'bhavani', 'raigad', 'peshwa'],
        badgePosition: 'top-left'
      },
      {
        id: 'dancing_girl',
        name: 'Mohenjo-daro Dancing Girl',
        description: 'Ancient lost-wax bronze metallurgy masterpiece',
        emoji: '🏺',
        color: '#10B981',
        keywords: ['bronze', 'metallurgy', 'dancing', 'sculpture', 'ancient', 'pottery'],
        badgePosition: 'top-right'
      }
    ]
  },

  culture_heritage: {
    id: 'culture_heritage',
    name: 'Indian Culture & Heritage',
    subtitle: 'Vibrant Festivals, Classical Arts, Architecture & Traditions',
    gradientClass: 'from-emerald-950/95 via-teal-950/85 to-amber-950/75',
    ambientGlow: 'rgba(16, 185, 129, 0.25)',
    borderTone: 'border-emerald-500/40',
    watermarkPattern: 'culture-mandala',
    illustrations: [
      {
        id: 'diya_rangoli',
        name: 'Rangoli & Festive Diya',
        description: 'Sacred oil lamp surrounded by colorful auspicious geometric patterns',
        emoji: '🪔',
        color: '#F59E0B',
        keywords: ['diya', 'rangoli', 'diwali', 'festival', 'deepavali', 'lamp', 'holi', 'pongal'],
        badgePosition: 'top-left'
      },
      {
        id: 'kathakali_mask',
        name: 'Kathakali Dance Mask',
        description: 'Classical dramatic dance-theatre of Kerala with Paccha headdress',
        emoji: '🎭',
        color: '#10B981',
        keywords: ['kathakali', 'dance', 'kerala', 'theatre', 'costume', 'bharatanatyam', 'kathak'],
        badgePosition: 'top-right'
      },
      {
        id: 'saraswati_veena',
        name: 'Classical Indian Veena & Sitar',
        description: 'Ancient string instrument of Indian classical music traditions',
        emoji: '🪕',
        color: '#EC4899',
        keywords: ['veena', 'sitar', 'music', 'carnatic', 'hindustani', 'raga', 'tala', 'saraswati'],
        badgePosition: 'bottom-left'
      },
      {
        id: 'temple_gopuram',
        name: 'Brihadisvara Temple Gopuram',
        description: 'Grand Chola Dravidian granite temple architecture at Thanjavur',
        emoji: '🛕',
        color: '#FBBF24',
        keywords: ['temple', 'gopuram', 'thanjavur', 'chola', 'shikhara', 'architecture', 'monument'],
        badgePosition: 'bottom-right'
      },
      {
        id: 'peacock_feather',
        name: 'Sacred Peacock Emblem',
        description: 'National bird of India symbolizing grace, beauty and cultural heritage',
        emoji: '🦚',
        color: '#06B6D4',
        keywords: ['peacock', 'feather', 'national', 'heritage', 'craft', 'textile', 'silk', 'sari'],
        badgePosition: 'top-left'
      },
      {
        id: 'dance_ghungroo',
        name: 'Bharatanatyam Ankle Ghungroos',
        description: 'Musical brass bells worn by classical dancers echoing timeless rhythm',
        emoji: '🩰',
        color: '#EAB308',
        keywords: ['ghungroo', 'bells', 'mudra', 'odissi', 'kuchipudi', 'manipuri', 'classical'],
        badgePosition: 'top-right'
      }
    ]
  },

  science_math: {
    id: 'science_math',
    name: 'Indian Science & Mathematics',
    subtitle: 'From Aryabhata & Zero to Astronomy, Surgery & Space',
    gradientClass: 'from-slate-950/95 via-indigo-950/85 to-cyan-950/80',
    ambientGlow: 'rgba(6, 182, 212, 0.25)',
    borderTone: 'border-cyan-500/40',
    watermarkPattern: 'science-astrolabe',
    illustrations: [
      {
        id: 'aryabhata_globe',
        name: 'Aryabhata’s Armillary Sphere',
        description: 'Astronomical sphere demonstrating Earth’s rotation & planetary orbits',
        emoji: '🌐',
        color: '#06B6D4',
        keywords: ['aryabhata', 'astronomy', 'earth', 'rotation', 'planets', 'eclipse', 'orbit'],
        badgePosition: 'top-left'
      },
      {
        id: 'shunya_zero',
        name: 'The Inscription of Zero (Shunya)',
        description: 'Indian mathematical invention of zero and place-value decimal system',
        emoji: '⭕',
        color: '#3B82F6',
        keywords: ['zero', 'shunya', 'brahmagupta', 'decimal', 'mathematics', 'number', 'algebra'],
        badgePosition: 'top-right'
      },
      {
        id: 'jantar_mantar',
        name: 'Samrat Yantra Astronomical Sundial',
        description: 'World’s largest stone sundial at Jantar Mantar measuring time to 2 seconds',
        emoji: '☀️',
        color: '#F59E0B',
        keywords: ['sundial', 'jantar', 'mantar', 'jaipur', 'instrument', 'astronomy', 'time'],
        badgePosition: 'bottom-left'
      },
      {
        id: 'chandrayaan_satellite',
        name: 'Chandrayaan & Aditya-L1 Spacecraft',
        description: 'ISRO’s historic lunar and solar exploration missions',
        emoji: '🚀',
        color: '#8B5CF6',
        keywords: ['isro', 'space', 'satellite', 'chandrayaan', 'aditya', 'rocket', 'moon', 'mars'],
        badgePosition: 'bottom-right'
      },
      {
        id: 'ayurveda_sushruta',
        name: 'Sushruta Surgical Instruments',
        description: 'Father of surgery and ancient Ayurvedic healing traditions',
        emoji: '🌿',
        color: '#10B981',
        keywords: ['sushruta', 'surgery', 'ayurveda', 'medicine', 'charaka', 'healing', 'herbs'],
        badgePosition: 'top-left'
      },
      {
        id: 'sri_yantra_geometry',
        name: 'Sacred Sri Yantra Geometry',
        description: 'Nine interlocking triangles embodying advanced geometric principles',
        emoji: '📐',
        color: '#EC4899',
        keywords: ['geometry', 'yantra', 'sulba', 'sutras', 'triangles', 'pi', 'pythagoras'],
        badgePosition: 'top-right'
      }
    ]
  },

  sacred_literature: {
    id: 'sacred_literature',
    name: 'Sacred Books & Literature',
    subtitle: 'Vedas, Upanishads, Puranas & Ancient Manuscript Collections',
    gradientClass: 'from-rose-950/95 via-stone-900/85 to-amber-950/80',
    ambientGlow: 'rgba(244, 63, 94, 0.25)',
    borderTone: 'border-rose-500/40',
    watermarkPattern: 'sacred-manuscript',
    illustrations: [
      {
        id: 'four_vedas',
        name: 'The Four Vedas on Birch Bark',
        description: 'Rig, Sama, Yajur and Atharva Veda hymns preserved in Shruti tradition',
        emoji: '📜',
        color: '#F59E0B',
        keywords: ['veda', 'vedas', 'rigveda', 'samaveda', 'yajurveda', 'atharvaveda', 'hymn', 'mantra'],
        badgePosition: 'top-left'
      },
      {
        id: 'kalidasa_quill',
        name: 'Kalidasa’s Feather Quill & Inkpot',
        description: 'Golden age of Sanskrit poetry: Meghaduta and Abhijnanasakuntalam',
        emoji: '🪶',
        color: '#F43F5E',
        keywords: ['kalidasa', 'quill', 'sanskrit', 'poetry', 'meghaduta', 'drama', 'author'],
        badgePosition: 'top-right'
      },
      {
        id: 'upanishad_scroll',
        name: 'Upanishadic Philosophical Scrolls',
        description: 'Profound spiritual inquiries into Brahman, Atman and universal truth',
        emoji: '🪷',
        color: '#A855F7',
        keywords: ['upanishad', 'philosophy', 'brahman', 'atman', 'nachiketa', 'dialogue'],
        badgePosition: 'bottom-left'
      },
      {
        id: 'nalanda_library',
        name: 'Nalanda Dharmaganja Library',
        description: 'Ancient university library storing hundreds of thousands of manuscripts',
        emoji: '🏛️',
        color: '#EAB308',
        keywords: ['nalanda', 'library', 'manuscript', 'scroll', 'university', 'buddhist', 'monastery'],
        badgePosition: 'bottom-right'
      },
      {
        id: 'purana_codex',
        name: 'The 18 Mahapuranas',
        description: 'Encyclopedic cosmic histories, genealogies and moral teachings',
        emoji: '📖',
        color: '#10B981',
        keywords: ['purana', 'puranas', 'vyasa', 'genealogy', 'story', 'itihasa', 'legend'],
        badgePosition: 'top-left'
      },
      {
        id: 'jain_buddhist_canon',
        name: 'Jain Agamas & Pali Tripitaka',
        description: 'Sacred discourses on Ahimsa, compassion and spiritual liberation',
        emoji: '☸️',
        color: '#06B6D4',
        keywords: ['buddhist', 'jain', 'agama', 'tripitaka', 'pali', 'mahavira', 'buddha', 'ahimsa'],
        badgePosition: 'top-right'
      }
    ]
  },

  modern_history: {
    id: 'modern_history',
    name: 'Modern Indian History & Freedom Struggle',
    subtitle: 'The Inspiring Struggle for Freedom, Swaraj & National Heroes',
    gradientClass: 'from-amber-950/95 via-stone-900/85 to-emerald-950/85',
    ambientGlow: 'rgba(245, 158, 11, 0.25)',
    borderTone: 'border-orange-500/40',
    watermarkPattern: 'tiranga-chakra',
    illustrations: [
      {
        id: 'gandhi_charkha',
        name: 'Mahatma Gandhi’s Charkha',
        description: 'The wooden spinning wheel emblem of self-reliance & Swadeshi',
        emoji: '🧵',
        color: '#F59E0B',
        keywords: ['gandhi', 'charkha', 'swadeshi', 'spinning', 'khadi', 'ahimsa', 'satyagraha', 'dandi'],
        badgePosition: 'top-left'
      },
      {
        id: 'indian_tiranga',
        name: 'The Indian National Flag (Tiranga)',
        description: 'Saffron, white and green with the 24-spoke navy Ashoka Chakra',
        emoji: '🚩',
        color: '#10B981',
        keywords: ['flag', 'tiranga', 'tricolor', 'national', 'chakra', 'independence', 'freedom'],
        badgePosition: 'top-right'
      },
      {
        id: 'rani_lakshmibai',
        name: 'Rani Lakshmibai of Jhansi',
        description: 'The fearless warrior queen who led the 1857 War of Independence',
        emoji: '⚔️',
        color: '#EF4444',
        keywords: ['rani', 'lakshmibai', 'jhansi', '1857', 'warrior', 'rebellion', 'horse'],
        badgePosition: 'bottom-left'
      },
      {
        id: 'netaji_subhas',
        name: 'Netaji Subhas Chandra Bose & INA',
        description: 'Leader of the Azad Hind Fauj who inspired millions with Jai Hind',
        emoji: '🧢',
        color: '#3B82F6',
        keywords: ['subhas', 'bose', 'netaji', 'ina', 'azad', 'hind', 'fauj', 'jai hind'],
        badgePosition: 'bottom-right'
      },
      {
        id: 'bhagat_singh',
        name: 'Bhagat Singh & Inquilab Zindabad',
        description: 'Brave revolutionary who ignited the youth for total liberation',
        emoji: '⭐',
        color: '#EAB308',
        keywords: ['bhagat', 'singh', 'revolutionary', 'inquilab', 'lahore', 'assembly', 'martyr'],
        badgePosition: 'top-left'
      },
      {
        id: 'sardar_patel',
        name: 'Sardar Vallabhbhai Patel (Iron Man)',
        description: 'The unifier of over 560 princely states into one united India',
        emoji: '🇮🇳',
        color: '#EA580C',
        keywords: ['patel', 'sardar', 'iron', 'unity', 'unification', 'states', 'statue'],
        badgePosition: 'top-right'
      }
    ]
  },

  world_history: {
    id: 'world_history',
    name: 'World History & Civilizations',
    subtitle: 'Ancient Egypt, Greece, Rome, the Great Wall & World Milestones',
    gradientClass: 'from-purple-950/95 via-slate-950/85 to-amber-950/75',
    ambientGlow: 'rgba(168, 85, 247, 0.25)',
    borderTone: 'border-purple-500/40',
    watermarkPattern: 'world-astrolabe',
    illustrations: [
      {
        id: 'egyptian_pyramids',
        name: 'Pyramids of Giza & Sphinx',
        description: 'Ancient architectural wonder of the Nile Valley (2500 BCE)',
        emoji: '🔺',
        color: '#F59E0B',
        keywords: ['egypt', 'pyramid', 'giza', 'sphinx', 'pharaoh', 'nile', 'mummy', 'hieroglyph'],
        badgePosition: 'top-left'
      },
      {
        id: 'roman_colosseum',
        name: 'Roman Colosseum & Parthenon',
        description: 'Monumental arches and marble pillars of Greco-Roman civilization',
        emoji: '🏛️',
        color: '#A855F7',
        keywords: ['rome', 'roman', 'colosseum', 'greece', 'greek', 'parthenon', 'athens', 'sparta'],
        badgePosition: 'top-right'
      },
      {
        id: 'great_wall_china',
        name: 'The Great Wall of China',
        description: 'Massive stone defensive fortification spanning thousands of kilometers',
        emoji: '🧱',
        color: '#EAB308',
        keywords: ['china', 'chinese', 'wall', 'silk', 'road', 'dynasty', 'emperor', 'terracotta'],
        badgePosition: 'bottom-left'
      },
      {
        id: 'ancient_astrolabe',
        name: 'Navigational Astrolabe & Compass',
        description: 'Precision astronomical brass disk guiding voyages across uncharted seas',
        emoji: '🧭',
        color: '#06B6D4',
        keywords: ['astrolabe', 'compass', 'voyage', 'discovery', 'map', 'navigation', 'renaissance'],
        badgePosition: 'bottom-right'
      },
      {
        id: 'mesopotamia_cuneiform',
        name: 'Mesopotamian Cuneiform Tablet',
        description: 'First written language recorded on clay tablets in Sumer (3200 BCE)',
        emoji: '🏺',
        color: '#EA580C',
        keywords: ['mesopotamia', 'sumer', 'cuneiform', 'tablet', 'babylon', 'tigris', 'euphrates'],
        badgePosition: 'top-left'
      },
      {
        id: 'leonardo_inventions',
        name: 'Renaissance Flying Machine',
        description: 'Leonardo da Vinci’s visionary sketches of science, art and discovery',
        emoji: '📜',
        color: '#10B981',
        keywords: ['renaissance', 'invention', 'discovery', 'leonardo', 'science', 'gutenberg', 'printing'],
        badgePosition: 'top-right'
      }
    ]
  },

  general_knowledge: {
    id: 'general_knowledge',
    name: 'Indian Constitution & General Knowledge',
    subtitle: 'Parliament, Constitution, State Symbols & National Institutions',
    gradientClass: 'from-blue-950/95 via-slate-900/85 to-amber-950/75',
    ambientGlow: 'rgba(59, 130, 246, 0.25)',
    borderTone: 'border-blue-500/40',
    watermarkPattern: 'constitution-emblem',
    illustrations: [
      {
        id: 'constitution_book',
        name: 'The Constitution of India',
        description: 'Illuminated original manuscript framed with artwork by Nandalal Bose',
        emoji: '📖',
        color: '#F59E0B',
        keywords: ['constitution', 'ambedkar', 'preamble', 'article', 'amendment', 'rights', 'duties'],
        badgePosition: 'top-left'
      },
      {
        id: 'parliament_house',
        name: 'Parliament of India (Sansad Bhavan)',
        description: 'The supreme legislative body and temple of Indian democracy',
        emoji: '🏛️',
        color: '#3B82F6',
        keywords: ['parliament', 'sansad', 'lok sabha', 'rajya sabha', 'president', 'democracy'],
        badgePosition: 'top-right'
      },
      {
        id: 'state_emblem',
        name: 'Ashoka Stambh State Emblem',
        description: 'Four lions standing back-to-back with the motto Satyameva Jayate',
        emoji: '🦁',
        color: '#EAB308',
        keywords: ['emblem', 'stambh', 'satyameva', 'jayate', 'lion', 'capital', 'seal'],
        badgePosition: 'bottom-left'
      },
      {
        id: 'india_map',
        name: 'Embossed Map of India',
        description: 'The subcontinent from the snowy Himalayas to Kanyakumari',
        emoji: '🗺️',
        color: '#10B981',
        keywords: ['map', 'geography', 'state', 'capital', 'river', 'himalayas', 'borders', 'territory'],
        badgePosition: 'bottom-right'
      },
      {
        id: 'scales_justice',
        name: 'Supreme Court & Scales of Justice',
        description: 'The guardian of fundamental rights and constitutional rule of law',
        emoji: '⚖️',
        color: '#A855F7',
        keywords: ['justice', 'court', 'supreme', 'law', 'scales', 'judge', 'judiciary'],
        badgePosition: 'top-left'
      },
      {
        id: 'national_symbols',
        name: 'Royal Bengal Tiger & Sacred Lotus',
        description: 'National animal and national flower celebrating India’s biodiversity',
        emoji: '🪷',
        color: '#EC4899',
        keywords: ['tiger', 'lotus', 'banyan', 'national', 'symbol', 'heritage', 'animal', 'flower'],
        badgePosition: 'top-right'
      }
    ]
  }
};

// Category Resolver Helper
export function resolveCategoryTheme(categoryId?: string, subCategory?: string, questionText?: string): {
  theme: CategoryTheme;
  matchedIllustration?: TopicIllustration;
} {
  let matchedKey = 'general_knowledge';

  const cat = (categoryId || '').toLowerCase();
  const sub = (subCategory || '').toLowerCase();

  if (cat.includes('ramayana') || sub.includes('ramayana')) {
    matchedKey = 'ramayana';
  } else if (cat.includes('mahabharata') || sub.includes('mahabharata')) {
    matchedKey = 'mahabharata';
  } else if (sub.includes('freedom struggle') || sub.includes('independence') || cat.includes('freedom')) {
    matchedKey = 'modern_history';
  } else if (sub.includes('world history') || cat.includes('world')) {
    matchedKey = 'world_history';
  } else if (sub.includes('constitution') || cat.includes('constitution')) {
    matchedKey = 'general_knowledge';
  } else if (cat.includes('science') || sub.includes('science') || sub.includes('math') || sub.includes('astronomy')) {
    matchedKey = 'science_math';
  } else if (cat.includes('culture') || sub.includes('dance') || sub.includes('festival') || sub.includes('monument')) {
    matchedKey = 'culture_heritage';
  } else if (cat.includes('sacred') || sub.includes('veda') || sub.includes('gita')) {
    matchedKey = 'sacred_literature';
  } else if (cat.includes('history') || sub.includes('indus') || sub.includes('maurya') || sub.includes('gupta')) {
    matchedKey = 'indian_history';
  }

  const theme = CATEGORY_THEMES[matchedKey] || CATEGORY_THEMES['general_knowledge'];

  // Check if current question text specifically matches any illustration keyword
  let matchedIllustration: TopicIllustration | undefined = undefined;
  if (questionText) {
    const qLower = questionText.toLowerCase();
    matchedIllustration = theme.illustrations.find(ill =>
      ill.keywords.some(kw => qLower.includes(kw.toLowerCase()))
    );
  }

  // If no question text match, pick the first illustration
  if (!matchedIllustration && theme.illustrations.length > 0) {
    matchedIllustration = theme.illustrations[0];
  }

  return { theme, matchedIllustration };
}
