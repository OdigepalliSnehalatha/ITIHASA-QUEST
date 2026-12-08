// ITIHASA QUEST — Category Visual Assets & Background Service
// Strictly separates each of the 11 categories with:
//   1. 7 dedicated static opening scene images for the Category Opening Screen slideshow
//   2. 1 permanent panoramic 3D background for the Level Map Screen & Score / Level Complete Screen
// Never shares images between categories. Never changes level map background between levels.

export interface OpeningScene {
  image: string;
  title: string;
  subtitle: string;
}

export interface CategoryVisualConfig {
  id: string;
  openingScenes: OpeningScene[];
  panoramaImage: string;
  gradientClass: string;
  dominantColor: string;
}

class ThemeBackgroundService {
  private categoryVisuals: Record<string, CategoryVisualConfig> = {
    ramayana: {
      id: 'ramayana',
      panoramaImage: '/assets/categories/ramayana/level_map_panorama.webp',
      gradientClass: 'from-amber-950 via-orange-950 to-stone-950',
      dominantColor: '#F59E0B',
      openingScenes: [
        {
          image: '/assets/categories/ramayana/opening_01.webp',
          title: 'Ayodhya Kingdom',
          subtitle: 'Grand palace courtyards, temple towers and Sarayu river ghats'
        },
        {
          image: '/assets/categories/ramayana/opening_02.webp',
          title: 'Journey Through Dandaka Forest',
          subtitle: 'Rama, Sita and Lakshmana walking the peaceful sacred woods'
        },
        {
          image: '/assets/categories/ramayana/opening_03.webp',
          title: 'Panchavati Hermitage',
          subtitle: 'Tranquil hermitage along the sacred Godavari river'
        },
        {
          image: '/assets/categories/ramayana/opening_04.webp',
          title: "Hanuman's Ocean Leap",
          subtitle: 'Crossing the vast ocean toward the distant golden horizon'
        },
        {
          image: '/assets/categories/ramayana/opening_05.webp',
          title: 'Rama Setu',
          subtitle: 'The floating stone bridge spanning the southern ocean toward Lanka'
        },
        {
          image: '/assets/categories/ramayana/opening_06.webp',
          title: 'Golden Lanka',
          subtitle: 'Magnificent golden citadel, soaring towers and fortified walls'
        },
        {
          image: '/assets/categories/ramayana/opening_07.webp',
          title: 'Return & Pattabhishekam',
          subtitle: 'Festive lamps, flowers and royal coronation in Ayodhya'
        }
      ]
    },
    mahabharata: {
      id: 'mahabharata',
      panoramaImage: '/assets/categories/mahabharata/level_map_panorama.webp',
      gradientClass: 'from-indigo-950 via-blue-950 to-stone-950',
      dominantColor: '#6366F1',
      openingScenes: [
        {
          image: '/assets/categories/mahabharata/opening_01.webp',
          title: 'Hastinapur Capital',
          subtitle: 'Ancient royal capital with palace halls, riverbank and grand gates'
        },
        {
          image: '/assets/categories/mahabharata/opening_02.webp',
          title: 'Indraprastha Palace',
          subtitle: 'Magnificent planned city with ornate palace architecture and gardens'
        },
        {
          image: '/assets/categories/mahabharata/opening_03.webp',
          title: 'Pandavas in Exile',
          subtitle: 'Quiet forest path, hermitage and Himalayan foothill camp'
        },
        {
          image: '/assets/categories/mahabharata/opening_04.webp',
          title: "Draupadi's Swayamvara",
          subtitle: 'Grand royal assembly hall with carved pillars and ceremonial target'
        },
        {
          image: '/assets/categories/mahabharata/opening_05.webp',
          title: "Krishna & Arjuna's Chariot",
          subtitle: 'Divine chariot and white steeds beneath the vast Kurukshetra dawn'
        },
        {
          image: '/assets/categories/mahabharata/opening_06.webp',
          title: 'Plains of Kurukshetra',
          subtitle: 'Epic horizon with royal banners and chariots arrayed at sunrise'
        },
        {
          image: '/assets/categories/mahabharata/opening_07.webp',
          title: "Pandavas' Return",
          subtitle: 'Restoration of dharma and illumination of the royal hall'
        }
      ]
    },
    ancient_history: {
      id: 'ancient_history',
      panoramaImage: '/assets/categories/ancient_history/level_map_panorama.webp',
      gradientClass: 'from-yellow-950 via-amber-950 to-stone-950',
      dominantColor: '#D97706',
      openingScenes: [
        {
          image: '/assets/categories/ancient_history/opening_01.webp',
          title: 'Indus Valley City',
          subtitle: 'Harappan-style planned brick streets and ancient urban citadel'
        },
        {
          image: '/assets/categories/ancient_history/opening_02.webp',
          title: 'Mohenjo-daro Great Bath',
          subtitle: 'Iconic brick-lined sacred pool and archaeological structures'
        },
        {
          image: '/assets/categories/ancient_history/opening_03.webp',
          title: 'Harappan Trade & Craft',
          subtitle: 'Ancient marketplace of terracotta pottery, stone seals and carts'
        },
        {
          image: '/assets/categories/ancient_history/opening_04.webp',
          title: 'Mauryan Pataliputra',
          subtitle: 'Grand pillared capital and palace complex of ancient Magadha'
        },
        {
          image: '/assets/categories/ancient_history/opening_05.webp',
          title: 'Ashoka Pillar',
          subtitle: 'Polished sandstone pillar crowned with the four-lion capital'
        },
        {
          image: '/assets/categories/ancient_history/opening_06.webp',
          title: 'Gupta-Era Learning',
          subtitle: 'Classical scholars, astronomical manuscripts and golden-age science'
        },
        {
          image: '/assets/categories/ancient_history/opening_07.webp',
          title: 'Nalanda Mahavihara',
          subtitle: 'Monumental ancient university monasteries, stupas and libraries'
        }
      ]
    },
    medieval_history: {
      id: 'medieval_history',
      panoramaImage: '/assets/categories/medieval_history/level_map_panorama.webp',
      gradientClass: 'from-stone-900 via-amber-950 to-stone-950',
      dominantColor: '#EA580C',
      openingScenes: [
        {
          image: '/assets/categories/medieval_history/opening_01.webp',
          title: 'Vijayanagara & Hampi',
          subtitle: 'Bazaar street, iconic stone chariot and monumental temple towers'
        },
        {
          image: '/assets/categories/medieval_history/opening_02.webp',
          title: 'Medieval Royal Court',
          subtitle: 'Carved stone arches, fine textiles and regal court architecture'
        },
        {
          image: '/assets/categories/medieval_history/opening_03.webp',
          title: 'Red Sandstone Citadels',
          subtitle: 'Grand fort walls, jali balconies and symmetrical palace gardens'
        },
        {
          image: '/assets/categories/medieval_history/opening_04.webp',
          title: 'Agra Monumental Heritage',
          subtitle: 'Marble domes, arched pavilions and serene reflecting gardens'
        },
        {
          image: '/assets/categories/medieval_history/opening_05.webp',
          title: 'Rajput Hill Forts',
          subtitle: 'Towering golden fortresses overlooking the Aravalli hills'
        },
        {
          image: '/assets/categories/medieval_history/opening_06.webp',
          title: 'Maratha Mountain Forts',
          subtitle: 'Rugged Sahyadri ridge fortifications rising above misty valleys'
        },
        {
          image: '/assets/categories/medieval_history/opening_07.webp',
          title: 'Medieval Temple Sculpture',
          subtitle: 'Intricate stone carvings, mandapas and towering shikharas'
        }
      ]
    },
    modern_history: {
      id: 'modern_history',
      panoramaImage: '/assets/categories/modern_history/level_map_panorama.webp',
      gradientClass: 'from-slate-900 via-indigo-950 to-stone-950',
      dominantColor: '#0284C7',
      openingScenes: [
        {
          image: '/assets/categories/modern_history/opening_01.webp',
          title: 'Historic City Streets',
          subtitle: '19th-century stone architecture, verandas and horse-drawn carriages'
        },
        {
          image: '/assets/categories/modern_history/opening_02.webp',
          title: 'Heritage Railway Station',
          subtitle: 'Early railway terminal arches and vintage steam locomotive'
        },
        {
          image: '/assets/categories/modern_history/opening_03.webp',
          title: 'Public Awakening',
          subtitle: 'Peaceful civic gatherings in historic sunlit town squares'
        },
        {
          image: '/assets/categories/modern_history/opening_04.webp',
          title: 'Historic Assembly Hall',
          subtitle: 'Dignified legislative chamber with carved wooden desks and galleries'
        },
        {
          image: '/assets/categories/modern_history/opening_05.webp',
          title: 'Coastal Salt March',
          subtitle: 'Peaceful march along the sunlit coastal road in handspun khadi'
        },
        {
          image: '/assets/categories/modern_history/opening_06.webp',
          title: 'Independence Celebration',
          subtitle: 'Joyful 1947 celebration beneath the raised Indian tricolour'
        },
        {
          image: '/assets/categories/modern_history/opening_07.webp',
          title: 'Early Modern Education',
          subtitle: 'Historic classrooms, printing presses and national awakening'
        }
      ]
    },
    freedom_fighters: {
      id: 'freedom_fighters',
      panoramaImage: '/assets/categories/freedom_fighters/level_map_panorama.webp',
      gradientClass: 'from-orange-950 via-stone-950 to-emerald-950',
      dominantColor: '#10B981',
      openingScenes: [
        {
          image: '/assets/categories/freedom_fighters/opening_01.webp',
          title: 'Peaceful Mass March',
          subtitle: 'United citizens walking in non-violent solidarity'
        },
        {
          image: '/assets/categories/freedom_fighters/opening_02.webp',
          title: 'Historic Strategy Council',
          subtitle: 'Freedom leaders planning India’s path to sovereignty'
        },
        {
          image: '/assets/categories/freedom_fighters/opening_03.webp',
          title: 'Salt March Coastline',
          subtitle: 'Sunrise procession along the Arabian Sea shore'
        },
        {
          image: '/assets/categories/freedom_fighters/opening_04.webp',
          title: "Scholar's Study Room",
          subtitle: 'Lamp-lit library of books and writings that inspired a nation'
        },
        {
          image: '/assets/categories/freedom_fighters/opening_05.webp',
          title: 'Women of the Movement',
          subtitle: 'Courageous women leaders advancing the peaceful freedom struggle'
        },
        {
          image: '/assets/categories/freedom_fighters/opening_06.webp',
          title: 'Sacrifice Memorial Courtyard',
          subtitle: 'Solemn stone arches honoring courage and perseverance'
        },
        {
          image: '/assets/categories/freedom_fighters/opening_07.webp',
          title: 'Flag Hoisting Triumph',
          subtitle: 'The tricolour raised high above historic ramparts'
        }
      ]
    },
    culture_heritage: {
      id: 'culture_heritage',
      panoramaImage: '/assets/categories/culture_heritage/level_map_panorama.webp',
      gradientClass: 'from-purple-950 via-pink-950 to-stone-950',
      dominantColor: '#14B8A6',
      openingScenes: [
        {
          image: '/assets/categories/culture_heritage/opening_01.webp',
          title: 'Temple Architecture',
          subtitle: 'Soaring carved gopurams and ornate stone shikharas'
        },
        {
          image: '/assets/categories/culture_heritage/opening_02.webp',
          title: 'Classical Dance Traditions',
          subtitle: 'Bharatanatyam artistry illuminated by glowing temple lamps'
        },
        {
          image: '/assets/categories/culture_heritage/opening_03.webp',
          title: 'Festival of Lights',
          subtitle: 'Glowing earthen diyas and vibrant rangoli patterns'
        },
        {
          image: '/assets/categories/culture_heritage/opening_04.webp',
          title: 'Traditional Crafts',
          subtitle: 'Master artisans shaping pottery, handloom silk and woodwork'
        },
        {
          image: '/assets/categories/culture_heritage/opening_05.webp',
          title: 'Classical Indian Music',
          subtitle: 'Sacred melodies of veena, sitar, flute, tabla and mridangam'
        },
        {
          image: '/assets/categories/culture_heritage/opening_06.webp',
          title: 'Regional Celebrations',
          subtitle: 'Colourful cultural festivals and rich regional heritage'
        },
        {
          image: '/assets/categories/culture_heritage/opening_07.webp',
          title: 'Monuments & Stepwells',
          subtitle: 'Geometric stone stepwells descending to serene water'
        }
      ]
    },
    science_math: {
      id: 'science_math',
      panoramaImage: '/assets/categories/science_math/level_map_panorama.webp',
      gradientClass: 'from-cyan-950 via-blue-950 to-stone-950',
      dominantColor: '#06B6D4',
      openingScenes: [
        {
          image: '/assets/categories/science_math/opening_01.webp',
          title: 'Ancient Observatory',
          subtitle: 'Monumental stone sundials and sighting arches under the night sky'
        },
        {
          image: '/assets/categories/science_math/opening_02.webp',
          title: 'Aryabhata Manuscript Study',
          subtitle: 'Astronomical calculations, palm-leaf charts and brass armillary sphere'
        },
        {
          image: '/assets/categories/science_math/opening_03.webp',
          title: 'Geometry & Mathematics',
          subtitle: 'Sacred geometric treatises, zero notation and precision tools'
        },
        {
          image: '/assets/categories/science_math/opening_04.webp',
          title: 'Astronomical Instruments',
          subtitle: 'Polished brass astrolabes and celestial sighting rings'
        },
        {
          image: '/assets/categories/science_math/opening_05.webp',
          title: 'Traditional Metallurgy',
          subtitle: 'Ancient smelting mastery and rust-resistant iron craftsmanship'
        },
        {
          image: '/assets/categories/science_math/opening_06.webp',
          title: 'Botanical & Medical Lore',
          subtitle: 'Traditional herbs, copper vessels and scholarly healing texts'
        },
        {
          image: '/assets/categories/science_math/opening_07.webp',
          title: 'Nalanda Scholars',
          subtitle: 'Mathematicians and astronomers debating beneath brick porticoes'
        }
      ]
    },
    sacred_literature: {
      id: 'sacred_literature',
      panoramaImage: '/assets/categories/sacred_literature/level_map_panorama.webp',
      gradientClass: 'from-amber-950 via-yellow-950 to-stone-950',
      dominantColor: '#F43F5E',
      openingScenes: [
        {
          image: '/assets/categories/sacred_literature/opening_01.webp',
          title: 'Vedic Manuscripts',
          subtitle: 'Palm-leaf folios bound in crimson silk beside a brass lamp'
        },
        {
          image: '/assets/categories/sacred_literature/opening_02.webp',
          title: 'Ancient Manuscript Library',
          subtitle: 'Towering carved wooden shelves of timeless literary archives'
        },
        {
          image: '/assets/categories/sacred_literature/opening_03.webp',
          title: 'Ramayana Folio Art',
          subtitle: 'Illustrated epic manuscript preserved with reverence'
        },
        {
          image: '/assets/categories/sacred_literature/opening_04.webp',
          title: 'Mahabharata Archive',
          subtitle: 'Scholarly writing desk with gold-edged epic volumes'
        },
        {
          image: '/assets/categories/sacred_literature/opening_05.webp',
          title: 'Classical Literature Study',
          subtitle: 'Quiet courtyard scholarship beneath blossoming Ashoka trees'
        },
        {
          image: '/assets/categories/sacred_literature/opening_06.webp',
          title: 'Gurukula Sanskrit Learning',
          subtitle: 'Teacher and students reciting verses in an open pillared hall'
        },
        {
          image: '/assets/categories/sacred_literature/opening_07.webp',
          title: 'Manuscript Preservation',
          subtitle: 'Sacred conservation room safeguarding centuries of wisdom'
        }
      ]
    },
    world_history: {
      id: 'world_history',
      panoramaImage: '/assets/categories/world_history/level_map_panorama.webp',
      gradientClass: 'from-blue-950 via-slate-950 to-stone-950',
      dominantColor: '#A855F7',
      openingScenes: [
        {
          image: '/assets/categories/world_history/opening_01.webp',
          title: 'Ancient Egypt',
          subtitle: 'Great Pyramids of Giza rising beside the sunlit Nile'
        },
        {
          image: '/assets/categories/world_history/opening_02.webp',
          title: 'Ancient Greece',
          subtitle: 'Marble Parthenon, classical agora and Aegean horizon'
        },
        {
          image: '/assets/categories/world_history/opening_03.webp',
          title: 'Ancient Rome',
          subtitle: 'Triumphal arches, Forum columns and the Colosseum'
        },
        {
          image: '/assets/categories/world_history/opening_04.webp',
          title: 'Ancient China',
          subtitle: 'Great Wall winding across misty mountain ridges at dawn'
        },
        {
          image: '/assets/categories/world_history/opening_05.webp',
          title: 'Mesopotamia',
          subtitle: 'Monumental stepped Ziggurat beside the Tigris and Euphrates'
        },
        {
          image: '/assets/categories/world_history/opening_06.webp',
          title: 'Mesoamerican Civilization',
          subtitle: 'Stepped stone pyramid surrounded by emerald rainforest plazas'
        },
        {
          image: '/assets/categories/world_history/opening_07.webp',
          title: 'Medieval World',
          subtitle: 'Cobbled castle towns, market squares and historic stone bridges'
        }
      ]
    },
    general_knowledge: {
      id: 'general_knowledge',
      panoramaImage: '/assets/categories/general_knowledge/level_map_panorama.webp',
      gradientClass: 'from-emerald-950 via-teal-950 to-stone-950',
      dominantColor: '#3B82F6',
      openingScenes: [
        {
          image: '/assets/categories/general_knowledge/opening_01.webp',
          title: 'Constitution of India',
          subtitle: 'Sacred volume of India’s Constitution beside the Sarnath Emblem'
        },
        {
          image: '/assets/categories/general_knowledge/opening_02.webp',
          title: 'Parliament of India',
          subtitle: 'Colonnaded heritage Sansad Bhavan complex in golden light'
        },
        {
          image: '/assets/categories/general_knowledge/opening_03.webp',
          title: 'Supreme Court of India',
          subtitle: 'Classical dome and pillared portico of constitutional justice'
        },
        {
          image: '/assets/categories/general_knowledge/opening_04.webp',
          title: 'Democratic Participation',
          subtitle: 'Orderly civic polling courtyard upholding universal suffrage'
        },
        {
          image: '/assets/categories/general_knowledge/opening_05.webp',
          title: 'National Symbols',
          subtitle: 'Indian tricolour, four-lion emblem, lotus and national heritage'
        },
        {
          image: '/assets/categories/general_knowledge/opening_06.webp',
          title: 'Geography of Bharat',
          subtitle: 'Himalayan peaks, fertile river plains and coastal shores'
        },
        {
          image: '/assets/categories/general_knowledge/opening_07.webp',
          title: 'Heritage Landmarks',
          subtitle: 'Timeless monuments celebrating India’s unity in diversity'
        }
      ]
    }
  };

  /**
   * Returns all 7 opening scenes for a given category's Opening Screen slideshow.
   */
  public getOpeningScenes(themeId: string): OpeningScene[] {
    return this.categoryVisuals[themeId]?.openingScenes || [];
  }

  /**
   * Returns the ONE permanent static panoramic background for a category's
   * Level Map, Quiz Screen, and Score / Level Complete Screen.
   * Never changes per level number.
   */
  public getLevelMapPanorama(themeId: string): string | null {
    return this.categoryVisuals[themeId]?.panoramaImage || null;
  }

  /**
   * Backwards-compatible helper: ALWAYS returns the single static panoramic
   * background for the category regardless of levelNumber.
   */
  public getThemeBackground(themeId: string, _levelNumber?: number): string | null {
    return this.getLevelMapPanorama(themeId);
  }

  public getGradient(themeId: string): string {
    return this.categoryVisuals[themeId]?.gradientClass || 'from-stone-950 to-black';
  }

  public getDominantColor(themeId: string): string {
    return this.categoryVisuals[themeId]?.dominantColor || '#F59E0B';
  }
}

export const themeBackgroundService = new ThemeBackgroundService();
