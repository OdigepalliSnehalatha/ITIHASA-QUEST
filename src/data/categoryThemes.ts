// Comprehensive Category Theme & Illustration Registry for ITIHASA QUEST
// Authentically communicates the 11 major themes using realistic, relevant historical motifs.
// No unrelated animals or generic filler images!

export interface TopicIllustration {
  id: string;
  name: string;
  description: string;
  emoji: string;
  color: string;
  keywords: string[];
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
    subtitle: 'Epic of Dharma, Sri Rama & the Journey to Lanka',
    gradientClass: 'from-amber-950/95 via-orange-950/90 to-red-950/90',
    ambientGlow: 'rgba(245, 158, 11, 0.3)',
    borderTone: 'border-amber-500/50',
    watermarkPattern: 'ramayana-shikhara',
    illustrations: [
      {
        id: 'kodanda_bow',
        name: 'Kodanda Bow & Sacred Arrow',
        description: 'Celestial bow of Sri Rama, symbol of truth and righteousness',
        emoji: '🏹',
        color: '#F59E0B',
        keywords: ['rama', 'bow', 'arrow', 'kodanda', 'dhanush', 'swayamvar', 'dharma']
      },
      {
        id: 'ayodhya_palace',
        name: 'Grand Gateway of Ayodhya',
        description: 'Royal palace architecture of the sacred Kosala capital',
        emoji: '🏰',
        color: '#FBBF24',
        keywords: ['ayodhya', 'dasharatha', 'palace', 'kosala', 'sarayu', 'gateway']
      },
      {
        id: 'panchavati_forest',
        name: 'Panchavati Sacred Hermitage',
        description: 'Hermitage on the banks of the sacred Godavari river',
        emoji: '🌴',
        color: '#10B981',
        keywords: ['panchavati', 'forest', 'godavari', 'sita', 'lakshmana', 'cottage']
      },
      {
        id: 'rama_setu',
        name: 'Rama Setu Oceanic Bridge',
        description: 'Floating stones across the southern ocean engineered by Nala & Nila',
        emoji: '🌊',
        color: '#06B6D4',
        keywords: ['setu', 'bridge', 'ocean', 'sea', 'lanka', 'floating', 'stone', 'vanara']
      },
      {
        id: 'golden_lanka',
        name: 'Golden Citadel of Lanka',
        description: 'Magnificent golden architecture in the southern sea',
        emoji: '👑',
        color: '#EAB308',
        keywords: ['lanka', 'ravana', 'citadel', 'triumph', 'vibheeshana', 'mandodari']
      }
    ]
  },

  mahabharata: {
    id: 'mahabharata',
    name: 'Mahabharata',
    subtitle: 'Kurukshetra Battlefield, Krishna’s Chariot & Bhagavad Gita',
    gradientClass: 'from-indigo-950/95 via-blue-950/90 to-amber-950/85',
    ambientGlow: 'rgba(99, 102, 241, 0.3)',
    borderTone: 'border-indigo-500/50',
    watermarkPattern: 'mahabharata-chakra',
    illustrations: [
      {
        id: 'arjuna_chariot',
        name: 'Divine War Chariot of Krishna & Arjuna',
        description: 'Partha-sarathi Krishna steering the golden chariot on Kurukshetra',
        emoji: '🛞',
        color: '#F59E0B',
        keywords: ['chariot', 'krishna', 'arjuna', 'sarathi', 'kurukshetra', 'war', 'horses']
      },
      {
        id: 'sudarshana_chakra',
        name: 'Sudarshana Divine Discus',
        description: 'Supreme spinning chakra of Bhagavan Sri Krishna upholding cosmic order',
        emoji: '☸️',
        color: '#3B82F6',
        keywords: ['chakra', 'sudarshana', 'krishna', 'vasudeva', 'discus', 'dharma']
      },
      {
        id: 'gandiva_bow',
        name: 'Gandiva Bow of Arjuna',
        description: 'Celestial indestructible bow wielded by the third Pandava',
        emoji: '🏹',
        color: '#8B5CF6',
        keywords: ['gandiva', 'pandavas', 'bow', 'arrows', 'quiver', 'archer']
      },
      {
        id: 'bhagavad_gita',
        name: 'Bhagavad Gita Battlefield Manuscript',
        description: 'The 700 verses of timeless universal wisdom spoken to Arjuna',
        emoji: '📜',
        color: '#FBBF24',
        keywords: ['gita', 'bhagavad', 'verse', 'dharma', 'karma', 'yoga', 'wisdom']
      },
      {
        id: 'kurukshetra_standard',
        name: 'Royal Standards & Banners of Kurukshetra',
        description: 'Banners of the Pandavas and Kauravas at the dawn of battle',
        emoji: '🚩',
        color: '#EF4444',
        keywords: ['conch', 'banner', 'standard', 'kurukshetra', 'bhishma', 'drona', 'karna']
      }
    ]
  },

  ancient_history: {
    id: 'ancient_history',
    name: 'Ancient Indian History',
    subtitle: 'Indus Valley, Vedic Age, Mauryan & Gupta Architecture',
    gradientClass: 'from-stone-950/95 via-amber-950/90 to-stone-900/90',
    ambientGlow: 'rgba(217, 119, 6, 0.3)',
    borderTone: 'border-amber-600/50',
    watermarkPattern: 'ancient-monolith',
    illustrations: [
      {
        id: 'indus_citadel',
        name: 'Indus Valley Urban Architecture',
        description: 'Baked brick citadels, Great Bath and planned avenues of Mohenjo-daro & Harappa',
        emoji: '🏛️',
        color: '#D97706',
        keywords: ['indus', 'harappa', 'mohenjo', 'brick', 'bath', 'dholavira', 'lothal', 'citadel']
      },
      {
        id: 'ashoka_pillar',
        name: 'Ashoka Lion Capital at Sarnath',
        description: 'Polished Chunar sandstone pillar bearing Ashokan edicts of Dhamma',
        emoji: '🦁',
        color: '#F59E0B',
        keywords: ['ashoka', 'maurya', 'sarnath', 'pillar', 'capital', 'lions', 'edicts', 'chandragupta']
      },
      {
        id: 'nalanda_university',
        name: 'Nalanda Mahavihara University',
        description: 'Ancient global university and Buddhist monastic knowledge center',
        emoji: '🏛️',
        color: '#EAB308',
        keywords: ['nalanda', 'university', 'mahavihara', 'takshashila', 'library', 'monks']
      },
      {
        id: 'gupta_gold_dinar',
        name: 'Gupta Golden Age Coinage',
        description: 'Classical gold coins celebrating the golden era of Indian art and statecraft',
        emoji: '🪙',
        color: '#FBBF24',
        keywords: ['gupta', 'gold', 'coin', 'samudragupta', 'chandragupta', 'dinar', 'golden age']
      }
    ]
  },

  medieval_history: {
    id: 'medieval_history',
    name: 'Medieval Indian History',
    subtitle: 'Chola Navy, Vijayanagara Hampi, Rajput Forts & Maratha Swarajya',
    gradientClass: 'from-orange-950/95 via-red-950/90 to-stone-950/95',
    ambientGlow: 'rgba(234, 88, 12, 0.3)',
    borderTone: 'border-orange-500/50',
    watermarkPattern: 'medieval-fortress',
    illustrations: [
      {
        id: 'rajput_fortress',
        name: 'Hill Forts of Rajasthan',
        description: 'Towering battlements of Chittorgarh, Kumbhalgarh & Mehrangarh',
        emoji: '🏰',
        color: '#EA580C',
        keywords: ['fort', 'chittorgarh', 'kumbhalgarh', 'rajput', 'palace', 'mewar']
      },
      {
        id: 'vijayanagara_chariot',
        name: 'Hampi Stone Chariot',
        description: 'Granite architectural marvel of the Vijayanagara Empire',
        emoji: '🛕',
        color: '#F59E0B',
        keywords: ['hampi', 'vijayanagara', 'chariot', 'temple', 'krishnadevaraya']
      },
      {
        id: 'chhatrapati_shivaji',
        name: 'Raigad Fort & Maratha Swarajya',
        description: 'Seat of Hindavi Swarajya and Chhatrapati Shivaji Maharaj',
        emoji: '⚔️',
        color: '#EF4444',
        keywords: ['shivaji', 'maratha', 'swarajya', 'raigad', 'bhavani', 'sword', 'peshwa']
      },
      {
        id: 'chola_navy',
        name: 'Chola Maritime Flagship',
        description: 'Imperial maritime fleet of Rajendra Chola dominating the Indian Ocean',
        emoji: '⚓',
        color: '#06B6D4',
        keywords: ['chola', 'navy', 'ocean', 'rajendra', 'maritime', 'thanjavur']
      }
    ]
  },

  modern_history: {
    id: 'modern_history',
    name: 'Modern Indian History',
    subtitle: '1857 First War, Social Renaissance & Freedom Movement',
    gradientClass: 'from-sky-950/95 via-stone-950/90 to-amber-950/90',
    ambientGlow: 'rgba(2, 132, 199, 0.3)',
    borderTone: 'border-sky-600/50',
    watermarkPattern: 'modern-parchment',
    illustrations: [
      {
        id: 'uprising_1857',
        name: '1857 First War of Independence',
        description: 'The monumental uprising of Indian soldiers and royalty against colonial rule',
        emoji: '⚔️',
        color: '#EF4444',
        keywords: ['1857', 'revolt', 'independence', 'sepoy', 'mangalpande', 'meerut']
      },
      {
        id: 'renaissance_press',
        name: 'Social Renaissance & Press',
        description: 'Awakening of national identity, indigenous printing press and reform',
        emoji: '📖',
        color: '#3B82F6',
        keywords: ['reform', 'renaissance', 'press', 'education', 'rajaram', 'swadeshi']
      },
      {
        id: 'independence_midnight',
        name: 'Tryst with Destiny',
        description: 'Dawn of a free, sovereign India on 15 August 1947',
        emoji: '🇮🇳',
        color: '#10B981',
        keywords: ['independence', 'midnight', 'tryst', 'august', 'freedom', 'nation']
      }
    ]
  },

  freedom_fighters: {
    id: 'freedom_fighters',
    name: 'Indian Freedom Fighters',
    subtitle: 'Mahatma Gandhi, Bhagat Singh, Netaji Bose & Rani Lakshmibai',
    gradientClass: 'from-emerald-950/95 via-amber-950/90 to-stone-950/95',
    ambientGlow: 'rgba(16, 185, 129, 0.3)',
    borderTone: 'border-emerald-500/50',
    watermarkPattern: 'freedom-charkha',
    illustrations: [
      {
        id: 'gandhi_charkha',
        name: 'Mahatma Gandhi’s Charkha',
        description: 'Spinning wheel emblem of Swadeshi self-reliance and non-violence',
        emoji: '🧵',
        color: '#F59E0B',
        keywords: ['gandhi', 'charkha', 'swadeshi', 'khadi', 'ahimsa', 'satyagraha', 'dandi']
      },
      {
        id: 'netaji_ina',
        name: 'Netaji Subhas Chandra Bose & Azad Hind Fauj',
        description: 'Leader of the Indian National Army who gave the call Jai Hind',
        emoji: '🧢',
        color: '#3B82F6',
        keywords: ['subhas', 'bose', 'netaji', 'ina', 'azad', 'hind', 'jai hind']
      },
      {
        id: 'bhagat_singh',
        name: 'Bhagat Singh & Inquilab Zindabad',
        description: 'Courageous revolutionary who inspired the entire nation’s youth',
        emoji: '⭐',
        color: '#EAB308',
        keywords: ['bhagat', 'singh', 'revolutionary', 'inquilab', 'lahore', 'martyr']
      },
      {
        id: 'rani_lakshmibai',
        name: 'Rani Lakshmibai of Jhansi',
        description: 'Fearless warrior queen who fought valiantly for independence',
        emoji: '🐎',
        color: '#EF4444',
        keywords: ['rani', 'lakshmibai', 'jhansi', 'warrior', 'horse', 'sword']
      }
    ]
  },

  culture_heritage: {
    id: 'culture_heritage',
    name: 'Indian Culture & Heritage',
    subtitle: 'Classical Dances, Temple Gopurams, Ragas & Auspicious Festivals',
    gradientClass: 'from-teal-950/95 via-emerald-950/90 to-amber-950/90',
    ambientGlow: 'rgba(20, 184, 166, 0.3)',
    borderTone: 'border-teal-500/50',
    watermarkPattern: 'culture-mandala',
    illustrations: [
      {
        id: 'temple_gopuram',
        name: 'Brihadisvara Dravidian Temple Gopuram',
        description: 'Magnificent granite temple tower preserving ancient architectural shastras',
        emoji: '🛕',
        color: '#FBBF24',
        keywords: ['temple', 'gopuram', 'shikhara', 'architecture', 'thanjavur', 'chola']
      },
      {
        id: 'bharatanatyam',
        name: 'Classical Dance & Ghungroo Bells',
        description: 'Ancient dance-theatre traditions echoing Natya Shastra rhythm',
        emoji: '🩰',
        color: '#EAB308',
        keywords: ['dance', 'bharatanatyam', 'kathak', 'ghungroo', 'bells', 'mudra']
      },
      {
        id: 'saraswati_veena',
        name: 'Classical Veena & Sitar',
        description: 'Sacred string instruments of Carnatic and Hindustani classical ragas',
        emoji: '🪕',
        color: '#EC4899',
        keywords: ['veena', 'sitar', 'music', 'raga', 'tala', 'carnatic', 'hindustani']
      },
      {
        id: 'diwali_diya',
        name: 'Auspicious Deepavali Diya & Rangoli',
        description: 'Sacred oil lamps and colorful geometric floor art celebrating light',
        emoji: '🪔',
        color: '#F59E0B',
        keywords: ['diya', 'rangoli', 'festival', 'diwali', 'lamp', 'light']
      }
    ]
  },

  science_math: {
    id: 'science_math',
    name: 'Indian Science & Mathematics',
    subtitle: 'Aryabhata, Invention of Zero, Sushruta Surgery & ISRO Missions',
    gradientClass: 'from-cyan-950/95 via-blue-950/90 to-slate-950/95',
    ambientGlow: 'rgba(6, 182, 212, 0.3)',
    borderTone: 'border-cyan-500/50',
    watermarkPattern: 'science-astrolabe',
    illustrations: [
      {
        id: 'shunya_zero',
        name: 'The Invention of Zero (Shunya)',
        description: 'Foundational decimal place-value system given by ancient Indian scholars',
        emoji: '⭕',
        color: '#3B82F6',
        keywords: ['zero', 'shunya', 'decimal', 'brahmagupta', 'mathematics', 'number']
      },
      {
        id: 'aryabhata_astrolabe',
        name: 'Aryabhata’s Astronomical Calculations',
        description: 'Ancient calculation of Earth’s rotation, solar year and planetary orbits',
        emoji: '🌐',
        color: '#06B6D4',
        keywords: ['aryabhata', 'astronomy', 'earth', 'rotation', 'planets', 'eclipse']
      },
      {
        id: 'sushruta_samhita',
        name: 'Sushruta Ayurvedic Surgical Yantras',
        description: 'Father of surgery and ancient medical encyclopedia',
        emoji: '🌿',
        color: '#10B981',
        keywords: ['sushruta', 'surgery', 'ayurveda', 'medicine', 'healing', 'charaka']
      },
      {
        id: 'chandrayaan_satellite',
        name: 'Chandrayaan & Aditya-L1 Spacecraft',
        description: 'ISRO’s modern scientific missions exploring the Moon and the Sun',
        emoji: '🚀',
        color: '#8B5CF6',
        keywords: ['isro', 'space', 'satellite', 'chandrayaan', 'aditya', 'rocket', 'moon']
      }
    ]
  },

  sacred_literature: {
    id: 'sacred_literature',
    name: 'Sacred Books & Literature',
    subtitle: 'Four Vedas, Upanishads, Puranas, Kalidasa Classics & Nalanda',
    gradientClass: 'from-rose-950/95 via-stone-900/90 to-amber-950/90',
    ambientGlow: 'rgba(244, 63, 94, 0.3)',
    borderTone: 'border-rose-500/50',
    watermarkPattern: 'sacred-manuscript',
    illustrations: [
      {
        id: 'four_vedas',
        name: 'The Four Vedas on Birch Bark',
        description: 'Rig, Sama, Yajur and Atharva hymns preserved across millennia',
        emoji: '📜',
        color: '#F59E0B',
        keywords: ['veda', 'vedas', 'rigveda', 'samaveda', 'yajurveda', 'atharvaveda', 'hymn']
      },
      {
        id: 'upanishad_scrolls',
        name: 'Upanishadic Philosophical Scrolls',
        description: 'Profound philosophical dialogues on Atman, Brahman and truth',
        emoji: '🪷',
        color: '#A855F7',
        keywords: ['upanishad', 'philosophy', 'atman', 'brahman', 'dialogue']
      },
      {
        id: 'kalidasa_quill',
        name: 'Kalidasa’s Sanskrit Classics',
        description: 'Masterworks of classical literature: Meghaduta and Abhijnanasakuntalam',
        emoji: '🪶',
        color: '#F43F5E',
        keywords: ['kalidasa', 'quill', 'sanskrit', 'poetry', 'meghaduta', 'drama']
      },
      {
        id: 'mahapuranas',
        name: 'The 18 Mahapuranas',
        description: 'Cosmic histories, genealogies and moral wisdom of Maharishi Vyasa',
        emoji: '📖',
        color: '#10B981',
        keywords: ['purana', 'puranas', 'vyasa', 'itihasa', 'legend', 'cosmology']
      }
    ]
  },

  world_history: {
    id: 'world_history',
    name: 'World History & Civilizations',
    subtitle: 'Pyramids of Giza, Greece, Rome, the Great Wall & World Heritage',
    gradientClass: 'from-purple-950/95 via-indigo-950/90 to-slate-950/95',
    ambientGlow: 'rgba(168, 85, 247, 0.3)',
    borderTone: 'border-purple-500/50',
    watermarkPattern: 'world-monument',
    illustrations: [
      {
        id: 'giza_pyramids',
        name: 'Great Pyramids of Giza',
        description: 'Monumental stone architecture of the Nile Valley civilization',
        emoji: '🔺',
        color: '#F59E0B',
        keywords: ['egypt', 'pyramid', 'giza', 'pharaoh', 'nile']
      },
      {
        id: 'roman_colosseum',
        name: 'Roman Colosseum & Parthenon',
        description: 'Monumental arches and marble pillars of classical Greco-Roman civilization',
        emoji: '🏛️',
        color: '#A855F7',
        keywords: ['rome', 'colosseum', 'parthenon', 'greece', 'athens', 'forum']
      },
      {
        id: 'great_wall',
        name: 'The Great Wall of China',
        description: 'Massive stone defensive fortification spanning thousands of kilometers',
        emoji: '🧱',
        color: '#EAB308',
        keywords: ['wall', 'china', 'silk', 'road', 'dynasty']
      },
      {
        id: 'ancient_astrolabe',
        name: 'Navigational Compass & Astrolabe',
        description: 'Brass scientific instruments guiding voyages of discovery',
        emoji: '🧭',
        color: '#06B6D4',
        keywords: ['astrolabe', 'compass', 'voyage', 'map', 'navigation']
      }
    ]
  },

  general_knowledge: {
    id: 'general_knowledge',
    name: 'Indian Constitution & General Knowledge',
    subtitle: 'Dr. B.R. Ambedkar, Constitution Manuscript, Parliament & Symbols',
    gradientClass: 'from-blue-950/95 via-slate-900/90 to-stone-950/95',
    ambientGlow: 'rgba(59, 130, 246, 0.3)',
    borderTone: 'border-blue-500/50',
    watermarkPattern: 'constitution-emblem',
    illustrations: [
      {
        id: 'constitution_book',
        name: 'Constitution of India',
        description: 'Illuminated manuscript drafted by Dr. B.R. Ambedkar framing sovereign democracy',
        emoji: '📖',
        color: '#F59E0B',
        keywords: ['constitution', 'ambedkar', 'preamble', 'article', 'rights', 'duties']
      },
      {
        id: 'parliament_sansad',
        name: 'Parliament of India (Sansad Bhavan)',
        description: 'Supreme democratic legislative institution of the Republic of India',
        emoji: '🏛️',
        color: '#3B82F6',
        keywords: ['parliament', 'sansad', 'lok sabha', 'rajya sabha', 'democracy']
      },
      {
        id: 'lion_capital_emblem',
        name: 'Ashoka Lion Capital State Emblem',
        description: 'Four lions standing back-to-back with the motto Satyameva Jayate',
        emoji: '🦁',
        color: '#EAB308',
        keywords: ['emblem', 'stambh', 'satyameva', 'jayate', 'lion', 'capital']
      },
      {
        id: 'supreme_court_scales',
        name: 'Supreme Court & Scales of Justice',
        description: 'Guardian of constitutional fundamental rights and rule of law',
        emoji: '⚖️',
        color: '#A855F7',
        keywords: ['justice', 'court', 'supreme', 'law', 'scales']
      }
    ]
  }
};

