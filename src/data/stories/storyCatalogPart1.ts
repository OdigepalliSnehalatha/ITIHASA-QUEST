import { CategoryStoryCollection } from './storyTypes';

const img = (cat: string, idx: number) =>
  `/assets/categories/${cat}/opening_0${((idx - 1) % 7) + 1}.webp`;

export const STORY_COLLECTIONS_PART_1: CategoryStoryCollection[] = [
  // =========================================================================
  // 1. RAMAYANA (10 Chapters)
  // =========================================================================
  {
    categoryId: 'ramayana',
    categoryName: 'Ramayana',
    subtitle: 'Epic of Dharma, Devotion & the Journey of Sri Rama',
    epistemicNote:
      'In Indian epic tradition, the Ramayana (composed in Sanskrit by Maharishi Valmiki and retold in regional classics such as Tulsidas’s Ramcharitmanas and Kamba Ramayanam) conveys timeless ethical philosophy and cultural heritage.',
    chapters: [
      {
        id: 'ram_ch1',
        chapterNumber: 1,
        title: 'The Sacred Capital of Ayodhya & Birth of Sri Rama',
        introduction:
          'Along the shimmering banks of the Sarayu River rose Ayodhya, celebrated in Valmiki’s epic as a city of discipline, prosperity, and truth.',
        paragraphs: [
          'In the Ikshvaku lineage ruled King Dasharatha, known across kingdoms for keeping his sworn word. Though his kingdom flourished with scholars, gardens, and orderly boulevards, the king longed for heirs to sustain dharma.',
          'Guided by Sage Vasishtha, Dasharatha performed the sacred Putrakameshti ceremony at Ayodhya. According to epic tradition, four sons were born to his three queens: Rama to Kausalya, Bharata toKaikeyi, and the twins Lakshmana and Shatrughna to Sumitra.',
          'From childhood, Rama displayed calm wisdom, gentleness toward elders, and natural mastery of archery and scripture. The brothers grew bound by extraordinary affection—especially Lakshmana’s lifelong devotion to Rama, foreshadowing their shared trials.'
        ],
        characters: ['Sri Rama', 'King Dasharatha', 'Queen Kausalya', 'Sage Vasishtha', 'Lakshmana', 'Bharata'],
        mainEvents: ['Prosperous reign of Ayodhya', 'Putrakameshti Yajna', 'Birth of the four princes'],
        importantPlaces: ['Ayodhya', 'Sarayu River', 'Kosala Kingdom'],
        interestingFacts: [
          'Valmiki’s Sanskrit Ramayana comprises nearly 24,000 verses divided into seven Kandas (books).',
          'Bala Kanda inaugurates the epic with Maharishi Valmiki asking Narada Muni who embodies ideal human virtue.'
        ],
        moralOrSignificance: 'True leadership begins with self-restraint, humility, and harmony within the family.',
        illustration: img('ramayana', 1),
        recap: ['Rama was the eldest prince of Ayodhya in the Kosala kingdom.', 'Sage Vasishtha was the royal preceptor of the four princes.', 'Bala Kanda opens the narrative of Valmiki’s epic.']
      },
      {
        id: 'ram_ch2',
        chapterNumber: 2,
        title: 'Training with Vishwamitra & Sita’s Swayamvara at Mithila',
        introduction:
          'Before youthful princes can govern realms, they must test their courage beyond palace walls under wise mentorship.',
        paragraphs: [
          'Sage Vishwamitra arrived in Ayodhya seeking Rama and Lakshmana to protect his forest hermitage Siddhashrama from disruptive forces. Though reluctant to part with his young sons, Dasharatha consented on Vasishtha’s counsel.',
          'Traveling through dense groves, Vishwamitra imparted rare spiritual discipline and mystic mantras—Bala and Atibala—to shield the princes from hunger and fatigue. Protecting the sage’s yajna taught Rama that strength must guard quiet scholars.',
          'Vishwamitra then guided the brothers north to Mithila, ruled by Philosopher-King Janaka. At Janaka’s court rested the monumental Shiva Dhanush (Pinaka). In the royal assembly, Rama calmly lifted and strung the bow until it snapped, winning the hand of Sita.'
        ],
        characters: ['Sri Rama', 'Mata Sita', 'Sage Vishwamitra', 'King Janaka', 'Lakshmana'],
        mainEvents: ['Protection of Siddhashrama', 'Arrival in Mithila', 'Breaking of Shiva Dhanush & Sacred Marriage'],
        importantPlaces: ['Siddhashrama', 'Mithila (Videha)', 'Ganga Basin'],
        interestingFacts: [
          'King Janaka discovered Sita while ploughing a ceremonial furrow—her name literally means "furrow" in Sanskrit.',
          'All four Ayodhya princes married in Mithila: Rama to Sita, Lakshmana to Urmila, Bharata to Mandavi, and Shatrughna to Shrutakirti.'
        ],
        moralOrSignificance: 'Courage wedded to humility fulfills promises without arrogance.',
        illustration: img('ramayana', 1),
        recap: ['Vishwamitra mentored Rama and Lakshmana at Siddhashrama.', 'King Janaka hosted Sita’s Swayamvara in Mithila.', 'Rama strung the mighty Shiva Dhanush with effortless grace.']
      },
      {
        id: 'ram_ch3',
        chapterNumber: 3,
        title: 'The Vow of Exile & Farewell to Ayodhya',
        introduction:
          'On the very morning Ayodhya prepared lanterns for Rama’s coronation, an ancient promise reshaped royal destiny.',
        paragraphs: [
          'Years earlier, Queen Kaikeyi had saved Dasharatha’s life on a battlefield, earning two open boons. Prompted by Manthara’s counsel of fear, Kaikeyi asked that Bharata be crowned king and Rama live fourteen years in the forest.',
          'Bound by satya (truthfulness), Dasharatha could neither break his word nor bear losing Rama. Rather than contest the throne, Rama accepted the exile cheerfully so his father’s pledged word would remain stainless.',
          'Determined to share every hardship, Sita and Lakshmana chose rough bark garments alongside Rama. Later, when grieving Bharata met Rama at Chitrakuta to beg his return, Rama insisted on honoring their father’s vow, giving Bharata his wooden padukas to rule as caretaker from Nandigrama.'
        ],
        characters: ['Sri Rama', 'Mata Sita', 'Lakshmana', 'Bharata', 'Queen Kaikeyi'],
        mainEvents: ['Coronation halted', 'Choice of fourteen-year Vanavasa', 'Bharata’s Paduka devotion at Chitrakuta'],
        importantPlaces: ['Ayodhya Palace', 'Tamasa River', 'Chitrakuta', 'Nandigrama'],
        interestingFacts: [
          'Bharata never sat on Ayodhya’s royal throne during the 14 years; he placed Rama’s padukas upon it and lived like an ascetic.',
          'Ayodhya Kanda examines conflicting duties—statecraft versus personal promises—making it one of literature’s great ethical dramas.'
        ],
        moralOrSignificance: 'Renouncing power to preserve truth and family honor exemplifies selfless duty.',
        illustration: img('ramayana', 2),
        recap: ['Rama accepted fourteen years of forest exile to honor Dasharatha’s vow.', 'Sita and Lakshmana accompanied Rama willingly.', 'Bharata governed as regent from Nandigrama with Rama’s padukas.']
      },
      {
        id: 'ram_ch4',
        chapterNumber: 4,
        title: 'Through Dandakaranya to Tranquil Panchavati',
        introduction:
          'Far south of the Vindhya hills stretched Dandakaranya, a sacred expanse of ancient river valleys and forest ashramas.',
        paragraphs: [
          'Journeying southward for nearly a decade, Rama, Sita, and Lakshmana visited sages such as Atri, Anasuya, Sharabhanga, and Agastya. Across tranquil clearings beside lotus ponds, hermits shared wisdom and sheltered seekers.',
          'At Sage Agastya’s counsel, the trio built a leafy cottage on the banks of the Godavari River at Panchavati—named for its five banyan trees. There they befriended Jatayu, the noble aged vulture king who had been a companion of King Dasharatha.',
          'Life in Panchavati blended simple daily labor with serene reflection beside the rushing Godavari, until Ravana’s sister Shurpanakha disturbed their calm retreat, setting off the tragic conflict of Aranya Kanda.'
        ],
        characters: ['Sri Rama', 'Mata Sita', 'Lakshmana', 'Sage Agastya', 'Jatayu'],
        mainEvents: ['Visit to Sage Agastya’s hermitage', 'Building the cottage at Panchavati', 'Alliance with Jatayu'],
        importantPlaces: ['Dandakaranya Forest', 'Godavari River', 'Panchavati (modern Nashik region)'],
        interestingFacts: [
          'Panchavati along the Godavari remains one of India’s most revered cultural heritage sites.',
          'Sage Agastya presented Rama with divine weapons and cosmic wisdom to face upcoming trials.'
        ],
        moralOrSignificance: 'A peaceful life respects nature and stands ready to protect harmless communities.',
        illustration: img('ramayana', 3),
        recap: ['Panchavati stood beside the sacred Godavari River.', 'Jatayu pledged to watch over Sita and Rama in the forest.', 'Sage Agastya guided the princes deep into southern forests.']
      },
      {
        id: 'ram_ch5',
        chapterNumber: 5,
        title: 'The Golden Deer & Sita’s Abduction',
        introduction:
          'Deception often wears an enchanting disguise; a shimmering illusion broke the stillness of Panchavati.',
        paragraphs: [
          'Seeking vengeance against Rama and Lakshmana, King Ravana of Lanka enlisted Maricha to assume the form of an impossibly luminous golden deer prancing near Panchavati. Drawn by its beauty, Sita requested Rama to capture it alive or bring its radiant pelt.',
          'Sensing trickery, Rama left Sita in Lakshmana’s protection and pursued the speeding deer deep into the woods. When struck, Maricha imitated Rama’s voice crying for help. Though Lakshmana knew Rama was invincible, Sita’s anguish forced him to run to aid his brother.',
          'Approaching in a mendicant’s disguise, Ravana seized Sita into his celestial chariot Pushpaka Vimana. Aged Jatayu bravely intercepted them mid-air, shattering Ravana’s chariot before falling mortally wounded—yet surviving just long enough to tell Rama where Ravana had flown.'
        ],
        characters: ['Mata Sita', 'Ravana', 'Maricha', 'Jatayu', 'Sri Rama', 'Lakshmana'],
        mainEvents: ['Illusion of the Golden Deer', 'Abduction in the Pushpaka Vimana', 'Jatayu’s heroic final stand'],
        importantPlaces: ['Panchavati Clearing', 'Skies above Dandakaranya'],
        interestingFacts: [
          'As she was carried south, Sita dropped bundles of ornaments wrapped in her silk upper garment to leave a trail toward Kishkindha.',
          'In Valmiki’s text, Jatayu is honored by Rama performing his final rites like a loving son.'
        ],
        moralOrSignificance: 'Even against overwhelming odds, standing up for someone in distress defines true nobility.',
        illustration: img('ramayana', 3),
        recap: ['Maricha disguised himself as a golden deer to lure Rama away.', 'Jatayu fought Ravana valiantly and gave Rama crucial clues.', 'Sita dropped ornaments from the air to mark the southward trail.']
      },
      {
        id: 'ram_ch6',
        chapterNumber: 6,
        title: 'Pampa Sarovar, Shabari & Alliance at Kishkindha',
        introduction:
          'In the hour of deepest sorrow, steadfast friendship and quiet devotion lit the path forward.',
        paragraphs: [
          'Following Jatayu’s clue southward, Rama and Lakshmana reached the hermitage of Shabari, an elderly ascetic near Lake Pampa who had waited years to welcome Rama with freshly gathered forest berries.',
          'Moving toward the boulder-strewn hills of Rishyamuka, the brothers met Hanuman—learned counselor and son of Vayu—disguised first as a humble scholar before introducing them to exiled Vanara king Sugriva.',
          'Standing beside sacred fire, Rama and Sugriva forged an enduring pact of friendship. Once Sugriva’s rightful place at Kishkindha was restored, loyal Vanara search parties fanned across all four cardinal directions seeking Sita.'
        ],
        characters: ['Sri Rama', 'Hanuman', 'Sugriva', 'Shabari', 'Jambavan', 'Angada'],
        mainEvents: ['Blessings of Devotee Shabari', 'First meeting of Rama and Hanuman', 'Covenant at Kishkindha'],
        importantPlaces: ['Pampa Sarovar', 'Rishyamuka Hill', 'Kishkindha (Hampi-Tungabhadra region)'],
        interestingFacts: [
          'When Hanuman first spoke, Valmiki notes his Sanskrit diction was so refined that Rama praised him as a master of the Vedas.',
          'Granite boulder landscapes near Hampi in Karnataka are traditionally associated with Kishkindha.'
        ],
        moralOrSignificance: 'Mutual trust and humility transform strangers into lifelong allies.',
        illustration: img('ramayana', 4),
        recap: ['Shabari welcomed Rama near Lake Pampa with pure devotion.', 'Hanuman united Rama and Sugriva on Rishyamuka Hill.', 'Jambavan and Angada helped lead the southern search party.']
      },
      {
        id: 'ram_ch7',
        chapterNumber: 7,
        title: 'Sundara Kanda: Hanuman’s Leap Across the Ocean',
        introduction:
          'At the edge of the foaming southern sea, self-doubt gave way to boundless courage when Jambavan reminded Hanuman of his forgotten strength.',
        paragraphs: [
          'Learning from Jatayu’s brother Sampati that Sita sat captive across the hundred-yojana ocean in Lanka, the southern search party stood daunted by the endless waves. Wise Jambavan awakened Hanuman’s memory of his extraordinary power.',
          'Ascending Mount Mahendragiri, Hanuman leaped across the vast blue ocean. Overcoming trials posed by Mount Mainaka, Surasa, and Simhika, he landed stealthily on Trikuta Mountain as night fell over glowing Lanka.',
          'Searching quietly until dawn, Hanuman discovered Sita beneath the ancient ashoka trees in Ashoka Vatika. Presenting Rama’s signet ring to prove he came as messenger, he received Sita’s Chudamani crest jewel in return before warning Ravana’s court of righteous justice.'
        ],
        characters: ['Hanuman', 'Mata Sita', 'Jambavan', 'Sampati', 'Vibhishana'],
        mainEvents: ['Mount Mahendragiri leap', 'Discovery of Sita in Ashoka Vatika', 'Exchange of the Signet Ring & Chudamani'],
        importantPlaces: ['Mahendragiri', 'Southern Ocean', 'Ashoka Vatika in Lanka'],
        interestingFacts: [
          'Sundara Kanda ("The Beautiful Book") is the fifth book of the Ramayana and the only one centered around Hanuman rather than Rama.',
          'Tradition celebrates Hanuman’s clarity of mind—delivering hope without harming Sita’s captivity situation hastily.'
        ],
        moralOrSignificance: 'Remembering our inner purpose enables us to cross seemingly impossible oceans.',
        illustration: img('ramayana', 4),
        recap: ['Sampati confirmed Sita was held in Lanka.', 'Hanuman leaped from Mahendragiri and found Sita in Ashoka Vatika.', 'Sita entrusted Hanuman with her Chudamani crest-jewel for Rama.']
      },
      {
        id: 'ram_ch8',
        chapterNumber: 8,
        title: 'Engineering Rama Setu Across the Southern Sea',
        introduction:
          'Determined to rescue Sita without abandoning diplomacy, Rama first sought ocean passage and welcomed a noble ally.',
        paragraphs: [
          'Even before battle, Ravana’s younger brother Vibhishana urged him in court to return Sita honorably. Spurned by Ravana, Vibhishana crossed the sea to seek refuge with Rama, who declared unconditional protection for anyone who seeks peace in good faith.',
          'Guided by Sagar, the Ocean Spirit, Rama summoned architects Nala and Nila, sons of celestial craftsman Vishwakarma. With coordinated effort across the shoreline, Vanara builders assembled boulders, reefs, and timber into a five-day causeway.',
          'Spanning across emerald shoals between the southern coast and Lanka, Rama Setu allowed the vast allied host to march toward Trikuta Island in disciplined formation.'
        ],
        characters: ['Sri Rama', 'Vibhishana', 'Nala', 'Nila', 'Sugriva', 'Hanuman'],
        mainEvents: ['Vibhishana seeks refuge with Rama', 'Planning with Ocean Spirit', 'Five-day construction of Rama Setu'],
        importantPlaces: ['Dhanushkodi / Rameswaram Coast', 'Adam’s Bridge (Rama Setu)', 'Lanka Coastline'],
        interestingFacts: [
          'Valmiki’s Yuddha Kanda records engineering details of Nala Setu spanning 100 yojanas width and proportion across five days.',
          'A chain of natural limestone shoals stretches today between Pamban Island in India and Mannar Island in Sri Lanka.'
        ],
        moralOrSignificance: 'Collective teamwork turns bold vision into an enduring bridge across barriers.',
        illustration: img('ramayana', 5),
        recap: ['Vibhishana stood for conscience and joined Rama’s camp.', 'Architects Nala and Nila engineered the stone causeway across the sea.', 'Collective effort built Rama Setu in five days.']
      },
      {
        id: 'ram_ch9',
        chapterNumber: 9,
        title: 'Battle at Golden Lanka & Victory of Dharma',
        introduction:
          'Behind shimmering walls of gold stood a mighty fortress—yet inner pride proved more fragile than stone.',
        paragraphs: [
          'Rama first sent prince Angada as a final peace envoy to Ravana’s court, offering safety to Lanka if Sita were returned respectfully. When Ravana refused every appeal to conscience, Yuddha Kanda’s decisive conflict began.',
          'Across fierce days of struggle, Lakshmana felled mighty warriors, Hanuman flew all the way to the Himalayas to bring healing Sanjeevani herbs from Dronagiri to revive fallen comrades, and Vibhishana stood loyally with truth.',
          'Guided by Sage Agastya’s sacred Aditya Hridayam hymn celebrating inner radiance, Rama unleashed the Brahma Astra upon Ravana’s pride, ending the conflict and honoring Ravana’s final rites with royal dignity.'
        ],
        characters: ['Sri Rama', 'Ravana', 'Lakshmana', 'Hanuman', 'Angada', 'Vibhishana'],
        mainEvents: ['Angada’s peace embassy', 'Bringing the Sanjeevani herb mountain', 'Aditya Hridayam & fall of Ravana'],
        importantPlaces: ['Gates of Lanka', 'Suvela Peak', 'Dronagiri Mountain'],
        interestingFacts: [
          'Even after victory, Rama asked Lakshmana to learn principles of statecraft from a dying Ravana, honoring his scholarship.',
          'Vibhishana was crowned rightful ruler of Lanka before the joyous journey northward.'
        ],
        moralOrSignificance: 'Arrogance blinds great talent, while humility, loyalty, and justice prevail.',
        illustration: img('ramayana', 6),
        recap: ['Hanuman retrieved life-saving Sanjeevani herbs from Dronagiri.', 'Sage Agastya taught Rama the Aditya Hridayam hymn.', 'Dharma triumphed in Lanka and Vibhishana restored fair governance.']
      },
      {
        id: 'ram_ch10',
        chapterNumber: 10,
        title: 'Homecoming & Rama Pattabhishekam in Ayodhya',
        introduction:
          'When the fourteen years ended on an autumn new-moon night, rows of earthen lamps welcomed justice home.',
        paragraphs: [
          'Traveling swiftly north in the Pushpaka Vimana alongside Sita, Lakshmana, Hanuman, Sugriva, and Vibhishana, Rama stopped to greet Guha and Sage Bharadwaja before sending Hanuman ahead so Bharata’s heart might rejoice.',
          'As twilight settled over Ayodhya, citizens illuminated every courtyard, gateway, and rooftop with gleaming clay diyas. Overjoyed brothers embraced beneath flower petals, and Bharata restored the royal sandals and crown.',
          'During Rama Pattabhishekam—his sacred coronation—citizens entered the era remembered as Rama Rajya: governance rooted in fairness, accessible justice, environmental care, and compassion for every creature.'
        ],
        characters: ['Sri Rama', 'Mata Sita', 'Bharata', 'Lakshmana', 'Hanuman', 'Vasishtha'],
        mainEvents: ['Journey north in Pushpaka Vimana', 'Reunion with Bharata', 'Pattabhishekam & Festival of Lights'],
        importantPlaces: ['Nandigrama', 'Ayodhya Coronation Hall', 'Sarayu Ghats'],
        interestingFacts: [
          'Rama’s luminous homecoming on a dark Amavasya night is celebrated across India as Deepavali (Diwali).',
          'Yuddha Kanda closes by celebrating a realm free of injustice, hunger, and fear.'
        ],
        moralOrSignificance: 'True victory brings light, reconciliation, and compassionate service to all citizens.',
        illustration: img('ramayana', 7),
        recap: ['Rama returned to Ayodhya after completing the full 14-year exile.', 'Ayodhya lit rows of earthen lamps in celebration.', 'Pattabhishekam inaugurated an ideal of righteous, welfare-centered rule.']
      }
    ]
  },

  // =========================================================================
  // 2. MAHABHARATA (10 Chapters)
  // =========================================================================
  {
    categoryId: 'mahabharata',
    categoryName: 'Mahabharata',
    subtitle: 'Grand Saga of the Kuru Dynasty & the Bhagavad Gita',
    epistemicNote:
      'Composed in the epic tradition by Maharishi Ved Vyasa, the Mahabharata is the world’s longest epic poem, blending ancestral chronicles, political ethics, and philosophical dialogue including the Bhagavad Gita.',
    chapters: [
      {
        id: 'maha_ch1',
        chapterNumber: 1,
        title: 'Origins of Hastinapura & the Kuru Lineage',
        introduction:
          'Along the fertile plains of the Ganga rose Hastinapura, seat of the ancient Bharata and Kuru dynasties.',
        paragraphs: [
          'Named after King Bharata and later King Kuru, the kingdom flourished under revered elders including Devavrata—celebrated across all realms as Bhishma Pitamaha after his extraordinary vow of lifelong celibacy and loyal service to the throne.',
          'When King Pandu retired to the Himalayan foothills and his elder blind brother Dhritarashtra ruled Hastinapura as regent, two sets of royal cousins emerged: the five Pandavas (Yudhishthira, Bhima, Arjuna, Nakula, Sahadeva) and the hundred Kauravas led by Duryodhana.',
          'Early seeds of envy took root as Duryodhana resented Bhima’s immense strength and Yudhishthira’s calm moral authority—setting the stage for one of literature’s deepest examinations of ambition versus dharma.'
        ],
        characters: ['Bhishma Pitamaha', 'Kunti', 'Pandu', 'Dhritarashtra', 'Yudhishthira', 'Duryodhana'],
        mainEvents: ['Bhishma’s selfless vow', 'Birth of Pandavas and Kauravas', 'Return of the Pandavas to Hastinapura'],
        importantPlaces: ['Hastinapura', 'Ganga Plains', 'Shatashringa Forest'],
        interestingFacts: [
          'Adi Parva introduces the epic through narrator Ugrashrava Sauti at the Naimisharanya forest assembly.',
          'With roughly 100,000 couplets, the Mahabharata contains nearly ten times as many lines as the Iliad and Odyssey combined.'
        ],
        moralOrSignificance: 'Unchecked envy corrodes kinship long before any weapon is drawn.',
        illustration: img('mahabharata', 1),
        recap: ['Bhishma’s vow shaped Kuru succession.', 'The five Pandavas and hundred Kauravas were raised in Hastinapura.', 'Adi Parva chronicles the dynasty’s beginnings.']
      },
      {
        id: 'maha_ch2',
        chapterNumber: 2,
        title: 'Gurukul of Dronacharya & the Royal Arena',
        introduction:
          'Beneath towering sal trees near Hastinapura, young princes learned archery, charioteering, and self-command.',
        paragraphs: [
          'Master strategist Acharya Drona trained the Kuru princes in martial discipline and concentration. When testing his students with a wooden bird perched high on a branch, only Arjuna replied that he saw solely the bird’s eye—demonstrating undivided focus.',
          'Yet pride surfaced at the grand Rangabhoomi tournament. When a gifted young archer named Karna stepped forward to challenge Arjuna, Duryodhana immediately crowned Karna ruler of Anga, forging an unbreakable alliance rooted in loyalty and wounded pride.',
          'Meanwhile, distant forest pupil Ekalavya mastered archery in silent dedication—reminding generations that determination transcends palace walls.'
        ],
        characters: ['Dronacharya', 'Arjuna', 'Karna', 'Duryodhana', 'Bhima', 'Ekalavya'],
        mainEvents: ['The Wooden Bird focus test', 'Ekalavya’s silent devotion', 'Karna’s entrance at the Royal Arena'],
        importantPlaces: ['Drona’s Gurukul', 'Hastinapura Arena (Rangabhoomi)', 'Anga Kingdom'],
        interestingFacts: [
          'Karna carried the epithet "Danaveera" (hero of generosity) throughout the epic for refusing no seeker.',
          'Arjuna practiced archery in pitch darkness so his aim could rely on instinct and ear.'
        ],
        moralOrSignificance: 'Single-pointed concentration achieves mastery, while rivalry untempered by wisdom divides gifted peers.',
        illustration: img('mahabharata', 1),
        recap: ['Arjuna passed Drona’s focus test by seeing only the target’s eye.', 'Duryodhana crowned Karna king of Anga at Rangabhoomi.', 'Self-discipline and concentration defined royal training.']
      },
      {
        id: 'maha_ch3',
        chapterNumber: 3,
        title: 'Escape from Varanavata & Draupadi’s Swayamvara',
        introduction:
          'When conspiracy turned a holiday palace into a trap of wax, vigilance saved the five brothers.',
        paragraphs: [
          'Warned in subtle riddle speech by wise minister Vidura, Yudhishthira noticed that the lacquer mansion (Lakshagriha) at Varanavata smelled faintly of clarified butter and resin. Digging a hidden escape tunnel beneath the house, the Pandavas and Kunti fled unharmed through the night forest.',
          'Disguised as wandering scholars in Panchala, they attended King Drupada’s grand Swayamvara for Princess Draupadi. Contestants had to string a heavy bow and shoot a spinning mechanical fish overhead by gazing only at its reflection in oil below.',
          'As mighty kings faltered, Arjuna stepped calmly forward, pierced the revolving target cleanly, and won Draupadi’s hand—uniting the Pandavas with the powerful Panchala kingdom.'
        ],
        characters: ['Vidura', 'Yudhishthira', 'Arjuna', 'Draupadi', 'King Drupada', 'Kunti'],
        mainEvents: ['Vidura’s warning & Lakshagriha tunnel escape', 'Disguise in Ekachakra', 'Piercing the revolving fish in Panchala'],
        importantPlaces: ['Varanavata', 'Panchala Capital (Kampilya)', 'Ekachakra'],
        interestingFacts: [
          'At Kampilya’s Swayamvara, Sri Krishna and Balarama watched quietly from the royal balcony and recognized Arjuna.',
          'Draupadi was praised throughout the epic for sharp intelligence, scholarship, and courageous speech.'
        ],
        moralOrSignificance: 'Alert observation in danger and poised calm under pressure unlock victory.',
        illustration: img('mahabharata', 4),
        recap: ['Vidura’s coded counsel helped the Pandavas escape the Lakshagriha.', 'Arjuna pierced the rotating ceiling target via its reflection.', 'Panchala became a vital ally of the Pandavas.']
      },
      {
        id: 'maha_ch4',
        chapterNumber: 4,
        title: 'Building Indraprastha & the Splendor of Maya Sabha',
        introduction:
          'Given barren wilderness along the Yamuna River, perseverance turned scorched jungle into an architectural jewel.',
        paragraphs: [
          'Rather than split Hastinapura evenly, Dhritarashtra allotted Khandavaprastha—arid frontier woods—to the Pandavas. With Krishna’s counsel and the engineering brilliance of architect Maya, they transformed it into luminous Indraprastha.',
          'Wide tree-lined avenues, crystal-reflective floors in Maya Sabha, lush lotus gardens, and transparent trade drew envoys from distant realms. Yudhishthira conducted the Rajasuya ceremony, affirming prosperity without tyranny.',
          'Yet watching Maya Sabha’s optical illusions confuse his step during a visit ignited fierce humiliation inside Duryodhana, hastening the fateful invitation to Hastinapura’s gaming hall.'
        ],
        characters: ['Yudhishthira', 'Sri Krishna', 'Maya Danava', 'Draupadi', 'Duryodhana'],
        mainEvents: ['Transformation of Khandavaprastha into Indraprastha', 'Maya Sabha optical halls', 'Rajasuya Yajna'],
        importantPlaces: ['Indraprastha (Yamuna banks)', 'Khandava Woods'],
        interestingFacts: [
          'Maya Sabha was renowned for illusions where crystal floors looked like water ponds and water surfaces resembled solid stone.',
          'Tradition associates ancient Indraprastha with the Old Fort (Purana Qila) mound along the Yamuna in Delhi.'
        ],
        moralOrSignificance: 'Creative effort transforms wasteland into thriving civilization—even when given unfair shares.',
        illustration: img('mahabharata', 2),
        recap: ['Barren Khandavaprastha was transformed into magnificent Indraprastha.', 'Architect Maya built the wondrous optical hall Maya Sabha.', 'Yudhishthira performed the Rajasuya celebration of fair governance.']
      },
      {
        id: 'maha_ch5',
        chapterNumber: 5,
        title: 'The Game of Dice & Thirteen Years of Exile',
        introduction:
          'When rigged ivory dice replaced honest counsel, one flawed game cost an empire—and revealed inner resolve.',
        paragraphs: [
          'Knowing Yudhishthira’s reluctance to refuse a royal summons, Duryodhana’s uncle Shakuni proposed a game using loaded dice. Step by step in Sabha Parva, Yudhishthira lost kingdom, wealth, his brothers, himself, and Draupadi.',
          'When Draupadi stood before the silent elders and asked by what lawful authority an already enslaved player could wager another person’s freedom, even elder statesmen hung their heads—marking a profound ancient debate on legal ethics.',
          'Ultimately forced into twelve years of forest Vanavasa and one final year of incognito Agyatavasa (concealment), the Pandavas departed quietly into the woods, turning exile into spiritual and strategic preparation.'
        ],
        characters: ['Yudhishthira', 'Shakuni', 'Draupadi', 'Duryodhana', 'Vidura', 'Bhishma'],
        mainEvents: ['Fixed dice match in Hastinapura', 'Draupadi’s legal & ethical challenge', 'Twelve years forest exile + one year incognito'],
        importantPlaces: ['Hastinapura Assembly Hall', 'Kamyaka Forest', 'Dvaita Forest'],
        interestingFacts: [
          'During forest exile, Yudhishthira saved his brothers at an enchanted lake by correctly answering the Yaksha’s 124 philosophical riddles (Yaksha Prashna).',
          'In the 13th year (Virata Parva), the Pandavas served incognito inside King Virata’s Matsya court.'
        ],
        moralOrSignificance: 'Unwise wagers bring suffering, yet dignity during adversity prepares future renewal.',
        illustration: img('mahabharata', 3),
        recap: ['Shakuni manipulated the dice game against Yudhishthira.', 'Draupadi challenged the legal morality of the assembly.', 'The Pandavas endured 12 years in forests and 1 year incognito in Matsya.']
      },
      {
        id: 'maha_ch6',
        chapterNumber: 6,
        title: 'Sri Krishna’s Peace Embassy to Hastinapura',
        introduction:
          'Before swords clash, wise statesmanship exhausts every honorable avenue for peace.',
        paragraphs: [
          'After completing all thirteen years cleanly, Yudhishthira asked simply for Indraprastha—and when refused, reduced his demand via Sri Krishna to merely five small villages so families might live in peace.',
          'Riding into Hastinapura as peace ambassador, Sri Krishna addressed Dhritarashtra, Bhishma, and Drona, warning that stubborn pride threatened an entire generation of warriors.',
          'Choosing humility over luxury, Krishna dined in simple minister Vidura’s cottage rather than Duryodhana’s banquet hall. When Duryodhana refused to yield even land equal to a needle’s point without battle, war became unavoidable.'
        ],
        characters: ['Sri Krishna', 'Yudhishthira', 'Duryodhana', 'Vidura', 'Dhritarashtra'],
        mainEvents: ['Demand for just five villages', 'Krishna dines at Vidura’s home', 'Failure of final peace talks'],
        importantPlaces: ['Hastinapura Court', 'Upaplavya Camp'],
        interestingFacts: [
          'The five requested villages are traditionally identified around present-day Panipat, Sonipat, Baghpat, Tilpat, and Indrapat.',
          'Udyoga Parva also preserves Sanatsujatiya and Vidura Niti—classic texts on statecraft and conscience.'
        ],
        moralOrSignificance: 'Seek reconciliation earnestly; conflict is justified only after every fair compromise is rejected.',
        illustration: img('mahabharata', 5),
        recap: ['Yudhishthira offered peace for just five modest villages.', 'Sri Krishna honored Vidura’s hospitality over Duryodhana’s court.', 'Duryodhana rejected every peaceful settlement.']
      },
      {
        id: 'maha_ch7',
        chapterNumber: 7,
        title: 'The Song Celestial: Bhagavad Gita at Dawn',
        introduction:
          'Between two arrayed armies on Kurukshetra’s plain, a warrior’s moral crisis gave birth to timeless philosophy.',
        paragraphs: [
          'Seeing beloved elders, teachers, and cousins standing opposite on Kurukshetra, mighty archer Arjuna laid down his Gandiva bow, overwhelmed by sorrow and confusion over duty.',
          'Serving as his charioteer, Bhagavan Sri Krishna delivered the Bhagavad Gita across 700 luminous verses—synthesizing Nishkama Karma Yoga (selfless action without anxiety over personal reward), Bhakti Yoga (devotion), and Jnana Yoga (discriminating wisdom).',
          'Krishna taught that every individual has an ethical responsibility to uphold justice and act steadily with equanimity in success or loss. Restored in clarity, Arjuna lifted his bow to defend righteousness without personal hatred.'
        ],
        characters: ['Bhagavan Sri Krishna', 'Arjuna'],
        mainEvents: ['Arjuna’s crisis of conscience', 'Teachings on Karma, Bhakti & Jnana Yoga', 'Restoration of clarity before battle'],
        importantPlaces: ['Jyotisar (Kurukshetra Plains)'],
        interestingFacts: [
          'The Bhagavad Gita comprises Chapters 23–40 of Bhishma Parva and contains 18 chapters with 700 Sanskrit shlokas.',
          'Its dialogue influenced thinkers globally, from Adi Shankaracharya to Swami Vivekananda and Mahatma Gandhi.'
        ],
        moralOrSignificance: 'Do your rightful duty wholeheartedly, guided by wisdom rather than selfish fear.',
        illustration: img('mahabharata', 5),
        recap: ['Arjuna hesitated upon seeing kinsmen and teachers at Kurukshetra.', 'Sri Krishna taught selfless duty (Karma Yoga) in the Bhagavad Gita.', 'Clarity of purpose resolves ethical paralysis.']
      },
      {
        id: 'maha_ch8',
        chapterNumber: 8,
        title: 'Eighteen Days of Kurukshetra: Valor & Tragedy',
        introduction:
          'Eighteen relentless days tested strategy, brotherhood, and sorrow across every warrior banner.',
        paragraphs: [
          'Initially governed by chivalrous rules—no fighting after sunset, equals matching equals—the conflict saw Bhishma hold command for ten days before falling upon a bed of arrows erected respectfully by Arjuna.',
          'Over subsequent days led by Drona, Karna, and Shalya, tragic breaches of battle etiquette scarred both camps, including young Abhimanyu’s courageous stand alone inside the seven-tiered Chakravyuha formation.',
          'Neither side escaped deep grief; victory felt solemn rather than festive, exposing the devastating human cost of war even when fought for a just cause.'
        ],
        characters: ['Bhishma', 'Abhimanyu', 'Arjuna', 'Drona', 'Karna', 'Ghatotkacha'],
        mainEvents: ['Bhishma’s ten-day command', 'Abhimanyu inside the Chakravyuha', 'Fall of Drona and Karna'],
        importantPlaces: ['Kurukshetra Plains', 'Samantapanchaka'],
        interestingFacts: [
          'Blind King Dhritarashtra heard the battle unfold day by day through visionary narrator Sanjaya.',
          'Eighteen appears repeatedly in the Mahabharata: 18 Parvas (books), 18 days of war, 18 chapters of the Gita, and 18 Akshauhini armies.'
        ],
        moralOrSignificance: 'Even righteous victory carries heavy grief; peace and ethical restraint remain humanity’s highest goal.',
        illustration: img('mahabharata', 6),
        recap: ['Kurukshetra lasted eighteen intense days.', 'Abhimanyu displayed unforgettable courage inside the Chakravyuha.', 'Sanjaya narrated the entire conflict to Dhritarashtra.']
      },
      {
        id: 'maha_ch9',
        chapterNumber: 9,
        title: 'Bhishma’s Wisdom & Yudhishthira’s Compassionate Rule',
        introduction:
          'Resting upon his bed of arrows while awaiting the auspicious winter solstice, Bhishma gifted India’s longest discourse on just governance.',
        paragraphs: [
          'Shaken by the war’s losses, Yudhishthira doubted whether he could bear crowning himself king. Guided by Krishna, he approached dying Bhishma Pitamaha on Kurukshetra’s quiet dusk.',
          'Across Shanti Parva and Anushasana Parva, Bhishma taught Rajadharma—declaring that a ruler’s foremost treasure is citizen trust, unbiased courts, public irrigation, forgiveness, and protection of the vulnerable.',
          'Returning to Hastinapura, Yudhishthira ruled beside his four brothers for thirty-six peaceful years, honoring Queen Gandhari and Dhritarashtra like his own parents until their tranquil retirement.'
        ],
        characters: ['Bhishma Pitamaha', 'Yudhishthira', 'Sri Krishna', 'Gandhari', 'Vidura'],
        mainEvents: ['Bhishma’s Shanti Parva teachings on statecraft', 'Reconciliation with Dhritarashtra & Gandhari', 'Thirty-six years of peaceful reign'],
        importantPlaces: ['Kurukshetra Shrine of Bhishma', 'Hastinapura Throne Hall'],
        interestingFacts: [
          'Shanti Parva alone is nearly as long as many world epics, examining political ethics, psychology, and duties in society.',
          'Yudhishthira instituted fair welfare governance without vindictiveness toward former opponents.'
        ],
        moralOrSignificance: 'Wisdom earned from suffering must heal divided communities through justice and compassion.',
        illustration: img('mahabharata', 7),
        recap: ['Bhishma taught Rajadharma and civic ethics in Shanti Parva.', 'Yudhishthira governed Hastinapura with reconciliation and compassion.', 'Justice without vengeance restores social harmony.']
      },
      {
        id: 'maha_ch10',
        chapterNumber: 10,
        title: 'Mahaprasthanika: The Final Himalayan Ascent',
        introduction:
          'Every crown is temporary; greatness lies in humility even at the final summit.',
        paragraphs: [
          'After thirty-six years of stable governance, crowning Arjuna’s grandson Parikshit as Hastinapura’s future guardian, the five Pandavas and Draupadi laid aside royal silk and walked north toward the snowy Himalayas.',
          'Walking silently along the steep passes accompanied only by a faithful stray hound, Draupadi and the younger brothers fell one by one along the icy ridge as Yudhishthira pressed calmly onward—never forsaking the loyal dog beside him.',
          'When tested at heaven’s portal to abandon his canine companion in exchange for entry, Yudhishthira refused to betray loyalty—passing the final test of Dharma itself.'
        ],
        characters: ['Yudhishthira', 'Draupadi', 'Parikshit', 'Faithful Dog (Dharma)'],
        mainEvents: ['Coronation of King Parikshit', 'Himalayan pilgrimage (Mahaprasthana)', 'Yudhishthira’s test of loyalty'],
        importantPlaces: ['Hastinapura', 'Himalayan Peaks', 'Swargarohana Ridge'],
        interestingFacts: [
          'The Mahabharata closes with Mahaprasthanika Parva and Swargarohana Parva (Books 17 & 18).',
          'Its closing verse asks a timeless question: when Dharma yields eternal peace and happiness, why do people neglect it?'
        ],
        moralOrSignificance: 'Compassion toward even the humblest loyal creature outweighs crowns and titles.',
        illustration: img('mahabharata', 7),
        recap: ['Grandson Parikshit succeeded to the Kuru throne.', 'The Pandavas embarked on their final Himalayan journey.', 'Yudhishthira chose compassion and loyalty over entering paradise alone.']
      }
    ]
  },

  // =========================================================================
  // 3. ANCIENT INDIAN HISTORY (10 Chapters)
  // =========================================================================
  {
    categoryId: 'ancient_history',
    categoryName: 'Ancient Indian History',
    subtitle: 'From Indus Valley Cities to the Golden Age of Classical Empires',
    epistemicNote:
      'These chapters reflect documented archaeological excavations (Mohenjo-daro, Harappa, Dholavira, Lothal) alongside inscriptions (Ashoka’s edicts, Prayaga Prashasti), historical chronicles, and peer-reviewed historiography.',
    chapters: [
      {
        id: 'anc_ch1',
        chapterNumber: 1,
        title: 'Harappa & Mohenjo-daro: Urban Marvels of the Indus',
        introduction:
          'Around 2600 BCE, while pyramids rose along the Nile, Bronze Age engineers in northwestern India built remarkably planned cities.',
        paragraphs: [
          'Across the Indus and Ghaggar-Hakra basins stretched the Harappan (Indus Valley) Civilization—an urban network spanning over a million square kilometers across Harappa, Mohenjo-daro, Rakhigarhi, Kalibangan, and Dholavira.',
          'Instead of royal palaces or giant tombs, archaeologists uncovered baked-brick grid streets intersecting at right angles, private courtyard wells, waterproofed Great Bath pools, and covered underground brick drains beneath nearly every home.',
          'Standardized cubical chert weights, finely carved steatite seals featuring the unicorn and bull, and carnelian bead workshops reveal disciplined civic management and flourishing craftsmanship.'
        ],
        characters: ['Indus Urban Planners', 'Master Seal Engravers', 'Harappan Traders'],
        mainEvents: ['Grid urban planning (c. 2600–1900 BCE)', 'Great Bath & covered sanitation systems', 'Standardized brick & weight ratios (1:2:4)'],
        importantPlaces: ['Mohenjo-daro', 'Harappa', 'Rakhigarhi'],
        interestingFacts: [
          'Every Mature Harappan brick followed an exact 1:2:4 ratio (thickness:width:length) across hundreds of kilometers.',
          'The Indus script remains undeciphered; historians carefully avoid speculative readings until bilingual evidence is found.'
        ],
        moralOrSignificance: 'Public sanitation, civic equality, and urban planning flourished in South Asia over 4,500 years ago.',
        illustration: img('ancient_history', 1),
        recap: ['Mature Harappan phase flourished c. 2600–1900 BCE.', 'Known for covered drains, uniform bricks, and grid layouts.', 'Mohenjo-daro housed the waterproofed Great Bath.']
      },
      {
        id: 'anc_ch2',
        chapterNumber: 2,
        title: 'Lothal Dockyard, Dholavira Reservoirs & Sea Trade',
        introduction:
          'Long before modern ports, ancient Gujarat’s Harappan merchants sailed monsoon tides toward Mesopotamia.',
        paragraphs: [
          'At Lothal near the Gulf of Khambhat, excavators unearthed a massive brick tidal dockyard connected by spill-channels to an ancient river course—allowing merchant boats to berth safely for loading.',
          'Further west in arid Rann of Kutch, Dholavira solved seasonal rainfall scarcity through sixteen rock-cut stone water reservoirs linked by storm drains—storing every precious drop for year-round survival.',
          'Cuneiform tablets from ancient Mesopotamia speak of maritime trade with "Meluhha," widely linked by historians with the Indus region trading lapis lazuli, ivory, cotton textiles, and etched carnelian beads.'
        ],
        characters: ['Lothal Seafarers', 'Dholavira Hydraulic Engineers'],
        mainEvents: ['Construction of Lothal’s tidal brick dock', 'Rock-cut step-reservoirs at Dholavira', 'Indus-Mesopotamia maritime exchange'],
        importantPlaces: ['Lothal (Gujarat)', 'Dholavira (UNESCO World Heritage)', 'Persian Gulf routes'],
        interestingFacts: [
          'Dholavira displayed a large ten-sign inscription made of crystalline gypsum near its northern citadel gate.',
          'Harappans were among the world’s earliest cultivators and weavers of domesticated cotton.'
        ],
        moralOrSignificance: 'Sustainable water harvesting and peaceful maritime commerce sustained cities in harsh climates.',
        illustration: img('ancient_history', 2),
        recap: ['Lothal featured an engineered tidal brick dockyard.', 'Dholavira harvested monsoon water in linked stone reservoirs.', 'Indus beads and cotton reached distant Mesopotamia.']
      },
      {
        id: 'anc_ch3',
        chapterNumber: 3,
        title: 'The Vedic Age: Hymns, Assemblies & Early Thought',
        introduction:
          'Following urban decline around 1900 BCE, pastoral and agrarian communities along northern rivers composed oral hymns preserved with extraordinary precision.',
        paragraphs: [
          'The Early Vedic period (c. 1500–1000 BCE) centered in the Sapta Sindhu river region, reflected in the Rigveda—a collection of 1,028 hymns celebrating nature, dawn (Ushas), truth (Rta), and cosmic wonder.',
          'Community governance operated through participatory assemblies: the Sabha (council of elders and respected speakers) and Samiti (broader gathering of citizens) consulting tribal chiefs (Rajan).',
          'During the Later Vedic phase (c. 1000–600 BCE), iron tools accelerated agriculture across the Ganga-Yamuna Doab, giving rise to settled kingdoms alongside profound philosophical inquiries in the Upanishads.'
        ],
        characters: ['Vedic Rishis', 'Gargi & Maitreyi (philosophers)', 'Janaka of Videha'],
        mainEvents: ['Oral preservation of Rigveda', 'Civic councils Sabha and Samiti', 'Spread of iron agriculture in Ganga basin'],
        importantPlaces: ['Sapta Sindhu', 'Kuru-Panchala Region', 'Ganga-Yamuna Doab'],
        interestingFacts: [
          'UNESCO recognized Vedic chanting as Masterpiece of Oral and Intangible Heritage of Humanity for its mnemonic accuracy.',
          'Learned women thinkers like Gargi Vachaknavi and Maitreyi debated metaphysics in royal assemblies.'
        ],
        moralOrSignificance: 'Open philosophical debate and precise memory preserved ancient inquiry across millennia.',
        illustration: img('ancient_history', 3),
        recap: ['Sabha and Samiti served as deliberative assemblies.', 'Rigveda is the oldest of the four Vedas.', 'Iron tools catalyzed agriculture across the Gangetic plains.']
      },
      {
        id: 'anc_ch4',
        chapterNumber: 4,
        title: 'The Sixteen Mahajanapadas & Early Republics',
        introduction:
          'By the 6th century BCE, fertile Gangetic towns coalesced into sixteen great states—including pioneering republics.',
        paragraphs: [
          'Known as the Shodasha Mahajanapadas, states such as Magadha, Kosala, Vatsa, Avanti, and Gandhara transformed northern India into India’s "Second Urbanization" with silver punch-marked coins and fortified cities like Rajagriha and Kaushambi.',
          'Remarkably, not all Mahajanapadas were monarchies! Gana-Sanghas like the Vajji confederacy (centered at Vaishali) and the Mallas governed through elected assemblies voting by wooden tallies (Shalaka) on public laws.',
          'Around the same transformative era emerged transformative ethical philosophies led by Gautama Buddha and Vardhamana Mahavira, emphasizing compassion, non-violence (Ahimsa), and ethical conduct over birth status.'
        ],
        characters: ['Gautama Buddha', 'Vardhamana Mahavira', 'King Bimbisara', 'Lichchhavi Elders'],
        mainEvents: ['Rise of 16 Mahajanapadas', 'Emergence of Vajji Republic at Vaishali', 'Introduction of punch-marked silver Karshapana coins'],
        importantPlaces: ['Rajagriha', 'Vaishali', 'Ujjain (Avanti)', 'Takshashila'],
        interestingFacts: [
          'Vaishali’s Vajji confederacy operated centuries before modern democratic parliaments with debate rules recorded in Buddhist texts.',
          'Silver Karshapana punch-marked coins facilitated inter-regional trade along Uttarapatha highway.'
        ],
        moralOrSignificance: 'Citizen councils, ethical reform, and coinage reshaped ancient society simultaneously.',
        illustration: img('ancient_history', 4),
        recap: ['Sixteen Mahajanapadas arose around 600 BCE.', 'Vajji (Vaishali) functioned as a participatory Gana-Sangha republic.', 'Magadha grew strategically rich in iron ore and fertile alluvium.']
      },
      {
        id: 'anc_ch5',
        chapterNumber: 5,
        title: 'Chandragupta Maurya & Kautilya’s Statecraft',
        introduction:
          'When regional fragmentation threatened India’s northwest, an ambitious youth and an astute Takshashila scholar forged India’s first pan-subcontinental empire.',
        paragraphs: [
          'Trained at ancient Takshashila by scholar-strategist Kautilya (Chanakya), young Chandragupta Maurya overthrew the Nanda dynasty at Pataliputra around 321 BCE and later negotiated a treaty with Seleucus Nicator, extending Mauryan borders from Bengal to Afghanistan.',
          'Greek ambassador Megasthenes at Pataliputra documented an astonishing timber-and-brick metropolis governed by six municipal boards regulating sanitation, weights, foreign visitors, and census registration.',
          'Attributed to Kautilya, the Arthashastra outlines taxation, road security, forest conservation, intelligence, and disaster relief—famously asserting that a ruler’s happiness lies in the welfare of the people.'
        ],
        characters: ['Chandragupta Maurya', 'Chanakya (Kautilya)', 'Megasthenes'],
        mainEvents: ['Founding of Mauryan Empire (c. 321 BCE)', 'Treaty with Seleucus Nicator', 'Pataliputra municipal governance'],
        importantPlaces: ['Pataliputra (Patna)', 'Takshashila', 'Girnar (Sudarshana Lake dam)'],
        interestingFacts: [
          'Mauryan governor Pushyagupta built the Sudarshana Dam in Gujarat around 320 BCE, maintained for over 800 years.',
          'Megasthenes authored Indika, praising Pataliputra’s 570 watchtowers and peaceful countryside.'
        ],
        moralOrSignificance: 'Organized public administration and welfare law knit vast regions into peaceful unity.',
        illustration: img('ancient_history', 5),
        recap: ['Chandragupta founded the Mauryan Empire around 321 BCE with Chanakya’s guidance.', 'Megasthenes described Pataliputra’s civic administration in Indika.', 'Kautilya’s Arthashastra emphasized public welfare and infrastructure.']
      },
      {
        id: 'anc_ch6',
        chapterNumber: 6,
        title: 'Emperor Ashoka & the Pillars of Dhamma',
        introduction:
          'After witnessing the agony of a single war in Kalinga, an emperor traded conquest by sword for conquest by conscience.',
        paragraphs: [
          'In 261 BCE, Emperor Ashoka Maurya conquered coastal Kalinga—only to be deeply shaken by his own armies’ toll of over 100,000 dead and 150,000 displaced. Renouncing aggressive warfare, Ashoka adopted Dhamma (ethical governance) as state policy.',
          'Across rocks and polished Chunar sandstone pillars from Kandahar to Karnataka, Ashoka inscribed personal messages in Prakrit (Brahmi and Kharosthi scripts), advocating religious tolerance, kindness to animals, medical care, shade trees, and wells along roads.',
          'Deciphered in 1837 by James Prinsep, Ashoka’s Major Rock Edict XIII remains one of world history’s earliest public imperial apologies for war. Today, the Lion Capital of Sarnath stands as India’s National Emblem.'
        ],
        characters: ['Emperor Ashoka', 'Princess Sanghamitra', 'Prince Mahendra', 'James Prinsep'],
        mainEvents: ['Kalinga War & remorse (261 BCE)', 'Inscribing Rock & Pillar Edicts across South Asia', 'Sarnath Lion Capital & Buddhist embassies'],
        importantPlaces: ['Sarnath', 'Dhauli (Kalinga)', 'Sanchi Stupa', 'Girnar'],
        interestingFacts: [
          'Unlike boastful monarchs, Ashoka mostly referred to himself simply as "Devanampiya Piyadassi" (Beloved of the Gods, of Gracious Mien).',
          'Ashoka established hospitals for both humans and animals along imperial highways.'
        ],
        moralOrSignificance: 'Courageous remorse can redirect immense power toward compassion, dialogue, and tolerance.',
        illustration: img('ancient_history', 6),
        recap: ['The 261 BCE Kalinga War prompted Ashoka to embrace Dhamma.', 'Most edicts were inscribed in Prakrit using the Brahmi script.', 'The Sarnath Lion Capital inspired India’s National Emblem.']
      },
      {
        id: 'anc_ch7',
        chapterNumber: 7,
        title: 'Sangam Age, Satavahanas & Maritime Silk Trade',
        introduction:
          'Between the Mauryans and Guptas, southern and Deccan kingdoms turned coastal harbors into thriving crossroads of global trade.',
        paragraphs: [
          'Across southern India, the Chera, Chola, and Pandya kingdoms nurtured Tamil Sangam poetry—celebrated in anthologies like Purananuru and Silappadikaram—describing busy port cities like Puhar (Kaveripattinam) and Muziris.',
          'In the Deccan, the Satavahanas united overland caravan routes with Roman trade ships arriving on monsoon winds. Roman writer Pliny lamented gold coins flowing toward India for Malabar pepper, muslins, pearls, and Wootz steel.',
          'Meanwhile, along the northwest Kushan silk routes under Emperor Kanishka, Gandhara and Mathura workshops fused Greek sculptural grace with Indian spiritual iconography.'
        ],
        characters: ['Gautamiputra Satakarni', 'Ilango Adigal', 'Emperor Kanishka', 'Karikala Chola'],
        mainEvents: ['Tamil Sangam literary assemblies in Madurai', 'Kallanai (Grand Anicut) dam built by Karikala Chola', 'Indo-Roman maritime spice trade'],
        importantPlaces: ['Madurai', 'Muziris Port', 'Puhar', 'Amaravati Stupa'],
        interestingFacts: [
          'The Kallanai stone dam built across the Kaveri around the 1st–2nd century CE still irrigates farmland today.',
          'High-carbon Wootz crucible steel crafted in southern India amazed Mediterranean smiths centuries later.'
        ],
        moralOrSignificance: 'Cultural creativity thrives when peaceful sea trade links regions in mutual respect.',
        illustration: img('ancient_history', 4),
        recap: ['Chera, Chola, and Pandya dynasties nurtured classical Sangam literature.', 'Satavahanas linked Deccan trade with Mediterranean ships.', 'Karikala Chola’s Kallanai dam remains functional millennia later.']
      },
      {
        id: 'anc_ch8',
        chapterNumber: 8,
        title: 'The Gupta Period: Samudragupta & Classical Synthesis',
        introduction:
          'From the 4th to 6th century CE, stability under the Gupta dynasty sparked an astonishing outpouring in Sanskrit drama, metallurgy, and stone art.',
        paragraphs: [
          'Founded by Chandragupta I and expanded by Samudragupta—remembered as a fearless strategist who also played the veena on gold coins—the Gupta era combined administrative autonomy with royal patronage of scholarship.',
          'Under Chandragupta II (Vikramaditya), court poet Kalidasa crafted timeless Sanskrit plays including Abhijnana Shakuntalam and Meghaduta, while painters illuminated the serene caves of Ajanta and sculptors carved graceful Sarnath stonework.',
          'Standing outside Delhi today, the 1,600-year-old Iron Pillar of Mehrauli has resisted major rust through ingenious phosphorus-rich forged iron—testament to Gupta-era metallurgical mastery.'
        ],
        characters: ['Samudragupta', 'Chandragupta II', 'Kalidasa', 'Harishena', 'Faxian (Fa-Hien)'],
        mainEvents: ['Prayaga Prashasti on Ashoka’s pillar', 'Works of Kalidasa & Ajanta frescoes', 'Mehrauli rust-resistant Iron Pillar'],
        importantPlaces: ['Ujjain', 'Pataliputra', 'Ajanta Caves', 'Deogarh Dashavatara Temple'],
        interestingFacts: [
          'Chinese pilgrim Faxian visited Gupta India c. 399–412 CE and remarked on peaceful highways and free charitable hospitals.',
          'Gupta gold coins (Dinars) rank among the most finely detailed numismatic artworks in history.'
        ],
        moralOrSignificance: 'When rulers honor poets, scientists, and free charitable care, culture reaches luminous heights.',
        illustration: img('ancient_history', 7),
        recap: ['Harishena’s Prayaga Prashasti records Samudragupta’s reign.', 'Kalidasa composed Shakuntalam during Chandragupta II’s era.', 'The Mehrauli Iron Pillar exemplifies ancient rust-resistant metallurgy.']
      },
      {
        id: 'anc_ch9',
        chapterNumber: 9,
        title: 'Nalanda Mahavihara: World’s Ancient Residential University',
        introduction:
          'Centuries before Europe’s oldest universities opened their doors, thousands of international scholars debated under red-brick arches in Bihar.',
        paragraphs: [
          'Patronized initially under Gupta ruler Kumaragupta I in the 5th century CE and later supported by Harsha and the Pala kings, Nalanda Mahavihara grew into an intellectual beacon attracting 10,000 students and 2,000 teachers.',
          'Entrance required rigorous oral gatekeeper debates. Inside its multi-story library complex Dharmaganja (housing towers Ratnasagara, Ratnadadhi, and Ratnaranjaka), students studied logic, medicine, astronomy, grammar, and comparative philosophy.',
          'Scholars arrived on foot and sea from China (Xuanzang, Yijing), Korea, Tibet, Central Asia, and Southeast Asia—carving a legacy of shared Asian learning preserved today as a UNESCO World Heritage site.'
        ],
        characters: ['Kumaragupta I', 'Xuanzang (Hiuen Tsang)', 'Shilabhadra', 'Emperor Harsha'],
        mainEvents: ['Founding in the 5th century CE', 'Xuanzang’s years of study in 7th century CE', 'Global preservation of manuscripts'],
        importantPlaces: ['Nalanda (Bihar)', 'Dharmaganja Library', 'Vikramashila'],
        interestingFacts: [
          'Nalanda charged zero tuition; nearby revenue villages endowed by kings funded free food, lodging, and palm-leaf books.',
          'Water-clock drums chimed hourly inside Nalanda courtyards to coordinate debates and lectures.'
        ],
        moralOrSignificance: 'True education welcomes diverse nations into fearless dialogue and open inquiry.',
        illustration: img('ancient_history', 7),
        recap: ['Nalanda thrived from the 5th through 12th centuries CE.', 'Chinese pilgrim Xuanzang studied extensively under Acharya Shilabhadra.', 'Entrance required passing oral scholarly examinations.']
      },
      {
        id: 'anc_ch10',
        chapterNumber: 10,
        title: 'Legacy of Ancient Indian Crafts, Medicine & Trade',
        introduction:
          'Long after dynasties faded, ancient India’s everyday inventions continued shaping global civilization.',
        paragraphs: [
          'Beyond kings and stone monuments, guilds (Shrenis) of weavers, spice growers, astronomers, and physicians built resilient traditions. Surgical compendiums by Sushruta described specialized instruments and reconstructive rhinoplasty techniques.',
          'Physician Charaka compiled systematic clinical observations in the Charaka Samhita, emphasizing balanced nutrition, seasonal hygiene, and doctor ethics alongside botanical pharmacology.',
          'From zinc distillation perfected at Zawar mines in Rajasthan to natural indigo dyes and fine cotton weaves, Indian craftsmanship quietly enriched societies from Southeast Asia to the Mediterranean.'
        ],
        characters: ['Sushruta', 'Charaka', 'Patanjali', 'Guild Artisans (Shrenis)'],
        mainEvents: ['Codification of Sushruta & Charaka Samhitas', 'Pioneering zinc distillation at Zawar', 'Rise of self-regulating artisan guilds'],
        importantPlaces: ['Varanasi', 'Zawar Mines (Rajasthan)', 'Kanchipuram'],
        interestingFacts: [
          'Zawar excavations confirm industrial-scale downward zinc distillation centuries before Europe achieved pure metallic zinc.',
          'Artisan Shrenis functioned like ancient cooperative banks supporting widows and temples.'
        ],
        moralOrSignificance: 'Patient observation and skilled craftsmanship build humanity’s lasting wealth.',
        illustration: img('ancient_history', 3),
        recap: ['Sushruta Samhita detailed over 120 surgical instruments.', 'Charaka championed preventive hygiene and holistic care.', 'Zawar in Rajasthan pioneered industrial zinc distillation.']
      }
    ]
  },

  // =========================================================================
  // 4. MEDIEVAL INDIAN HISTORY (10 Chapters)
  // =========================================================================
  {
    categoryId: 'medieval_history',
    categoryName: 'Medieval Indian History',
    subtitle: 'Temple Kingdoms, Hampi, Rajputs, Mughals & the Maratha Confederacy',
    epistemicNote:
      'Rooted in archaeological monuments, copper-plate grants, Persian chronicles, vernacular poetry, and Marathi bakhars, these chapters trace India’s medieval centuries accurately across regional kingdoms.',
    chapters: [
      {
        id: 'med_ch1',
        chapterNumber: 1,
        title: 'Cholas of Thanjavur & Bronze Maritime Horizons',
        introduction:
          'Under Rajaraja I and Rajendra Chola, village assemblies governed cleanly at home while bronze ships sailed across the Bay of Bengal.',
        paragraphs: [
          'From 9th to 13th century CE, the Imperial Cholas unified southern India into a remarkably organized state. Detailed stone inscriptions at Uttaramerur reveal how village Ur and Sabha committees elected officials by lottery (Kudavolai) with strict accountability rules.',
          'At Thanjavur in 1010 CE, Rajaraja Chola I completed the monumental Brihadishvara Temple—crowned by a 66-meter granite tower casting virtually no shadow on its base plinth at noon.',
          'Chola bronzes perfected lost-wax casting of Nataraja, while Rajendra Chola I launched unprecedented maritime expeditions toward Srivijaya in Southeast Asia, spreading Indian scripts and temple art across oceans.'
        ],
        characters: ['Rajaraja Chola I', 'Rajendra Chola I', 'Kundavai Pirattiyar'],
        mainEvents: ['Uttaramerur village self-government inscriptions', 'Completion of Brihadishvara Temple (1010 CE)', 'Srivijaya naval expedition'],
        importantPlaces: ['Thanjavur', 'Gangaikonda Cholapuram', 'Uttaramerur'],
        interestingFacts: [
          'Anyone found guilty of misusing public funds was barred alongside their relatives from standing in Uttaramerur village elections.',
          'Rajendra Chola constructed a grand artificial lake, Cholagangam, near his capital.'
        ],
        moralOrSignificance: 'Transparent local democracy and grand artistic patronage can flourish side by side.',
        illustration: img('medieval_history', 1),
        recap: ['Uttaramerur inscriptions detail Kudavolai village elections.', 'Rajaraja Chola I built Brihadishvara Temple at Thanjavur.', 'Chola fleets maintained trade ties across Southeast Asia.']
      },
      {
        id: 'med_ch2',
        chapterNumber: 2,
        title: 'Chalukyas, Rashtrakutas & the Wonder of Ellora',
        introduction:
          'Instead of stacking blocks upward, medieval Deccan artisans carved an entire mountain temple downward from a single basalt cliff.',
        paragraphs: [
          'In the Deccan plateau, dynasties like the Badami Chalukyas and Rashtrakutas pioneered exquisite temple architecture and Kannada-Sanskrit literature. Badami, Aihole, and Pattadakal became open laboratories of Nagara and Dravida temple forms.',
          'In the 8th century CE under Rashtrakuta King Krishna I, stonecutters began at the top of a volcanic basalt ridge at Ellora—removing over 200,000 tons of rock downward with hand chisels to reveal the monolithic Kailasa Temple (Cave 16).',
          'Meanwhile, scholar-king Amoghavarsha I composed Kavirajamarga, one of the earliest surviving works on Kannada poetics, while welcoming travelers from Arab and Persian ports.'
        ],
        characters: ['Krishna I (Rashtrakuta)', 'Pulakeshin II', 'Amoghavarsha I'],
        mainEvents: ['Deccan temple experimentation at Pattadakal', 'Top-down carving of Ellora Kailasa Temple', 'Composition of Kavirajamarga'],
        importantPlaces: ['Ellora Caves (Maharashtra)', 'Pattadakal', 'Manyakheta'],
        interestingFacts: [
          'Kailasa Temple is twice the area of the Parthenon in Athens and stands as the world’s largest monolithic rock-cut structure.',
          'Ellora uniquely preserves Buddhist, Hindu, and Jain cave monuments side by side in shared artistic harmony.'
        ],
        moralOrSignificance: 'Long-term artistic patience and pluralism create wonders no hasty age can imitate.',
        illustration: img('medieval_history', 2),
        recap: ['Rashtrakuta King Krishna I commissioned Ellora’s Kailasa Temple.', 'It was carved top-down from a single basalt cliff.', 'Pattadakal united northern and southern temple styles.']
      },
      {
        id: 'med_ch3',
        chapterNumber: 3,
        title: 'The Delhi Sultanate & Indo-Islamic Architecture',
        introduction:
          'From the late 12th century onward, Central Asian dynasties brought domes, pointed arches, and Persian administrative prose into northern India.',
        paragraphs: [
          'Starting with Qutb ud-Din Aibak and Iltutmish in 1206 CE, five successive dynasties—Mamluk, Khalji, Tughlaq, Sayyid, and Lodi—governed large regions from Delhi. Notable among them, Razia Sultana became Delhi’s first female ruler in 1236 CE, winning coin and chronicle recognition despite court prejudice.',
          'Master craftsmen fused indigenous Indian floral carvings, corbelled brackets, and red sandstone with true arches and soaring towers—exemplified by the 72.5-meter Qutub Minar and the Alai Darwaza.',
          'Simultaneously, poet-musician Amir Khusrau synthesized Persian and Hindavi verse, credited in musical tradition with shaping early forms of qawwali, sitar, and khayal music.'
        ],
        characters: ['Iltutmish', 'Razia Sultana', 'Amir Khusrau', 'Muhammad bin Tughlaq'],
        mainEvents: ['Founding of Delhi Sultanate (1206 CE)', 'Reign of Razia Sultana (1236–1240 CE)', 'Construction of Qutub Minar & Hauz Khas'],
        importantPlaces: ['Mehrauli (Delhi)', 'Daulatabad', 'Siri Fort'],
        interestingFacts: [
          'Moroccan traveler Ibn Battuta spent nearly a decade in Delhi serving as Qazi and left vivid travelogues of 14th-century India.',
          'Amir Khusrau famously wrote verse celebrating India’s languages, seasons, and mango orchards.'
        ],
        moralOrSignificance: 'Encounters across diverse artistic traditions often give rise to lasting music and architecture.',
        illustration: img('medieval_history', 3),
        recap: ['Razia Sultana ruled Delhi starting 1236 CE.', 'Qutub Minar blended sandstone craftsmanship with calligraphic bands.', 'Ibn Battuta documented 14th-century urban trade and postal couriers.']
      },
      {
        id: 'med_ch4',
        chapterNumber: 4,
        title: 'Vijayanagara & the Jewel of Hampi',
        introduction:
          'Beside the boulder-lined Tungabhadra River, two brothers founded a southern empire celebrated by world travelers for dazzling markets.',
        paragraphs: [
          'In 1336 CE, brothers Harihara I and Bukka Raya I founded the Vijayanagara Empire—preserving southern cultural, temple, and literary heritage for over two centuries. Under Emperor Krishnadevaraya (1509–1529 CE), the empire reached its zenith.',
          'Krishnadevaraya authored the Telugu classic Amuktamalyada and patronized the Ashtadiggajas (eight celebrated poets, including witty counselor Tenali Ramakrishna). Meanwhile, granite aqueducts irrigated valleys around Hampi.',
          'Portuguese traveler Domingo Paes compared Hampi’s diamond bazaars and bustling stone-lined avenues to Rome, marveling at the Vijaya Vittala Temple’s musical stone pillars and iconic Stone Chariot.'
        ],
        characters: ['Harihara & Bukka', 'Krishnadevaraya', 'Tenali Ramakrishna', 'Domingo Paes'],
        mainEvents: ['Founding of Vijayanagara (1336 CE)', 'Golden era under Krishnadevaraya', 'Creation of Vittala Temple & Stone Chariot'],
        importantPlaces: ['Hampi (Karnataka)', 'Tungabhadra Valley', 'Penukonda'],
        interestingFacts: [
          'Vijaya Vittala Temple’s Ranga Mandapa features 56 carved granite pillars that emit distinct musical notes when gently tapped.',
          'The Hampi Stone Chariot motif is featured on India’s current 50-rupee banknote.'
        ],
        moralOrSignificance: 'Patronizing poets, engineers, and farmers equally builds enduring civic prosperity.',
        illustration: img('medieval_history', 4),
        recap: ['Harihara and Bukka founded Vijayanagara in 1336 CE.', 'Krishnadevaraya authored Amuktamalyada and championed Telugu & Sanskrit arts.', 'Hampi’s Vittala Temple houses musical stone pillars and the Stone Chariot.']
      },
      {
        id: 'med_ch5',
        chapterNumber: 5,
        title: 'The Bhakti & Sufi Movements: Voices of Unity',
        introduction:
          'While kings fought over forts, weaver-poets, saints, and wanderers sang directly in everyday languages of equality and love.',
        paragraphs: [
          'Sweeping across India from medieval Tamil Alvars and Nayanars through Basavanna in Karnataka, Sant Kabir, Guru Nanak Dev, Mirabai, Ravidas, Tukaram, and Chaitanya Mahaprabhu, the Bhakti movement placed direct personal devotion above ritual exclusivity.',
          'In Varanasi, weaver-poet Kabir’s sharp dohas challenged blind superstition and caste pride equally. In Punjab, Guru Nanak Dev founded the community kitchen (Langar), where rich and poor shared meals side by side.',
          'Across town squares, Sufi mystics like Nizamuddin Auliya and Baba Farid welcomed seekers of every creed with poetry and hospitality—weaving shared cultural warmth into regional Indian languages.'
        ],
        characters: ['Guru Nanak Dev Ji', 'Sant Kabir', 'Mirabai', 'Sant Tukaram', 'Nizamuddin Auliya'],
        mainEvents: ['Growth of Langar equality', 'Vernacular devotional poetry in Hindi, Marathi, Tamil & Punjabi', 'Challenge to caste barriers'],
        importantPlaces: ['Varanasi', 'Pandharpur', 'Kartarpur', 'Chittorgarh'],
        interestingFacts: [
          'By singing in Braj, Awadhi, Marathi, Kannada, and Punjabi rather than scholarly Sanskrit alone, Bhakti saints shaped modern regional literature.',
          'Kabir, Ravidas, and Baba Farid have hymns preserved respectfully inside the Guru Granth Sahib.'
        ],
        moralOrSignificance: 'Compassion, dignity of labor, and human equality unite communities deeper than borders.',
        illustration: img('medieval_history', 2),
        recap: ['Bhakti poets composed in everyday regional languages.', 'Guru Nanak championed service and equality through Langar.', 'Sant Kabir critiqued empty dogma and caste division.']
      },
      {
        id: 'med_ch6',
        chapterNumber: 6,
        title: 'Rajput Valor, Hill Forts & Cultural Pride',
        introduction:
          'Crowning steep Aravalli ridges stood formidable sandstone citadels testifying to honor and resilience.',
        paragraphs: [
          'Across Rajasthan and central India, Rajput kingdoms such as Mewar, Marwar, Amber, and Bundi left extraordinary defensive forts—including UNESCO-listed Chittorgarh, Kumbhalgarh, Ranthambore, and Jaisalmer.',
          'Rana Kumbha transformed Mewar into a center of music, astronomy, and architecture, raising the nine-story Vijay Stambha (Tower of Victory). Later, Maharana Pratap stood nearly alone after the 1576 Battle of Haldighati, choosing tough mountain independence over tributary submission.',
          'Rajput ateliers also birthed delicate miniature paintings (Bundi, Kishangarh, Mewar styles) and rain-catching stepwells (Baoris) enabling desert towns to thrive sustainably.'
        ],
        characters: ['Rana Kumbha', 'Rana Sanga', 'Maharana Pratap', 'Bhamashah'],
        mainEvents: ['Erection of Vijay Stambha at Chittorgarh', 'Battle of Haldighati (1576)', 'Construction of Kumbhalgarh’s 36-km fortification wall'],
        importantPlaces: ['Chittorgarh', 'Kumbhalgarh', 'Haldighati', 'Jaisalmer'],
        interestingFacts: [
          'Kumbhalgarh’s perimeter fort wall stretches roughly 36 kilometers—second longest continuous fortification in the world after the Great Wall of China.',
          'Maharana Pratap’s faithful horse Chetak is remembered in folk balladry for leaping a wide mountain stream to carry him to safety.'
        ],
        moralOrSignificance: 'Fierce dignity in adversity and craftsmanship in barren landscapes create living pride.',
        illustration: img('medieval_history', 5),
        recap: ['Rana Kumbha constructed Vijay Stambha at Chittorgarh.', 'Maharana Pratap fought valiantly at Haldighati in 1576.', 'Kumbhalgarh boasts a 36 km continuous fortress wall.']
      },
      {
        id: 'med_ch7',
        chapterNumber: 7,
        title: 'Akbar, Todar Mal & Administrative Synthesis',
        introduction:
          'Founded by Babur in 1526, the Mughal Empire reached institutional stability through taxation reform and cultural patronage.',
        paragraphs: [
          'After Babur’s victory at Panipat (1526) and Sher Shah Suri’s enduring highway reforms (upgrading the Grand Trunk Road and introducing the silver Rupiya), Emperor Akbar consolidated a sprawling empire across northern and central India.',
          'Guided by finance minister Raja Todar Mal, the Zabti (Dahsala) land-revenue system carefully measured soil fertility and average yields over ten years—bringing predictable fairness to farmers.',
          'In Fatehpur Sikri’s Ibadat Khana, scholars from Hindu, Jain, Sikh, Christian, Zoroastrian, and Muslim traditions debated philosophy under Akbar’s Sulh-i-Kul ("peace with all") policy, while musicians like Tansen elevated Hindustani classical ragas.'
        ],
        characters: ['Emperor Akbar', 'Raja Todar Mal', 'Tansen', 'Birbal', 'Abul Fazl'],
        mainEvents: ['Panipat (1526) & Sher Shah’s Rupiya', 'Dahsala land revenue system', 'Interfaith dialogues at Fatehpur Sikri'],
        importantPlaces: ['Fatehpur Sikri', 'Agra Fort', 'Delhi'],
        interestingFacts: [
          'Akbar abolished the Jizya tax on non-Muslims in 1564 CE and commissioned Persian translations of the Mahabharata (Razmnama) and Ramayana.',
          'Sher Shah Suri’s 16th-century silver "Rupiya" inspired the name of modern India’s rupee.'
        ],
        moralOrSignificance: 'Fair tax records, open dialogue, and merit-based administration stabilize diverse empires.',
        illustration: img('medieval_history', 6),
        recap: ['Raja Todar Mal designed the ten-year Dahsala revenue system.', 'Akbar initiated interfaith dialogue at Fatehpur Sikri under Sulh-i-Kul.', 'Sher Shah Suri standardized the silver Rupiya and Grand Trunk Road.']
      },
      {
        id: 'med_ch8',
        chapterNumber: 8,
        title: 'Mughal Architecture, Gardens & Pietra Dura Craft',
        introduction:
          'Symmetrical Chahar Bagh gardens, glowing white Makrana marble, and delicate flower-inlaid stonework reshaped South Asian aesthetics.',
        paragraphs: [
          'Through the 17th century under Jahangir and Shah Jahan, Mughal architects fused Persian charbagh geometry with Gujarati stone-screen carvers (jali) and Bengali curved eaves.',
          'Completed around 1648 in Agra, the Taj Mahal stands as a feat of optical balance—its subtly outward-tilted corner minarets engineered so any tremor would fall away from the central marble dome, adorned with semi-precious lapis and jasper pietra dura.',
          'Concurrently, Mughal atelier painters documented native birds and flora in realistic detail under Ustad Mansur while Shahjahanabad (Old Delhi) introduced covered bazaars like Chandni Chowk.'
        ],
        characters: ['Shah Jahan', 'Jahangir', 'Ustad Ahmad Lahauri', 'Ustad Mansur'],
        mainEvents: ['Development of Chahar Bagh gardens', 'Completion of Taj Mahal & Red Fort', 'Natural history painting workshops'],
        importantPlaces: ['Agra (Taj Mahal)', 'Shahjahanabad (Red Fort, Delhi)', 'Shalimar Bagh (Srinagar)'],
        interestingFacts: [
          'Architects gently tilted the Taj Mahal’s four outer minarets outward by ~2 degrees as earthquake protection for the central tomb.',
          'Empress Nur Jahan designed serene marble structures and helped shape textile design and trade.'
        ],
        moralOrSignificance: 'Engineering foresight disguised inside poetic symmetry creates monuments admired across centuries.',
        illustration: img('medieval_history', 6),
        recap: ['Ustad Ahmad Lahauri is widely credited as chief architect of the Taj Mahal.', 'Pietra dura inlays semi-precious stones into carved marble.', 'Red Fort anchored the planned city of Shahjahanabad.']
      },
      {
        id: 'med_ch9',
        chapterNumber: 9,
        title: 'Chhatrapati Shivaji Maharaj & Hindavi Swarajya',
        introduction:
          'Amid rugged Western Ghats peaks, swift hill strategy and peasant welfare forged an enduring Maratha nation.',
        paragraphs: [
          'Inspired early by mother Jijabai’s stories of valor and justice, young Shivaji Bhonsle united Maval hill communities into disciplined agile cavalry and hill-fort garrisons across the Sahyadris.',
          'Recognizing maritime security early, Shivaji Maharaj built an indigenous ocean navy at Sindhudurg and Vijaydurg—earning admiration as Father of the Indian Navy.',
          'Crowned Chhatrapati at Raigad Fort in 1674, he instituted the Ashtapradhan council of eight ministers, encouraged Marathi administrative language (Rajavyavahara Kosha), outlawed peasant mistreatment, and strictly protected religious places and women during campaigns.'
        ],
        characters: ['Chhatrapati Shivaji Maharaj', 'Rajmata Jijabai', 'Tanaji Malusare', 'Kanhoji Angre'],
        mainEvents: ['Coronation at Raigad Fort (1674)', 'Creation of the Ashtapradhan council', 'Founding of Maratha Sea Navy (Sindhudurg)'],
        importantPlaces: ['Raigad Fort', 'Sinhagad', 'Pratapgad', 'Sindhudurg Sea Fort'],
        interestingFacts: [
          'Sindhudurg Fort was built upon an offshore basalt island using lead-poured foundations to resist Arabian Sea waves.',
          'Shivaji’s Ashtapradhan divided treasury, foreign policy, defense, and justice cleanly among specialist ministers.'
        ],
        moralOrSignificance: 'Strategic agility, naval foresight, and ethical care for ordinary farmers inspire lasting freedom.',
        illustration: img('medieval_history', 7),
        recap: ['Shivaji Maharaj was crowned Chhatrapati at Raigad in 1674.', 'He established a disciplined navy and the Ashtapradhan ministerial council.', 'Ethical military conduct protected civilians across campaigns.']
      },
      {
        id: 'med_ch10',
        chapterNumber: 10,
        title: 'Ahoms of Assam, Sikhs & Regional Resilience',
        introduction:
          'Medieval India’s resilience shone brightly in Assam’s river fleets, Guru Gobind Singh’s Khalsa, and Ahilyabai Holkar’s stewardship.',
        paragraphs: [
          'Far in the northeast along the Brahmaputra, the Ahom Kingdom governed Assam for nearly 600 years (1228–1826). In the 1671 Battle of Saraighat, fearless general Lachit Borphukan outmaneuvered numerically vast forces through riverine navy traps and guerrilla embankments.',
          'In Punjab, Guru Gobind Singh Ji established the Khalsa Panth in 1699 at Anandpur Sahib, uniting spiritual fearlessness with saint-soldier service (Sant-Sipahi). Later, Maharaja Ranjit Singh unified Punjab into a prosperous modernizing state.',
          'In central India, Maratha stateswoman Rajmata Ahilyabai Holkar of Maheshwar governed for thirty serene years—sponsoring roads, wells, and temples across India from Somnath to Varanasi.'
        ],
        characters: ['Lachit Borphukan', 'Guru Gobind Singh Ji', 'Ahilyabai Holkar', 'Peshwa Bajirao I'],
        mainEvents: ['Battle of Saraighat (1671)', 'Founding of Khalsa at Anandpur Sahib (1699)', 'Ahilyabai Holkar’s civic works'],
        importantPlaces: ['Saraighat (Guwahati)', 'Anandpur Sahib', 'Maheshwar', 'Pune'],
        interestingFacts: [
          'Ahom historians maintained meticulous state chronicles called Buranjis written on bark strips.',
          'India’s National Defence Academy presents the Lachit Borphukan Gold Medal annually to its top cadet.'
        ],
        moralOrSignificance: 'Regional defenders and civic-minded rulers built India’s plural tapestry from Assam to Malwa.',
        illustration: img('medieval_history', 7),
        recap: ['Ahom commander Lachit Borphukan triumphed at Saraighat in 1671.', 'Guru Gobind Singh founded the Khalsa Panth in 1699.', 'Ahilyabai Holkar endowed infrastructure and heritage across India.']
      }
    ]
  },

  // =========================================================================
  // 5. MODERN INDIAN HISTORY (10 Chapters)
  // =========================================================================
  {
    categoryId: 'modern_history',
    categoryName: 'Modern Indian History',
    subtitle: 'Colonial Transformation, Social Reform & Birth of Modern India',
    epistemicNote:
      'Grounded in archival charters, parliamentary commissions, newspapers, reform journals, and constitutional records from 1498 through post-1947 nation-building.',
    chapters: [
      {
        id: 'mod_ch1',
        chapterNumber: 1,
        title: 'Sea Routes, Trading Companies & Colonial Conquest',
        introduction:
          'When Vasco da Gama anchored off Kozhikode in 1498, maritime spice trade gradually turned into rival European fortresses.',
        paragraphs: [
          'Portuguese, Dutch, French, and British trading companies initially sought royal permits from Indian rulers to establish coastal warehouses (factories) at Surat, Masulipatnam, Puducherry, and Hugli.',
          'Taking advantage of regional divisions after Mughal fragmentation, the British East India Company shifted from commerce to territorial conquest—turning victory at Plassey (1757) and Buxar (1764) into Diwani tax rights over prosperous Bengal.',
          'Later through Wellesley’s Subsidiary Alliance and Dalhousie’s Doctrine of Lapse, autonomous Indian states were rapidly annexed while India’s thriving handloom exports were crushed by one-way industrial tariffs.'
        ],
        characters: ['Siraj ud-Daulah', 'Rani Velu Nachiyar', 'Tipu Sultan', 'Marthanda Varma'],
        mainEvents: ['Battle of Colachel (1741)', 'Battles of Plassey (1757) & Buxar (1764)', 'Drain of Wealth & industrial de-industrialization'],
        importantPlaces: ['Calicut (Kozhikode)', 'Murshidabad', 'Srirangapatna', 'Surat'],
        interestingFacts: [
          'King Marthanda Varma of Travancore decisively defeated the Dutch East India Company at Colachel in 1741.',
          'Bengal’s muslin weavers once clothed European courts before discriminatory tariffs impoverished Bengal’s artisan towns.'
        ],
        moralOrSignificance: 'Internal unity and industrial self-reliance are essential safeguards of sovereignty.',
        illustration: img('modern_history', 1),
        recap: ['Vasco da Gama reached Calicut in 1498.', 'Plassey (1757) and Buxar (1764) established East India Company tax control in Bengal.', 'Early Indian rulers like Marthanda Varma and Rani Velu Nachiyar resisted European arms.']
      },
      {
        id: 'mod_ch2',
        chapterNumber: 2,
        title: 'The 19th-Century Indian Renaissance & Social Reform',
        introduction:
          'Deeply examining their own society, fearless Indian reformers championed education, women’s dignity, and print journalism.',
        paragraphs: [
          'In 1828, scholar Raja Ram Mohan Roy founded the Brahmo Samaj in Kolkata—using ancient Upanishadic texts alongside modern reasoning to campaign successfully against Sati (1829) and defend freedom of the press.',
          'Pioneering social justice in Maharashtra, Jyotirao Phule and Savitribai Phule opened India’s first school for girls in Pune in 1848 despite hostility, forming the Satyashodhak Samaj to challenge caste exclusion.',
          'Alongside Ishwar Chandra Vidyasagar’s fight for widow remarriage (1856) and Swami Dayananda Saraswati’s Arya Samaj Vedic education drive, modern print newspapers awakened civic conscience nationwide.'
        ],
        characters: ['Raja Ram Mohan Roy', 'Savitribai Phule', 'Jyotirao Phule', 'Ishwar Chandra Vidyasagar'],
        mainEvents: ['Founding of Brahmo Samaj (1828) & Sati abolition (1829)', 'First girls’ school at Bhide Wada, Pune (1848)', 'Widow Remarriage Act (1856)'],
        importantPlaces: ['Kolkata (Calcutta)', 'Pune (Bhide Wada)', 'Mumbai'],
        interestingFacts: [
          'Savitribai Phule carried a spare sari in her bag because opponents threw mud at her while she walked to teach girls.',
          'Ishwar Chandra Vidyasagar authored Barnaparichay, still used as a Bengali primer.'
        ],
        moralOrSignificance: 'True national revival begins when girls learn freely and social injustice ends inside society itself.',
        illustration: img('modern_history', 2),
        recap: ['Raja Ram Mohan Roy championed press freedom and women’s rights.', 'Savitribai and Jyotirao Phule opened a pioneering girls’ school in 1848.', 'Vidyasagar secured the Widow Remarriage Act of 1856.']
      },
      {
        id: 'mod_ch3',
        chapterNumber: 3,
        title: '1857: The Great Uprising Across Northern & Central India',
        introduction:
          'Simmering peasant hardship, annexed crowns, and military disrespect ignited an unprecedented storm across regiments and towns.',
        paragraphs: [
          'Earlier local uprisings—from Sannyasi rebellions to Paika resistance in Odisha and Santhal Hul led by Sidhu and Kanhu Murmu (1855)—revealed widespread rural anger against colonial land revenue.',
          'In May 1857 at Meerut, sepoys revolted and marched to Delhi, sparking coordinated uprisings across Kanpur, Lucknow, Jhansi, Bareilly, and Arrah led by Rani Lakshmibai, Nana Saheb, Tatya Tope, Begum Hazrat Mahal, and eighty-year-old Kunwar Singh.',
          'Though suppressed by superior telegraph and artillery coordination in 1858, the uprising ended East India Company rule—shifting India directly under the British Crown via the Queen’s Proclamation of 1858.'
        ],
        characters: ['Mangal Pandey', 'Rani Lakshmibai', 'Begum Hazrat Mahal', 'Kunwar Singh', 'Tatya Tope'],
        mainEvents: ['Meerut mutiny (May 10, 1857)', 'Defense of Jhansi & Lucknow', 'Government of India Act 1858'],
        importantPlaces: ['Meerut', 'Delhi', 'Jhansi', 'Lucknow', 'Arrah'],
        interestingFacts: [
          'Tribal Santhal leaders Sidhu and Kanhu mobilized thousands in 1855 before the 1857 uprising.',
          'Railways and electric telegraph lines laid in the 1850s played a major logistical role during colonial suppression.'
        ],
        moralOrSignificance: 'Shared sacrifice across Hindu, Muslim, tribal, and peasant groups birthed lasting national solidarity.',
        illustration: img('modern_history', 3),
        recap: ['The 1857 uprising erupted in Meerut on May 10.', 'Rani Lakshmibai, Begum Hazrat Mahal, and Kunwar Singh led major fronts.', 'Company rule ended in 1858 with the Crown takeover.']
      },
      {
        id: 'mod_ch4',
        chapterNumber: 4,
        title: 'Economic Critique, Congress Founding & Swadeshi Wave',
        introduction:
          'Statistically auditing imperial budgets, early Indian economists exposed how India’s prosperity was systematically exported abroad.',
        paragraphs: [
          'Grand Old Man of India Dadabhai Naoroji published "Poverty and Un-British Rule in India," quantifying the Drain of Wealth—showing taxes extracted from famine-struck peasants funded foreign wars and British pensions.',
          'Founded in Mumbai in December 1885 under W.C. Bonnerjee, the Indian National Congress initially pursued constitutional petitions alongside Gopal Krishna Gokhale, soon energized by Assertive Nationalists Lal-Bal-Pal (Lala Lajpat Rai, Bal Gangadhar Tilak, Bipin Chandra Pal).',
          'When Lord Curzon partitioned Bengal in 1905 to weaken unity, citizens launched the Swadeshi and Boycott Movement—burning foreign cloth, opening national schools, and weaving indigenous goods.'
        ],
        characters: ['Dadabhai Naoroji', 'Bal Gangadhar Tilak', 'Gopal Krishna Gokhale', 'Surendranath Banerjee'],
        mainEvents: ['Drain of Wealth theory', 'Founding of Indian National Congress (1885)', 'Anti-Partition Swadeshi Movement (1905)'],
        importantPlaces: ['Gokuldas Tejpal College (Mumbai)', 'Kolkata', 'Pune'],
        interestingFacts: [
          'Dadabhai Naoroji became the first Asian elected Member of the British Parliament in 1892.',
          'Rabindranath Tagore promoted Raksha Bandhan across Bengal in 1905 as a gesture of unity against partition.'
        ],
        moralOrSignificance: 'Self-reliance (Swadeshi) begins by understanding economic truth and building domestic capability.',
        illustration: img('modern_history', 4),
        recap: ['Dadabhai Naoroji formulated the Drain of Wealth economic critique.', 'The Indian National Congress was founded in 1885.', 'The 1905 Partition of Bengal triggered the mass Swadeshi movement.']
      },
      {
        id: 'mod_ch5',
        chapterNumber: 5,
        title: 'Gandhian Era: Satyagraha & Non-Cooperation',
        introduction:
          'Returning from South Africa in 1915, Mohandas Karamchand Gandhi carried a quiet moral method that drew millions of farmers and students into public life.',
        paragraphs: [
          'Through localized Satyagrahas at Champaran (1917, freeing indigo farmers), Ahmedabad textile mills, and Kheda (1918), Gandhi proved disciplined non-violent truth-force could compel colonial relief without arms.',
          'Following the oppressive Rowlatt Act and the tragic 1919 Jallianwala Bagh massacre in Amritsar, India erupted in grief. In 1920, Gandhi launched the Non-Cooperation Movement—urging citizens to return titles, boycott colonial courts, spin Khadi, and build national colleges like Jamia Millia Islamia and Gujarat Vidyapith.',
          'Alongside social movements by Sri Narayana Guru in Kerala and Dr. B.R. Ambedkar’s Mahad Satyagraha for water dignity (1927), freedom meant internal equality as much as political sovereignty.'
        ],
        characters: ['Mahatma Gandhi', 'Dr. Rajendra Prasad', 'Dr. B.R. Ambedkar', 'Maulana Abul Kalam Azad'],
        mainEvents: ['Champaran Satyagraha (1917)', 'Jallianwala Bagh tragedy (April 13, 1919)', 'Non-Cooperation & Khadi (1920–1922)'],
        importantPlaces: ['Champaran (Bihar)', 'Amritsar', 'Sabarmati Ashram', 'Mahad'],
        interestingFacts: [
          'Outraged by Jallianwala Bagh, poet Rabindranath Tagore renounced his British Knighthood in protest.',
          'Charkha spinning made everyday cloth a visible badge of solidarity uniting villages and cities.'
        ],
        moralOrSignificance: 'Moral courage rooted in non-violence transforms ordinary citizens into unstoppable history-makers.',
        illustration: img('modern_history', 5),
        recap: ['Champaran (1917) was Gandhi’s first major Satyagraha in India.', 'Tagore returned his Knighthood after the 1919 Jallianwala Bagh massacre.', 'Non-Cooperation popularized Khadi and national schools.']
      },
      {
        id: 'mod_ch6',
        chapterNumber: 6,
        title: 'Purna Swaraj, the Dandi Salt March & Civil Disobedience',
        introduction:
          'Why did a handful of humble white sea salt shake an empire spanning continents?',
        paragraphs: [
          'After an all-British Simon Commission insulted Indian leaders by excluding every Indian member (1928)—during whose protests Lala Lajpat Rai suffered fatal blows—youth leaders Jawaharlal Nehru and Subhas Chandra Bose led the 1929 Lahore Session declaring Purna Swaraj (Complete Independence), hoisting the tricolour along the Ravi River.',
          'Seeking a universal symbol touching every kitchen regardless of caste or creed, Gandhi walked 385 kilometers from Sabarmati Ashram to coastal Dandi in March–April 1930, picking up natural salt in defiance of the British Salt Tax.',
          'Simultaneously, Khan Abdul Ghaffar Khan’s Khudai Khidmatgars in the northwest, Sarojini Naidu at Dharasana Salt Works, and brave 13-year-old Rani Gaidinliu in Nagaland/Manipur carried defiance nationwide.'
        ],
        characters: ['Mahatma Gandhi', 'Jawaharlal Nehru', 'Sarojini Naidu', 'Khan Abdul Ghaffar Khan'],
        mainEvents: ['Purna Swaraj resolution at Lahore (Dec 1929)', '24-day Dandi Salt March (March–April 1930)', 'Nationwide Civil Disobedience'],
        importantPlaces: ['Lahore (Ravi River)', 'Sabarmati to Dandi', 'Peshawar'],
        interestingFacts: [
          'On the Dandi route, thousands resigned village headships and women led salt-making marches for the first time at massive scale.',
          'January 26 was first celebrated as Purna Swaraj Day starting 1930—which later inspired choosing January 26, 1950 as Republic Day!'
        ],
        moralOrSignificance: 'Shared daily necessities like salt can unite an entire diverse nation behind freedom.',
        illustration: img('modern_history', 6),
        recap: ['The 1929 Lahore Congress adopted Purna Swaraj (Complete Independence).', 'Gandhi reached Dandi on April 6, 1930, breaking the Salt Law.', 'January 26 originated as Independence Pledge Day in 1930.']
      },
      {
        id: 'mod_ch7',
        chapterNumber: 7,
        title: 'Constitutional Debates, World War II & Quit India',
        introduction:
          'When World War II engulfed continents, India refused to surrender its own democratic consent.',
        paragraphs: [
          'The Government of India Act 1935 introduced provincial autonomy, leading elected Indian ministries to take office briefly in 1937 before resigning in protest when the Viceroy declared India at war in 1939 without consulting Indian legislatures.',
          'In August 1942 at Mumbai’s Gowalia Tank Maidan, Mahatma Gandhi issued the historic "Do or Die" call launching the Quit India Movement. When top leaders were jailed overnight, young underground organizers—Aruna Asaf Ali, Jayaprakash Narayan, Ram Manohar Lohia, and Usha Mehta running a secret Congress Radio—kept defiance alive.',
          'In Satara (Patri Sarkar), Ballia, and Tamluk, citizens formed short-lived parallel people’s governments showing colonial rule had lost moral legitimacy forever.'
        ],
        characters: ['Mahatma Gandhi', 'Aruna Asaf Ali', 'Usha Mehta', 'Jayaprakash Narayan'],
        mainEvents: ['1937 Provincial Ministries', 'Quit India Resolution (August 8, 1942)', 'Secret Congress Radio & parallel local governments'],
        importantPlaces: ['Gowalia Tank (Mumbai)', 'Satara', 'Tamluk', 'Ballia'],
        interestingFacts: [
          'Aruna Asaf Ali hoisted the tricolour at Gowalia Tank on August 9, 1942 after senior leaders were arrested.',
          'Usha Mehta operated underground Voice of Freedom radio broadcasts evading colonial police vans across Mumbai.'
        ],
        moralOrSignificance: 'Grassroots civic leadership steps forward fearlessly whenever top leadership is imprisoned.',
        illustration: img('modern_history', 5),
        recap: ['Quit India began on August 8–9, 1942 in Mumbai.', 'Aruna Asaf Ali and Usha Mehta led fearless underground resistance.', 'Local parallel governments formed in Satara, Tamluk, and Ballia.']
      },
      {
        id: 'mod_ch8',
        chapterNumber: 8,
        title: 'INA, Naval Mutiny & the Dawn of August 15, 1947',
        introduction:
          'From Southeast Asian jungles to Bombay naval decks, unmistakable solidarity signaled the end of colonial rule.',
        paragraphs: [
          'Reorganizing the Indian National Army (Azad Hind Fauj) in Singapore in 1943, Netaji Subhas Chandra Bose established the Provisional Government of Free India—featuring the all-women Rani of Jhansi Regiment under Captain Lakshmi Sahgal—and raised the banner of "Delhi Chalo" across Manipur and Kohima.',
          'After WWII ended in 1945, public Red Fort trials of INA officers Sahgal, Shah Nawaz Khan, and Dhillon united the entire country, followed in February 1946 by the Royal Indian Navy ratings uprising in Mumbai and Karachi.',
          'Convinced colonial control could no longer hold, Britain transferred power under heavy tragedy of Partition. At midnight on August 14–15, 1947, Jawaharlal Nehru spoke of India’s "Tryst with Destiny" as free India awoke.'
        ],
        characters: ['Netaji Subhas Chandra Bose', 'Captain Lakshmi Sahgal', 'Jawaharlal Nehru', 'Dr. Rajendra Prasad'],
        mainEvents: ['Azad Hind Government (1943) & Imphal-Kohima campaign', 'Red Fort INA Trials & 1946 RIN Uprising', 'Independence & Partition (August 15, 1947)'],
        importantPlaces: ['Singapore', 'Moirang (Manipur)', 'Red Fort (Delhi)', 'Parliament House'],
        interestingFacts: [
          'The INA raised India’s tricolour on Indian mainland soil at Moirang, Manipur in April 1944.',
          'Mahatma Gandhi spent August 15, 1947 fasting and praying for communal peace in Kolkata rather than attending Delhi’s celebrations.'
        ],
        moralOrSignificance: 'Freedom arrived through countless converging struggles—never forgetting the pain of Partition.',
        illustration: img('modern_history', 7),
        recap: ['Netaji formed the Azad Hind Government in 1943 with the Rani of Jhansi Regiment.', 'The 1946 Royal Indian Navy strike accelerated British withdrawal.', 'India gained independence on August 15, 1947.']
      },
      {
        id: 'mod_ch9',
        chapterNumber: 9,
        title: 'Sardar Patel & Uniting 560+ Princely States',
        introduction:
          'At independence, over 560 princely states scattered like puzzle pieces across the map threatened to fracture the new republic.',
        paragraphs: [
          'Appointed Deputy Prime Minister and Home Minister, Sardar Vallabhbhai Patel alongside civil servant V.P. Menon worked around the clock with diplomacy, realism, and patient resolve to persuade rulers to sign Instruments of Accession.',
          'Within weeks—and swiftly integrating stubborn holdouts like Junagadh and Hyderabad—over 560 diverse territories merged seamlessly into the Indian Union, avoiding balkanization.',
          'Simultaneously, millions of Partition refugees were sheltered and rehabilitated, elections with universal adult franchise were prepared across 173 million voters in 1951–52, and democracy took root where skeptics predicted chaos.'
        ],
        characters: ['Sardar Vallabhbhai Patel', 'V.P. Menon', 'Sukumar Sen (First CEC)'],
        mainEvents: ['Integration of 560+ Princely States (1947–48)', 'Operation Polo in Hyderabad', 'First General Elections (1951–52) with Universal Adult Suffrage'],
        importantPlaces: ['New Delhi', 'Junagadh', 'Hyderabad', 'Kashmir'],
        interestingFacts: [
          'First Chief Election Commissioner Sukumar Sen pioneered colour-coded and picture-symbol ballot boxes so every citizen regardless of literacy could vote independently.',
          'India adopted Universal Adult Franchise from Day One—ahead of several long-established democracies.'
        ],
        moralOrSignificance: 'Firm diplomacy united a fractured map, while fearless faith in ordinary voters built democracy.',
        illustration: img('modern_history', 6),
        recap: ['Sardar Patel and V.P. Menon integrated 560+ princely states.', 'First Chief Election Commissioner Sukumar Sen led the 1951–52 general election.', 'India granted universal voting rights immediately upon becoming a Republic.']
      },
      {
        id: 'mod_ch10',
        chapterNumber: 10,
        title: 'Nation-Building: Science, Green Revolution & Space Age',
        introduction:
          'From importing grain in the 1960s to launching lunar rovers, post-1947 India steadily built institutional foundations.',
        paragraphs: [
          'Post-independence nation-builders focused on education and public institutions: the Indian Institutes of Technology (IITs), AIIMS, Homi Bhabha’s nuclear research foundations, and Dr. Vikram Sarabhai establishing ISRO—starting by transporting rocket parts on bicycles in Thumba.',
          'Facing severe droughts in the 1960s, agricultural scientist M.S. Swaminathan partnered with farmers in the Green Revolution alongside Dr. Verghese Kurien’s Amul cooperative White Revolution—transforming India into a food- and milk-surplus nation.',
          'Entering the 21st century through digital public infrastructure, Chandrayaan lunar landings, and Aditya-L1 solar missions, modern India stands upon centuries of curiosity and reform.'
        ],
        characters: ['Dr. Vikram Sarabhai', 'Dr. Homi Bhabha', 'Dr. M.S. Swaminathan', 'Dr. Verghese Kurien', 'Dr. A.P.J. Abdul Kalam'],
        mainEvents: ['Founding of ISRO & IITs', 'Green Revolution & Operation Flood White Revolution', 'Chandrayaan-3 South Pole Landing'],
        importantPlaces: ['Thumba Equatorial Launch Station', 'Anand (Amul)', 'Bengaluru', 'Sriharikota'],
        interestingFacts: [
          'Amul’s dairy cooperative model empowered millions of rural women smallholders across India.',
          'India’s Mars Orbiter Mission (Mangalyaan, 2013) became the first Asian spacecraft to enter Martian orbit on its maiden attempt.'
        ],
        moralOrSignificance: 'Scientific institutions paired with farmer cooperatives transform scarcity into global capability.',
        illustration: img('modern_history', 7),
        recap: ['Dr. Vikram Sarabhai pioneered India’s space program.', 'M.S. Swaminathan and Verghese Kurien led the Green and White Revolutions.', 'Public research institutions anchored India’s scientific growth.']
      }
    ]
  }
];