export function resolveCategoryTheme(
  categoryId?: string,
  subCategory?: string,
  questionText?: string
): { theme: CategoryTheme; matchedIllustration?: TopicIllustration } {
  let matchedKey = 'general_knowledge';

  const cat = (categoryId || '').toLowerCase();
  const sub = (subCategory || '').toLowerCase();

  if (cat.includes('ramayana') || sub.includes('ramayana')) {
    matchedKey = 'ramayana';
  } else if (cat.includes('mahabharata') || sub.includes('mahabharata')) {
    matchedKey = 'mahabharata';
  } else if (cat.includes('freedom') || sub.includes('freedom')) {
    matchedKey = 'freedom_fighters';
  } else if (cat.includes('world') || sub.includes('world')) {
    matchedKey = 'world_history';
  } else if (cat.includes('constitution') || sub.includes('constitution') || cat.includes('general')) {
    matchedKey = 'general_knowledge';
  } else if (cat.includes('science') || sub.includes('science') || sub.includes('math')) {
    matchedKey = 'science_math';
  } else if (cat.includes('culture') || sub.includes('culture') || sub.includes('dance')) {
    matchedKey = 'culture_heritage';
  } else if (cat.includes('sacred') || sub.includes('veda')) {
    matchedKey = 'sacred_literature';
  } else if (cat.includes('medieval') || sub.includes('fort') || sub.includes('maratha')) {
    matchedKey = 'medieval_history';
  } else if (cat.includes('modern') || sub.includes('independence')) {
    matchedKey = 'modern_history';
  } else if (cat.includes('ancient') || cat.includes('history') || sub.includes('indus')) {
    matchedKey = 'ancient_history';
  }

  const theme = CATEGORY_THEMES[matchedKey] || CATEGORY_THEMES['ramayana'];

  let matchedIllustration: TopicIllustration | undefined = undefined;
  if (questionText) {
    const qLower = questionText.toLowerCase();
    matchedIllustration = theme.illustrations.find(ill =>
      ill.keywords.some(kw => qLower.includes(kw.toLowerCase()))
    );
  }

  if (!matchedIllustration && theme.illustrations.length > 0) {
    matchedIllustration = theme.illustrations[0];
  }

  return { theme, matchedIllustration };
}
