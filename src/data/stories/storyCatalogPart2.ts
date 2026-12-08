import { CategoryStoryCollection } from './storyTypes';

const img = (cat: string, idx: number) =>
  `/assets/categories/${cat}/opening_0${((idx - 1) % 7) + 1}.webp`;

export const STORY_COLLECTIONS_PART_2: CategoryStoryCollection[] = [
  // =========================================================================
  // 6. INDIAN FREEDOM FIGHTERS (10 Chapters)
  // =========================================================================
  {
    categoryId: 'freedom_fighters',
    categoryName: 'Indian Freedom Fighters',
    subtitle: 'Lives, Courage & Sacrifice of India’s Liberty Torchbearers',
    epistemicNote:
      'Based on documented biographies, letters, trial transcripts, and archival records, these chapters honor diverse regional, tribal, women, and revolutionary freedom fighters.',
    chapters: [
      {
        id: 'ff_ch1',
        chapterNumber: 1,
        title: 'Rani Lakshmibai & Early Sovereign Defenders',
        introduction:
          'Before 20th-century mass movements took shape, brave rulers from southern queens to Bundelkhand refused annexation.',
        paragraphs: [
          'Nearly seventy years before 1857, Queen Rani Velu Nachiyar of Sivagangai became the first Indian queen to defeat East India Company forces in 1780 alongside commander Kuyili—recovering her kingdom through strategic alliances.',
          'Later in 1824, Rani Chennamma of Kittur led armed resistance against the Doctrine of Lapse in Karnataka—inspiring generations long before Dalhousie codified the policy.',
          'In 1857, Manikarnika Tambe—famed as Rani Lakshmibai of Jhansi—refused to surrender her city under the Doctrine of Lapse, fighting fiercely on horseback with her young adopted son tied safely on her back until falling in battle near Gwalior in June 1858.'
        ],
        characters: ['Rani Lakshmibai', 'Rani Velu Nachiyar', 'Kittur Rani Chennamma', 'Jhalkari Bai'],
        mainEvents: ['Sivagangai defense (1780)', 'Kittur resistance (1824)', 'Defense of Jhansi & Gwalior (1857–58)'],
        importantPlaces: ['Jhansi Fort', 'Gwalior', 'Sivagangai', 'Kittur'],
        interestingFacts: [
          'Jhalkari Bai served in Jhansi’s women’s Durga Dal army and disguised herself as Queen Lakshmibai to help the queen escape.',
          'Sir Hugh Rose, commander of the opposing force, described Rani Lakshmibai as "the most dangerous of all rebel leaders."'
        ],
        moralOrSignificance: 'True fearlessness respects neither empire size nor gender boundaries when defending home and dignity.',
        illustration: img('freedom_fighters', 1),
        recap: ['Rani Velu Nachiyar reclaimed Sivagangai in 1780.', 'Rani Chennamma resisted annexation in Kittur in 1824.', 'Rani Lakshmibai defended Jhansi heroically during 1857–58.']
      },
      {
        id: 'ff_ch2',
        chapterNumber: 2,
        title: 'Birsa Munda & Alluri Sitarama Raju: Tribal Forest Champions',
        introduction:
          'Deep in mineral-rich forests, indigenous leaders rose earliest against land dispossession and forced forest laws.',
        paragraphs: [
          'Born in Ulihatu in the Chotanagpur plateau, Birsa Munda witnessed tribal farmers stripped of hereditary Khuntkatti forest lands and trapped in exploitative debt. Launching the Ulgulan ("Great Tumult") in 1899–1900, Birsa inspired ethical self-reform and fearless resistance.',
          'Though Birsa died tragically young at age 25 in Ranchi Jail (1900), his sacrifice compelled the colonial government to pass the Chotanagpur Tenancy Act of 1908 protecting tribal land rights.',
          'Decades later in Andhra Pradesh’s Rampa hills (1922–1924), Alluri Sitarama Raju organized guerrilla defenses protecting tribal farmers from the repressive Madras Forest Act.'
        ],
        characters: ['Bhagwan Birsa Munda', 'Alluri Sitarama Raju', 'Tantya Bhil', 'Tilka Manjhi'],
        mainEvents: ['Ulgulan Movement (1899–1900)', 'Chotanagpur Tenancy Act (1908)', 'Rampa Rebellion (1922–1924)'],
        importantPlaces: ['Ulihatu & Khunti (Jharkhand)', 'Dombari Hill', 'Rampa Agency (Andhra Pradesh)'],
        interestingFacts: [
          'India commemorates November 15—Birsa Munda’s birth anniversary—annually as Janjatiya Gaurav Diwas.',
          'Birsa Munda’s portrait hangs respectfully inside India’s Central Hall of Parliament.'
        ],
        moralOrSignificance: 'Protecting forests, ecological dignity, and indigenous land rights has always stood at the heart of freedom.',
        illustration: img('freedom_fighters', 2),
        recap: ['Birsa Munda led the Ulgulan tribal uprising in 1899–1900.', 'His sacrifice led to the Chotanagpur Tenancy Act of 1908.', 'Alluri Sitarama Raju championed tribal forest freedom in Andhra hills.']
      },
      {
        id: 'ff_ch3',
        chapterNumber: 3,
        title: 'Lokmanya Tilak & Lala Lajpat Rai: Swaraj as Birthright',
        introduction:
          'Moving politics out of polite drawing rooms into crowded festivals and newspapers transformed public consciousness.',
        paragraphs: [
          'Scholar-journalist Bal Gangadhar Tilak founded Kesari (in Marathi) and Mahratta (in English) to awaken political literacy, popularized public Ganeshotsav and Shivaji festivals to unite neighborhoods, and declared proudly: "Swaraj is my birthright, and I shall have it!"',
          'Together with Punjab Kesari ("Lion of Punjab") Lala Lajpat Rai and orator Bipin Chandra Pal, the Lal-Bal-Pal trio championed Swadeshi boycotts and national universities.',
          'Enduring six years of solitary exile in Mandalay Prison (where he wrote Gita Rahasya), Tilak never softened his love for liberty; years later, Lala Lajpat Rai died boldly after leading peaceful anti-Simon Commission marches in Lahore.'
        ],
        characters: ['Bal Gangadhar Tilak', 'Lala Lajpat Rai', 'Bipin Chandra Pal'],
        mainEvents: ['Kesari & Mahratta newspapers', 'Home Rule League (1916)', 'Simon Go Back protest (1928)'],
        importantPlaces: ['Pune', 'Mandalay Prison', 'Lahore'],
        interestingFacts: [
          'While imprisoned in Mandalay Burma, Tilak composed the philosophical commentary "Gita Rahasya" centered on selfless action.',
          'Lala Lajpat Rai also helped establish the Punjab National Bank and Dayanand Anglo-Vedic (DAV) educational network.'
        ],
        moralOrSignificance: 'Educated citizens who understand their civic rights refuse passive subjecthood.',
        illustration: img('freedom_fighters', 3),
        recap: ['Lokmanya Tilak declared Swaraj his birthright and launched Kesari.', 'Lal-Bal-Pal united Maharashtra, Punjab, and Bengal behind Swadeshi.', 'Lala Lajpat Rai helped build indigenous schools and banking.']
      },
      {
        id: 'ff_ch4',
        chapterNumber: 4,
        title: 'Shaheed Bhagat Singh, Sukhdev, Rajguru & Chandrashekhar Azad',
        introduction:
          'Steeped in history libraries rather than hatred, young revolutionaries sought an egalitarian republic free of exploitation.',
        paragraphs: [
          'Formed by Ram Prasad Bismil, Ashfaqulla Khan, and Chandrashekhar Azad—and later deepened ideologically by Bhagat Singh into the Hindustan Socialist Republican Association (HSRA)—revolutionary youth aimed to dismantle colonial apathy.',
          'Choosing dramatic protest in April 1929 in Delhi’s Central Assembly with Batukeshwar Dutt, Bhagat Singh threw harmless smoke-noise devices along with leaflets ("To make the deaf hear") and voluntarily courted arrest to argue freedom inside courtrooms.',
          'Writing his essay "Why I Am an Atheist" and reading dozens of world-history books before facing execution alongside Sukhdev and Rajguru on March 23, 1931—while Azad died fighting alone at Alfred Park—they inspired the fearless cry "Inquilab Zindabad!"'
        ],
        characters: ['Shaheed Bhagat Singh', 'Chandrashekhar Azad', 'Rajguru', 'Sukhdev', 'Ashfaqulla Khan'],
        mainEvents: ['Kakori Train Action (1925)', 'HSRA & Central Assembly Protest (1929)', 'Martyrdom on March 23, 1931'],
        importantPlaces: ['Khatkar Kalan', 'Lahore Central Jail', 'Alfred Park (Prayagraj)'],
        interestingFacts: [
          'Even at the gallows, Bhagat Singh asked his jailer permission to finish reading the chapter in his book.',
          'Ram Prasad Bismil and Ashfaqulla Khan left a shining legacy of Hindu-Muslim brotherhood in the Kakori struggle.'
        ],
        moralOrSignificance: 'True courage studies ideas deeply, values equality, and stands unflinchingly for principle.',
        illustration: img('freedom_fighters', 4),
        recap: ['HSRA was reorganized under Bhagat Singh and Chandrashekhar Azad.', 'Bhagat Singh, Rajguru, and Sukhdev were martyred on March 23, 1931.', 'March 23 is honored annually as Shaheed Diwas.']
      },
      {
        id: 'ff_ch5',
        chapterNumber: 5,
        title: 'Netaji Subhas Chandra Bose & the Azad Hind Fauj',
        introduction:
          'Resigning from the elite Indian Civil Service out of loyalty to India’s dignity, Subhas Chandra Bose pursued total independence without compromise.',
        paragraphs: [
          'Passing 4th in the prestigious ICS exam in England only to resign immediately, Subhas Chandra Bose wrote that service to an unfree administration conflicted with India’s honor. Rising to Congress President at Haripura (1938) and Tripuri (1939), he envisioned modern industrial planning.',
          'Escaping close house arrest in Kolkata in January 1941 disguised as Pathan traveler Ziauddin through Kabul and Europe, Netaji later journeyed by submarine to Southeast Asia in 1943.',
          'Taking command of the Indian National Army (Azad Hind Fauj) inspired earlier by Rash Behari Bose and Mohan Singh, Netaji coined the timeless greeting "Jai Hind" and rallied troops with "Give me blood, and I shall give you freedom!"'
        ],
        characters: ['Netaji Subhas Chandra Bose', 'Captain Lakshmi Sahgal', 'Rash Behari Bose', 'Shahnawaz Khan'],
        mainEvents: ['ICS Resignation & Haripura Presidency', 'Great Escape from Kolkata (1941)', 'INA & Azad Hind Government (1943)'],
        importantPlaces: ['Cuttack', 'Kolkata (Elgin Road)', 'Singapore', 'Imphal-Kohima'],
        interestingFacts: [
          'Netaji named INA brigades after Mahatma Gandhi, Jawaharlal Nehru, Maulana Azad, and Rani Lakshmibai—honoring national unity.',
          'January 23 is celebrated in India as Parakram Diwas.'
        ],
        moralOrSignificance: 'Determined visionaries mobilize sacrifice across continents when liberty is non-negotiable.',
        illustration: img('freedom_fighters', 5),
        recap: ['Netaji resigned the ICS to join the freedom struggle.', 'He led the Azad Hind Fauj and popularized "Jai Hind."', 'All-women Rani of Jhansi Regiment served under Captain Lakshmi Sahgal.']
      },
      {
        id: 'ff_ch6',
        chapterNumber: 6,
        title: 'Mahatma Gandhi & Sarojini Naidu: Soul-Force of Freedom',
        introduction:
          'Turning spinning wheels, prayer songs, and quiet fearlessness into mass participation transformed the freedom struggle worldwide.',
        paragraphs: [
          'Mahatma Gandhi bridged urban lawyers and rural peasants alike—teaching that ends never justify unfair means and advocating Swaraj grounded in truth, village cleanliness, basic craft education, and dignity of marginalized communities.',
          'Beside him marched Sarojini Naidu—renowned poet ("Nightingale of India"), first Indian woman President of the Indian National Congress (Kanpur, 1925), and fearless leader who directed non-violent raids on Dharasana Salt Works in 1930.',
          'Standing unarmed under rain-soaked police lathis at Dharasana without raising a finger back shocked international reporters into revealing the moral bankruptcy of colonial rule.'
        ],
        characters: ['Mahatma Gandhi', 'Sarojini Naidu', 'Kasturba Gandhi', 'Kamladevi Chattopadhyay'],
        mainEvents: ['Dandi March & Dharasana Satyagraha (1930)', 'Sarojini Naidu Congress Presidency (1925)', 'First woman Governor of Uttar Pradesh (1947)'],
        importantPlaces: ['Sabarmati', 'Dharasana (Gujarat)', 'Sevagram (Wardha)'],
        interestingFacts: [
          'Sarojini Naidu addressed the 1947 Asian Relations Conference in New Delhi calling for friendly peace across Asia.',
          'Her birthday, February 13, is observed in India as National Women’s Day.'
        ],
        moralOrSignificance: 'Disciplined non-violence exposes injustice to the conscience of the whole world.',
        illustration: img('freedom_fighters', 6),
        recap: ['Sarojini Naidu was the first Indian woman Congress President (1925).', 'She led peaceful satyagrahis at Dharasana Salt Works in 1930.', 'Gandhi’s method united ordinary citizens across India.']
      },
      {
        id: 'ff_ch7',
        chapterNumber: 7,
        title: 'Sardar Patel & Khan Abdul Ghaffar Khan: Steadfast Organizers',
        introduction:
          'When monsoon floods crushed farmers’ harvests yet taxes doubled, unwavering organizers taught peasants peaceful strength.',
        paragraphs: [
          'In 1928 at Bardoli in Gujarat, lawyer Vallabhbhai Patel organized 87,000 farmers facing an unfair 22% tax hike—leading disciplined refusal so unified that even auctioned cows wouldn’t enter neighboring villages, earning him the people’s title "Sardar."',
          'Far in the North-West Frontier, tall Pashtun statesman Khan Abdul Ghaffar Khan ("Frontier Gandhi") formed over 100,000 non-violent Khudai Khidmatgars ("Servants of God"), transforming traditional feuding clans into peaceful civic servants wearing red-dyed tunics.',
          'Both organizers demonstrated that grassroots farmer discipline can prevail peacefully over bureaucratic coercion.'
        ],
        characters: ['Sardar Vallabhbhai Patel', 'Khan Abdul Ghaffar Khan', 'Vithalbhai Patel'],
        mainEvents: ['Bardoli Satyagraha victory (1928)', 'Formation of Khudai Khidmatgar ("Red Shirts", 1929)', 'Integration of India (1947–48)'],
        importantPlaces: ['Bardoli (Gujarat)', 'Charsadda & Peshawar'],
        interestingFacts: [
          'Khan Abdul Ghaffar Khan was the first non-Indian awarded the Bharat Ratna (1987).',
          'Sardar Patel’s birth anniversary, October 31, is celebrated as National Unity Day (Rashtriya Ekta Diwas).'
        ],
        moralOrSignificance: 'Organizational discipline and non-violent courage protect ordinary farmers from fear.',
        illustration: img('freedom_fighters', 7),
        recap: ['Vallabhbhai Patel earned the title "Sardar" in the 1928 Bardoli Satyagraha.', 'Khan Abdul Ghaffar Khan founded the peaceful Khudai Khidmatgar movement.', 'Both demonstrated extraordinary organizational discipline.']
      },
      {
        id: 'ff_ch8',
        chapterNumber: 8,
        title: 'Women Torchbearers: Bhikaji Cama to Rani Gaidinliu',
        introduction:
          'From hoisting India’s earliest flag abroad in 1907 to leading northeastern hills at age 13, women shaped every decade of freedom.',
        paragraphs: [
          'In August 1907 at Stuttgart, Germany, Parsi patriot Madam Bhikaji Cama unfurled an early tricolour reading "Vande Mataram," declaring to international delegates that colonial occupation violated justice.',
          'Inside Chittagong’s youth struggle, educator Pritilata Waddedar and Kalpana Datta stood shoulder to shoulder alongside Surya Sen; in Manipur-Nagaland forests, teenage Naga spiritual leader Rani Gaidinliu spent fourteen years in British prisons (1932–1947) for rallying tribal freedom.',
          'During Quit India, fearless 73-year-old Matangini Hazra marched holding the tricolour high in Tamluk until silenced by bullets, inspiring women volunteers in every district.'
        ],
        characters: ['Madam Bhikaji Cama', 'Rani Gaidinliu', 'Matangini Hazra', 'Pritilata Waddedar'],
        mainEvents: ['1907 Flag unfurled at Stuttgart', 'Heraka resistance in Northeast (1930s)', 'Quit India marches in Tamluk (1942)'],
        importantPlaces: ['Stuttgart', 'Manipur / Nagaland', 'Tamluk (Bengal)', 'Chittagong'],
        interestingFacts: [
          'Upon releasing Gaidinliu in 1947, Jawaharlal Nehru honored her as "Rani of the Nagas" for her unbroken teenage endurance.',
          'Matangini Hazra was affectionately called "Gandhi Buri" (Old Lady Gandhi) across Midnapore.'
        ],
        moralOrSignificance: 'Age and geography are no barrier when devotion to freedom burns brightly.',
        illustration: img('freedom_fighters', 4),
        recap: ['Madam Bhikaji Cama unfurled an early Indian flag at Stuttgart in 1907.', 'Rani Gaidinliu spent 14 years imprisoned for northeastern resistance.', 'Matangini Hazra marched fearlessly during Quit India at age 73.']
      },
      {
        id: 'ff_ch9',
        chapterNumber: 9,
        title: 'Builders of Social Conscience: Ambedkar, Azad & Rajagopalachari',
        introduction:
          'Political independence without social equality or constitutional liberty would remain incomplete.',
        paragraphs: [
          'Rising from childhood discrimination to earn doctorates at Columbia University and the London School of Economics, Dr. Bhimrao Ramji Ambedkar dedicated his life to annihilating caste—championing "Educate, Agitate, Organize" and guiding the Drafting Committee of India’s Constitution.',
          'Journalist-scholar Maulana Abul Kalam Azad launched Al-Hilal at age 24 to challenge communal division, became youngest Congress President in 1923, and served as Independent India’s first Education Minister building IITs, UGC, and cultural academies.',
          'Meanwhile, C. Rajagopalachari led Tamil Nadu’s 1930 Vedaranyam Salt Satyagraha and became Independent India’s first Indian Governor-General.'
        ],
        characters: ['Dr. B.R. Ambedkar', 'Maulana Abul Kalam Azad', 'C. Rajagopalachari', 'Chittaranjan Das'],
        mainEvents: ['Mahad Satyagraha (1927)', 'Vedaranyam Salt March (1930)', 'National education & Constitutional drafting'],
        importantPlaces: ['Mahad', 'Vedaranyam (Tamil Nadu)', 'Delhi', 'Kolkata'],
        interestingFacts: [
          'Maulana Azad’s birthday (November 11) is observed across India as National Education Day.',
          'Dr. Ambedkar’s advocacy ensured paid maternity leave and equal voting rights in constitutional design.'
        ],
        moralOrSignificance: 'Equality, learning, and constitutional law preserve freedom for every citizen.',
        illustration: img('freedom_fighters', 6),
        recap: ['Dr. B.R. Ambedkar fought caste injustice and chaired the Drafting Committee.', 'Maulana Azad became India’s first Education Minister.', 'C. Rajagopalachari led the southern Vedaranyam Salt Satyagraha.']
      },
      {
        id: 'ff_ch10',
        chapterNumber: 10,
        title: 'Unsung Coastal & Grassroots Heroes Across India',
        introduction:
          'Every town’s freedom monument whispers names history textbooks only briefly pause upon.',
        paragraphs: [
          'In Tamil Nadu, V.O. Chidambaram Pillai ("Kappalottiya Thamizhan") mortgaged everything to launch India’s own Swadeshi Steam Navigation Company competing with British shipping monopolies between Tuticorin and Colombo.',
          'In Karnataka, Mailara Mahadevappa, in Assam Kanaklata Barua—shot at age 17 while marching calmly to hoist the tricolour at Gohpur police station—and in Telangana Chakali Ilamma and Komaram Bheem stood bravely for peasant dignity.',
          'Hundreds of thousands of teachers, postal workers, printers, and village mothers sheltered fugitives quietly—proving India’s liberty belonged to the whole people.'
        ],
        characters: ['V.O. Chidambaram Pillai', 'Kanaklata Barua', 'Tiruppur Kumaran', 'Komaram Bheem'],
        mainEvents: ['Swadeshi Steam Navigation Company (1906)', 'Gohpur march by teenager Kanaklata Barua (1942)', 'Tiruppur Kumaran defending the flag (1932)'],
        importantPlaces: ['Thoothukudi (Tuticorin)', 'Gohpur (Assam)', 'Tiruppur', 'Adilabad'],
        interestingFacts: [
          'Kanaklata Barua was only 17 years old during the 1942 Quit India procession in Gohpur.',
          'Tiruppur Kumaran is celebrated as "Kodi Kaatha Kumaran" (Kumaran who guarded the flag even as he fell).'
        ],
        moralOrSignificance: 'Freedom endures when every generation remembers ordinary heroes alongside famous names.',
        illustration: img('freedom_fighters', 7),
        recap: ['V.O. Chidambaram Pillai launched the Swadeshi Steam Navigation Company.', 'Teenager Kanaklata Barua sacrificed her life in Assam during Quit India.', 'Grassroots courage across every region won independence.']
      }
    ]
  },

  // =========================================================================
  // 7. INDIAN CULTURE & HERITAGE (10 Chapters)
  // =========================================================================
  {
    categoryId: 'culture_heritage',
    categoryName: 'Indian Culture & Heritage',
    subtitle: 'Classical Dances, Temples, Music, Festivals & Living Crafts',
    epistemicNote:
      'Grounded in art history, UNESCO heritage documentation, Natya Shastra traditions, and regional craft archives across India’s diverse communities.',
    chapters: [
      {
        id: 'cul_ch1',
        chapterNumber: 1,
        title: 'Temple Traditions: Nagara, Dravida & Vesara',
        introduction:
          'Carved stone temples served not only as sanctuaries of prayer, but also as open libraries, music halls, and astronomical clocks.',
        paragraphs: [
          'Indian temple architecture evolved into three beloved classical styles: Nagara in northern India (curved pyramidal Shikhara towers crowned by a ribbed stone Amalaka, seen at Khajuraho and Konark), Dravida in southern India (stepped pyramid Vimanas and towering Gopuram gateways at Madurai and Thanjavur), and Vesara in Karnataka blending both styles.',
          'On Odisha’s coast stands the 13th-century Konark Sun Temple, envisioned as Surya’s twelve-paired stone chariot whose twenty-four intricately carved wheels function accurately as sundials tracking time by sunlight angles.',
          'Meanwhile, Gujarat’s Rani ki Vav stepwell demonstrates that everyday civic water storage could double as inverted subterranean sculpture galleries.'
        ],
        characters: ['Shilpi Stone Master-Builders', 'Narasimhadeva I (Konark)', 'Rani Udayamati'],
        mainEvents: ['Development of Nagara, Dravida & Vesara traditions', 'Construction of Konark Sun Temple (c. 1250 CE)', 'Preservation of Rani ki Vav stepwell'],
        importantPlaces: ['Konark (Odisha)', 'Khajuraho', 'Madurai Meenakshi Temple', 'Patan (Gujarat)'],
        interestingFacts: [
          'Rani ki Vav stepwell descends seven subterranean stories of sculpted panels and appears on India’s 100-rupee note.',
          'Konark’s giant carved chariot wheels measure nearly 3 meters wide and act as functional sundials.'
        ],
        moralOrSignificance: 'Sacred architecture transforms daily utility—sunlight and water—into shared civic wonder.',
        illustration: img('culture_heritage', 1),
        recap: ['Nagara (North), Dravida (South), and Vesara (Deccan) are major temple styles.', 'Konark Sun Temple is shaped like a 24-wheeled chariot sundial.', 'Rani ki Vav in Gujarat exemplifies sculpted stepwell architecture.']
      },
      {
        id: 'cul_ch2',
        chapterNumber: 2,
        title: 'Natya Shastra & the Eight Classical Dances',
        introduction:
          'Two thousand years ago, Sage Bharata Muni codified rhythm, hand mudras, and emotion (Rasa) in a timeless dramatic treatise.',
        paragraphs: [
          'India’s Sangeet Natak Akademi recognizes eight classical dance lineages drawing inspiration from Bharata Muni’s Natya Shastra: Bharatanatyam (Tamil Nadu), Kathak (North India), Kathakali & Mohiniyattam (Kerala), Odissi (Odisha), Kuchipudi (Andhra Pradesh), Manipuri (Manipur), and Sattriya (Assam).',
          'Using precise Mudras (symbolic hand gestures), footwork rhythms (Tala), and expressive Abhinaya facial storytelling, dancers embody epic tales without uttering a word.',
          'From Assam’s monastic Sattras nurtured by Srimanta Sankardev to Rukmini Devi Arundale’s 20th-century revitalization at Kalakshetra, classical dance remains a vibrant living art.'
        ],
        characters: ['Bharata Muni', 'Rukmini Devi Arundale', 'Birju Maharaj', 'Kelucharan Mohapatra', 'Srimanta Sankardev'],
        mainEvents: ['Composition of Natya Shastra', 'Codification of Mudras and Navarasas (9 emotions)', '20th-century classical revival'],
        importantPlaces: ['Chidambaram', 'Lucknow', 'Puri', 'Majuli Island (Assam)'],
        interestingFacts: [
          'Sattriya was preserved for over five centuries inside Majuli island’s Vaishnava monasteries (Sattras) before gaining classical recognition in 2000.',
          'Kathakali employs elaborate natural-pigment facial makeup (Pacha, Kathi, Kari) requiring up to four hours before curtains rise.'
        ],
        moralOrSignificance: 'Disciplined body expression communicates universal human emotions across language barriers.',
        illustration: img('culture_heritage', 2),
        recap: ['Bharata Muni authored the Natya Shastra.', 'Eight classical forms thrive across regions from Assam (Sattriya) to Kerala (Kathakali).', 'Mudras and Abhinaya turn gesture into silent poetry.']
      },
      {
        id: 'cul_ch3',
        chapterNumber: 3,
        title: 'Hindustani & Carnatic Classical Music',
        introduction:
          'Built on microtonal notes (Shrutis), melodic Ragas matched to hours of the day, and rhythmic Tala cycles, Indian music seeks inner stillness.',
        paragraphs: [
          'Sharing common Vedic Samaveda roots, Indian classical music diverged gently after the 13th century into Hindustani music (North India, blossoming around Dhrupad and Khayal ragas with sitar, sarod, tabla, bansuri) and Carnatic music (South India, anchored by structured Kriti compositions with mridangam, veena, and violin).',
          'In the 15th–16th centuries, Purandara Dasa ("Pitamaha of Carnatic Music") systematized foundational vocal lessons still practiced by beginners today, while the Carnatic Trinity—Tyagaraja, Muthuswami Dikshitar, and Syama Sastri—composed thousands of devotional gems.',
          'In modern concert halls globally, maestros such as Pandit Ravi Shankar, M.S. Subbulakshmi, Ustad Bismillah Khan, and Kishori Amonkar carried Indian ragas to international audiences.'
        ],
        characters: ['Purandara Dasa', 'Tyagaraja', 'Tansen', 'M.S. Subbulakshmi', 'Pandit Ravi Shankar'],
        mainEvents: ['Emergence of Hindustani & Carnatic schools', 'Contributions of Purandara Dasa & Carnatic Trinity', 'M.S. Subbulakshmi’s UN concert (1966)'],
        importantPlaces: ['Thiruvaiyaru', 'Gwalior', 'Varanasi', 'Chennai'],
        interestingFacts: [
          'M.S. Subbulakshmi was the first musician ever awarded the Bharat Ratna (1998) and sang at the United Nations.',
          'A single classical Raga evokes a distinct mood and seasonal hour—like Raga Bhairavi at dawn or Megh Malhar in monsoon rains.'
        ],
        moralOrSignificance: 'Harmony of disciplined scale and heartfelt improvisation awakens serenity.',
        illustration: img('culture_heritage', 3),
        recap: ['India’s two classical schools are Hindustani (North) and Carnatic (South).', 'Purandara Dasa designed foundational Carnatic pedagogy.', 'Raga creates melody while Tala governs rhythmic cycle.']
      },
      {
        id: 'cul_ch4',
        chapterNumber: 4,
        title: 'Seasonal Festivals Across Every Corner of India',
        introduction:
          'Tracing monsoon harvests, winter solstices, and spring blossoms, Indian festivals turn calendar rhythms into shared community joy.',
        paragraphs: [
          'Mid-January marks gratitude for the winter sun and fresh grain across India simultaneously—celebrated as Makar Sankranti in Gujarat and Maharashtra (kite skies & sesame sweets), Pongal in Tamil Nadu, Lohri in Punjab, and Magh Bihu in Assam.',
          'Spring brings colors of Holi and spring harvests like Baisakhi, Onam’s floral Pookkalam carpets and snake-boat races in Kerala, and Durga Puja pandal artistry in Bengal (recognized by UNESCO Intangible Heritage).',
          'Lights of Diwali, serene Chhath Puja honoring the setting and rising sun along riverbanks, Eid sharing sheer khurma, and Hornbill Festival celebrating Naga heritage weave India’s vibrant mosaic.'
        ],
        characters: ['Farming & Weaving Communities', 'Folk Balladeers', 'Boat-Race Rowers'],
        mainEvents: ['Harvest thanksgiving festivals (Pongal, Makar Sankranti, Bihu, Onam)', 'UNESCO-recognized Durga Puja & Kumbh traditions', 'Regional tribal & community gatherings'],
        importantPlaces: ['Alleppey (Onam Boat Race)', 'Kolkata', 'Madurai', 'Kohima (Kisama)'],
        interestingFacts: [
          'Kolkata’s Durga Puja was inscribed on UNESCO’s Representative List of Intangible Cultural Heritage in 2021.',
          'Almost every harvest festival pairs freshly boiled new rice with turmeric, sugarcane, and cattle gratitude.'
        ],
        moralOrSignificance: 'Gratitude toward sun, water, soil, and neighbors keeps communities joyful.',
        illustration: img('culture_heritage', 4),
        recap: ['Pongal, Makar Sankranti, Lohri, and Magh Bihu celebrate the January sun & harvest.', 'Onam welcomes Kerala’s harvest with Pookkalam carpets and Vallam Kali races.', 'Durga Puja is UNESCO-recognized intangible heritage.']
      },
      {
        id: 'cul_ch5',
        chapterNumber: 5,
        title: 'Ajanta, Sculptural Marvels & Folk Paintings',
        introduction:
          'Long before electric floodlights, artists polished copper shields to bounce sunlight deep inside dark rock caves to paint glowing murals.',
        paragraphs: [
          'Carved into a horseshoe-shaped basalt gorge above the Waghora River from 2nd century BCE to 6th century CE, the Ajanta Caves house breathtaking mineral-pigment frescoes depicting Jataka tales—highlighted by serene Padmapani and Vajrapani paintings.',
          'Across India’s homes flourished timeless folk art traditions painted by women on courtyard walls and paper: Madhubani (Mithila) intricate fish-and-peacock line work, Warli rice-paste geometric tribal dance triangles from Maharashtra, Pattachitra cloth-scroll narratives in Odisha, and Kalamkari natural-dyed pen paintings in Andhra.',
          'Today, these rural painters exhibit internationally while sustaining natural vegetable pigments.'
        ],
        characters: ['Ajanta Cave Guilds', 'Mithila Folk Artists (Sita Devi, Baua Devi)', 'Jivya Soma Mashe (Warli)'],
        mainEvents: ['Painting Ajanta tempera murals with lapis lazuli', 'Preservation of Warli & Madhubani village traditions', 'Living Pattachitra craft in Raghurajpur'],
        importantPlaces: ['Ajanta Caves', 'Madhubani (Bihar)', 'Raghurajpur (Odisha)', 'Palghar (Warli)'],
        interestingFacts: [
          'Ajanta’s brilliant blue pigment came all the way from Afghanistan via imported lapis lazuli trade.',
          'Warli artists traditionally use simple white rice paste mixed with water and gum upon red earth-washed walls.'
        ],
        moralOrSignificance: 'Art lives most deeply when villagers pass delicate motifs gently across generations.',
        illustration: img('culture_heritage', 5),
        recap: ['Ajanta Caves preserve world-renowned ancient mural frescoes.', 'Madhubani (Bihar) and Warli (Maharashtra) are iconic folk painting styles.', 'Pattachitra turns hand-prepared cloth into epic scrolls.']
      },
      {
        id: 'cul_ch6',
        chapterNumber: 6,
        title: 'Woven Heritage: Silk, Muslin, Pashmina & Handicrafts',
        introduction:
          'Before Industrial Revolution machines hummed, Indian handloom weavers turned cotton and wild silks into poetic fabrics sought across oceans.',
        paragraphs: [
          'Ancient Dhaka and Bengal artisans wove Jamdani muslin so gossamer-fine it earned poetic nicknames like "woven air," while Gujarat’s Patan Patola double-ikat silk required painstaking pre-dyeing of both warp and weft threads before a single shuttle flew.',
          'Each region mastered distinct textures: Banarasi zari brocade, Kanchipuram’s heavy mulberry silk with temple borders, Odisha’s Sambalpuri ikat, Assam’s golden Muga silk (endemic only to Assam!), Chanderi lightness, and Kashmir’s delicate Pashmina needle embroidery.',
          'Supporting handlooms protects zero-carbon rural artistry alongside woodcraft, Bidri silver-inlay metalware, and Blue Pottery of Jaipur.'
        ],
        characters: ['Patan Patola Families', 'Kanchipuram Weavers', 'Kashmiri Sozni Embroiderers'],
        mainEvents: ['Assam golden Muga silk GI heritage', 'Patan Patola double-ikat craft', 'National Handloom revival'],
        importantPlaces: ['Varanasi', 'Kanchipuram', 'Patan', 'Sualkuchi (Assam)'],
        interestingFacts: [
          'Assam’s golden Muga silk gleams brighter after every wash and holds Geographical Indication (GI) protection.',
          'Double-ikat Patan Patola weaving can take six months to a year per sari.'
        ],
        moralOrSignificance: 'Patience woven thread by thread preserves livelihoods alongside wearable art.',
        illustration: img('culture_heritage', 6),
        recap: ['Golden Muga silk is uniquely cultivated in Assam.', 'Patola from Patan uses intricate double-ikat dye mastery.', 'Kanchipuram and Banarasi silks exemplify India’s handloom diversity.']
      },
      {
        id: 'cul_ch7',
        chapterNumber: 7,
        title: 'Languages, Scripts & Living Oral Epics',
        introduction:
          'Twenty-two scheduled languages and hundreds of mother tongues form a harmonious choir connected by shared grammar and poetry.',
        paragraphs: [
          'Ancient India nourished two grand classical roots alongside diverse regional families: Indo-Aryan Sanskrit (refined analytically by grammarian Panini in Ashtadhyayi) and Dravidian Classical Tamil (oldest continuously spoken literary language alongside Malayalam, Kannada, and Telugu).',
          'Both ancient families drew from Ashokan Brahmi’s phonetic grid—the ancestral script from which Devanagari, Bengali, Gurmukhi, Gujarati, Telugu, Kannada, Tamil, Odia, and Southeast Asian scripts like Thai and Tibetan branched systematically by lip and throat articulation!',
          'India currently recognizes multiple Classical Languages including Tamil, Sanskrit, Kannada, Telugu, Malayalam, and Odia—honoring deep written poetry alongside rich tribal oral traditions.'
        ],
        characters: ['Panini', 'Tolkappiyar', 'Thiruvalluvar', 'Rabindranath Tagore'],
        mainEvents: ['Panini’s Ashtadhyayi linguistic grammar', 'Composition of Tamil Tirukkural', 'Growth of Brahmi-derived scripts across Asia'],
        importantPlaces: ['Madurai', 'Takshashila', 'Kolkata', 'Mysuru'],
        interestingFacts: [
          'Thiruvalluvar’s Tamil classic Tirukkural comprises 1,330 concise couplets on ethics, polity, and love—translated into dozens of world languages.',
          'Nearly all modern Indian scripts organize vowels and consonants phonetically on a scientific grid derived from Brahmi.'
        ],
        moralOrSignificance: 'Respecting every mother tongue enriches collective human imagination.',
        illustration: img('culture_heritage', 7),
        recap: ['Sanskrit and Tamil stand among the world’s earliest classical literary traditions.', 'Almost all regional Indian scripts evolved phonetically from ancient Brahmi.', 'Thiruvalluvar composed the ethical classic Tirukkural.']
      },
      {
        id: 'cul_ch8',
        chapterNumber: 8,
        title: 'Yoga, Ayurveda & Wellness Heritage',
        introduction:
          'Long before modern gyms existed, Indian sages treated mind, breath, posture, and seasonal diet as unified health science.',
        paragraphs: [
          'Systematized concisely in Maharishi Patanjali’s Yoga Sutras as Ashtanga Yoga (eight limbs uniting ethical conduct Yama-Niyama, posture Asana, breath control Pranayama, concentration, and meditation), yoga nurtures mental clarity alongside physical balance.',
          'Meanwhile, Ayurveda ("Science of Life") emphasized personalized wellness around digestive balance, seasonal routines (Ritucharya), gentle botanical herbs like tulsi, ashwagandha, and turmeric, and compassionate bedside ethics.',
          'Recognized globally when the United Nations declared June 21 as International Day of Yoga in 2014, yoga connects millions across cultures today.'
        ],
        characters: ['Maharishi Patanjali', 'T. Krishnamacharya', 'B.K.S. Iyengar', 'Swami Vivekananda'],
        mainEvents: ['Composition of Patanjali’s Yoga Sutras', 'Global Yoga resurgence in 20th century', 'UN International Day of Yoga (June 21)'],
        importantPlaces: ['Rishikesh', 'Mysuru', 'Kaivalyadhama (Lonavala)'],
        interestingFacts: [
          'International Day of Yoga falls on June 21—the Summer Solstice, longest day of the year in the Northern Hemisphere.',
          'Turmeric’s active golden compound curcumin has attracted worldwide biomedical study centuries after kitchen & Ayurvedic use.'
        ],
        moralOrSignificance: 'True health harmonizes gentle breath, daily movement, mindful ethics, and rest.',
        illustration: img('culture_heritage', 3),
        recap: ['Patanjali compiled the foundational Yoga Sutras.', 'Ashtanga Yoga covers eight limbs starting from ethics (Yama & Niyama).', 'June 21 is observed worldwide as International Day of Yoga.']
      },
      {
        id: 'cul_ch9',
        chapterNumber: 9,
        title: 'Traditional Culinary Diversity & Food Philosophy',
        introduction:
          'Using humble spices not just for taste, Indian regional kitchens turned lentils, millets, and spices into balanced seasonal nutrition.',
        paragraphs: [
          'Across varied climates from Himalayan valleys to coastal lagoons, traditional regional cuisines showcase ecological wisdom: pairing grain (millets like ragi/bajra, rice, or wheat) with lentils (dal) to provide complete amino acids alongside fermented probiotic staples like idli-dosa batter, curd, and kanji.',
          'Ayurvedic food traditions honor Shad-Rasa (six balanced tastes: sweet, sour, salty, pungent, bitter, astringent) within a single festive thali served calmly on biodegradable banana leaves or earthen plates.',
          'From Sikh Langar’s selfless community kitchens serving hundreds of thousands free daily regardless of status, to millet farming revivals, Indian food expresses hospitality: "Atithi Devo Bhava."'
        ],
        characters: ['Traditional Regional Cooks', 'Sikh Langar Volunteers (Sevadars)'],
        mainEvents: ['Millet & dal nutritional synergy', 'Zero-waste banana-leaf thali tradition', 'Amritsar Golden Temple daily community Langar'],
        importantPlaces: ['Amritsar', 'Udupi', 'Jaipur', 'Kochi'],
        interestingFacts: [
          'The Golden Temple (Harmandir Sahib) in Amritsar prepares free meals daily for over 50,000–100,000 visitors regardless of background.',
          'Ancient Indian black pepper—nicknamed "Black Gold"—helped spark centuries of global maritime exploration.'
        ],
        moralOrSignificance: 'Sharing wholesome, thoughtfully prepared food turns strangers into family.',
        illustration: img('culture_heritage', 4),
        recap: ['Combining rice/millets with lentils creates complete balanced protein.', 'Atithi Devo Bhava treats every guest with heartfelt warmth.', 'Amritsar’s Langar exemplifies egalitarian community hospitality.']
      },
      {
        id: 'cul_ch10',
        chapterNumber: 10,
        title: 'UNESCO World Heritage Sites & Preserving Culture',
        introduction:
          'From painted caves and mountain toy-railways to living stepwells and sacred river landscapes, conservation belongs to every citizen.',
        paragraphs: [
          'India stewards over forty UNESCO World Heritage properties spanning natural parks like Kaziranga and Western Ghats to architectural gems like Elephanta Caves, Sanchi Stupa, Mahabodhi Temple, Jaipur’s Walled City, Kakatiya Ramappa Temple, and Hoysala temples.',
          'Remarkably, Karnataka’s Hoysala shrines at Belur, Halebidu, and Somanathapura feature lathe-turned soapstone pillars and star-shaped platforms carved with jewelry-like detail, while Telangana’s Ramappa Temple rests atop ingenious "sandbox" foundations cushioning earthquakes and lightweight floating bricks on its roof.',
          'Responsible tourism—avoiding litter, respecting fragile carvings, and learning local artisans’ stories—keeps heritage alive for future children.'
        ],
        characters: ['Hoysala Sculptors (Ruvari Malitamma)', 'Kakatiya Architects', 'ASI Conservators'],
        mainEvents: ['Listing of Dholavira & Ramappa Temple (2021)', 'Listing of Santiniketan & Hoysala Ensembles (2023)', 'Modern ecological & heritage conservation'],
        importantPlaces: ['Sanchi', 'Belur & Halebidu', 'Ramappa Temple (Telangana)', 'Santiniketan'],
        interestingFacts: [
          'Telangana’s Ramappa Temple is uniquely named after its chief sculptor Ramappa rather than the commissioning king!',
          'Floating bricks made from spongy porous clay reduced weight over Ramappa’s roof vault.'
        ],
        moralOrSignificance: 'Honoring the artisan behind the monument teaches humble civic preservation.',
        illustration: img('culture_heritage', 7),
        recap: ['Ramappa Temple in Telangana is named after its sculptor Ramappa.', 'Hoysala temples at Belur & Halebidu use star-shaped plans and soapstone detail.', 'Over 40 Indian sites hold UNESCO World Heritage status.']
      }
    ]
  },

  // =========================================================================
  // 8. INDIAN SCIENCE & MATHEMATICS (10 Chapters)
  // =========================================================================
  {
    categoryId: 'science_math',
    categoryName: 'Indian Science & Mathematics',
    subtitle: 'Zero, Calculus Pioneers, Astronomy, Medicine & Space Explorers',
    epistemicNote:
      'Grounded in surviving Sanskrit manuscripts (Aryabhatiya, Brahmasphutasiddhanta, Lilavati, Siddhanta Shiromani), inscriptions (Bakhshali & Gwalior Zero), and modern scientific archives (CV Raman, Ramanujan, Bose, ISRO).',
    chapters: [
      {
        id: 'sci_ch1',
        chapterNumber: 1,
        title: 'Sulba Sutras & Earliest Indian Geometry',
        introduction:
          'Centuries before Euclid wrote the Elements, Indian ritual geometry builders solved geometric transformations using stretched cords.',
        paragraphs: [
          'Dating roughly between 800 BCE and 500 BCE, geometric manuals known as Sulba Sutras—authored by Baudhayana, Apastamba, and Katyayana—taught how to lay out perfectly proportioned brick fire-altars using a measuring cord (Sulba).',
          'Remarkably, Baudhayana’s Sulba Sutra clearly stated the right-angled triangle area relationship ("The rope stretched across the diagonal produces an area equal to the sum of both sides") long before Pythagoras, alongside a remarkably close rational approximation for √2.',
          'Builders constructed perpendicular lines cleanly in soil using triples like 3-4-5, 5-12-13, and 8-15-17 without modern protractors.'
        ],
        characters: ['Baudhayana', 'Apastamba', 'Katyayana'],
        mainEvents: ['Statement of diagonal right-triangle area relation', 'Approximation of √2 to five decimal equivalents', 'Area-preserving square-to-circle transforms'],
        importantPlaces: ['Vedic Altar Workshops across Northern India'],
        interestingFacts: [
          'Baudhayana’s formula approximated √2 as 1 + 1/3 + 1/(3×4) - 1/(3×4×34) ≈ 1.4142156 (accurate to five decimal places!).',
          '"Sulba" literally derives from the cord/rope used to plot right angles outdoors.'
        ],
        moralOrSignificance: 'Everyday builders laying bricks thoughtfully often invent enduring mathematics.',
        illustration: img('science_math', 1),
        recap: ['Baudhayana stated the diagonal square theorem centuries before Euclid.', 'Sulba Sutras achieved five-decimal accuracy on √2.', 'Stretched cords and Pythagorean triples anchored precise layouts.']
      },
      {
        id: 'sci_ch2',
        chapterNumber: 2,
        title: 'The Decimal Place-Value System & Invention of Zero',
        introduction:
          'Try multiplying MMCLIV by XLVII in Roman numerals—then appreciate the quiet revolution of ten nimble digits and Zero.',
        paragraphs: [
          'While Romans struggled with cumbersome additive letters and Babylonians lacked an explicit full place-value zero everywhere, Indian mathematicians fused nine clean Brahmi digit glyphs with decimal place value (Dashaguna) and Shunya—represented visually by a dot or small circle.',
          'The ancient Bakhshali manuscript uses dot placeholders, Pingala earlier explored binary prosody patterns (Chhandasutra), and Gwalior’s 876 CE Chaturbhuj Temple wall preserves one of the world’s earliest surviving stone-carved inscriptions featuring a circular "0" in "270."',
          'Adopted warmly in Baghdad by scholar al-Khwarizmi and carried into Europe as "Hindu-Arabic numerals," India’s place-value system transformed commerce, engineering, and modern computing.'
        ],
        characters: ['Brahmagupta', 'Pingala', 'al-Khwarizmi (translator)', 'Gwalior Carvers'],
        mainEvents: ['Decimal place-value development', 'Pingala’s binary combinations (Meru Prastara)', 'Gwalior Zero inscription (876 CE)'],
        importantPlaces: ['Gwalior Fort Chaturbhuj Temple', 'Ujjain', 'Kusumapura'],
        interestingFacts: [
          'Pingala’s "Meru Prastara" staircase triangle appeared centuries before Pascal’s Triangle!',
          'Historian Pierre-Simon Laplace wrote that India gave humanity "the ingenious method of expressing all numbers by means of ten symbols."'
        ],
        moralOrSignificance: 'A humble empty circle unlocked the mathematics powering every computer on Earth.',
        illustration: img('science_math', 2),
        recap: ['India developed decimal place-value notation with zero (Shunya).', 'Gwalior’s 876 CE temple inscription preserves early carved circular zero.', 'Al-Khwarizmi transmitted Indian numerals to the wider world.']
      },
      {
        id: 'sci_ch3',
        chapterNumber: 3,
        title: 'Aryabhata: Earth’s Rotation, Pi & Trigonometry',
        introduction:
          'At just 23 years old in 499 CE, an astronomer beside the Ganga calmly challenged popular myths about eclipses and skies.',
        paragraphs: [
          'Working in Kusumapura (near Pataliputra), Aryabhata authored the concise Aryabhatiya—organizing arithmetic, algebra, spherical astronomy, and plane trigonometry (introducing sine table Ardha-jya!) inside just 121 poetic verses.',
          'While peers assumed stars swept around an immovable Earth, Aryabhata compared Earth to a spinning passenger boat: just as trees on shore seem to move backward to a sailor, stationary stars appear to drift west because Earth spins daily on its own axis.',
          'He calculated π accurately as 3.1416 (noting it is only approximate—asanna!), estimated Earth’s sidereal year within minutes of modern sensors, and correctly explained solar and lunar eclipses as cast planetary shadows.'
        ],
        characters: ['Aryabhata I'],
        mainEvents: ['Composition of Aryabhatiya (499 CE)', 'Axial rotation of Earth & shadow eclipse theory', 'Ardha-jya sine tables & π ≈ 3.1416'],
        importantPlaces: ['Kusumapura (Patna)', 'Ashmaka'],
        interestingFacts: [
          'India named its very first artificial Earth satellite "Aryabhata" (launched in April 1975) in his honor.',
          'Our modern English word "sine" traces back via Arabic mistranscription ("jaib") from Aryabhata’s Sanskrit "jya / jiva" (bowstring half-chord).'
        ],
        moralOrSignificance: 'Independent observation and simple analogies help truth shine cleanly.',
        illustration: img('science_math', 3),
        recap: ['Aryabhata wrote Aryabhatiya in 499 CE at age 23.', 'He explained Earth’s axial spin and eclipses via shadows.', 'He computed π ≈ 3.1416 and pioneered trigonometric sine tables.']
      },
      {
        id: 'sci_ch4',
        chapterNumber: 4,
        title: 'Brahmagupta & Rules of Zero and Negative Numbers',
        introduction:
          'Before Brahmagupta, numbers only counted visible sheep or bricks; how do you formalize "nothing" and "debt"?',
        paragraphs: [
          'Directing the major Ujjain astronomical observatory around 628 CE, Brahmagupta authored Brahmasphutasiddhanta—achieving a conceptual breakthrough by treating Zero not merely as a silent gap, but as a full number you can add, subtract, and multiply with rules.',
          'Treating "fortunes" as positive numbers and "debts" as negative numbers, he stated clean arithmetic rules: subtracting a negative, multiplying two debts gives a fortune, and any quantity times zero yields zero.',
          'In geometry, Brahmagupta gave his famous cyclic quadrilateral area formula (generalizing Heron’s triangle formula!) and initiated methods for integer equations like Nx² + 1 = y² (later solved generally via Chakravala).'
        ],
        characters: ['Brahmagupta', 'Varahamihira (Ujjain School)'],
        mainEvents: ['Publication of Brahmasphutasiddhanta (628 CE)', 'Formal arithmetic for zero & negative numbers', 'Brahmagupta’s Cyclic Quadrilateral Formula'],
        importantPlaces: ['Bhillamala (Rajasthan)', 'Ujjain Observatory'],
        interestingFacts: [
          'Ujjain stood on ancient India’s prime meridian (Madhyarekha) where astronomers coordinated eclipse clocks.',
          'Brahmagupta also authored Khandakhadyaka, a practical astronomical calculation handbook.'
        ],
        moralOrSignificance: 'Defining abstract rules around zero and negatives unified algebra forever.',
        illustration: img('science_math', 4),
        recap: ['Brahmagupta wrote Brahmasphutasiddhanta in 628 CE.', 'He formalized arithmetic rules for zero and negative numbers.', 'His geometry formula computes areas of cyclic quadrilaterals.']
      },
      {
        id: 'sci_ch5',
        chapterNumber: 5,
        title: 'Bhaskara II, Lilavati & the Kerala School of Calculus',
        introduction:
          'Did ancient Indian scholars discover infinite trigonometric series centuries before Newton and Leibniz?',
        paragraphs: [
          'In 1150 CE, 36-year-old Bhaskara II (Bhaskaracharya) wrote Siddhanta Shiromani in four volumes, including playful poetic puzzle-book Lilavati—posing joyful math riddles about bees, lotus blossoms, and pearls—alongside Bijaganita algebra and instant rates of motion (Tatkalika Gati).',
          'Building upward, 14th–16th century mathematicians of the Kerala School—founded by Madhava of Sangamagrama alongside Nilakantha Somayaji and Jyeshthadeva—derived infinite Taylor-like power series expansions for sine, cosine, and π/4 (Madhava-Leibniz series) centuries before Europe!',
          'Jyeshthadeva’s Malayalam treatise Yuktibhasha carefully laid out step-by-step rational proofs rather than bare verses.'
        ],
        characters: ['Bhaskara II', 'Lilavati', 'Madhava of Sangamagrama', 'Nilakantha Somayaji', 'Jyeshthadeva'],
        mainEvents: ['Composition of Lilavati & Bijaganita (1150 CE)', 'Madhava’s infinite series for π and trig functions', 'Yuktibhasha geometric proofs'],
        importantPlaces: ['Ujjain / Sahyadri region', 'Sangamagrama (Irinjalakuda, Kerala)'],
        interestingFacts: [
          'Using his infinite series with correction terms, Madhava computed π accurately to 11 decimal places in the 14th century!',
          'Bhaskara II solved Pell’s equation efficiently via the elegant Chakravala (cyclic) method.'
        ],
        moralOrSignificance: 'Playful curiosity and logical proof quietly anticipate modern calculus centuries ahead.',
        illustration: img('science_math', 5),
        recap: ['Bhaskara II authored Lilavati and Siddhanta Shiromani in 1150 CE.', 'Madhava of Sangamagrama discovered infinite power series for π, sine, and cosine.', 'Yuktibhasha presented detailed mathematical proofs in Malayalam.']
      },
      {
        id: 'sci_ch6',
        chapterNumber: 6,
        title: 'Observatories, Jantar Mantar & Celestial Clocks',
        introduction:
          'Instead of squinting only through tiny brass lenses, Raja Sawai Jai Singh II erected walk-in masonry instruments accurate to seconds.',
        paragraphs: [
          'Following centuries of celestial tables by Aryabhata and Varahamihira (author of Pancha-Siddhantika & Brihat Samhita), 18th-century astronomer-king Sawai Jai Singh II found small brass astrolabes suffered metal wear over time.',
          'To eliminate brass wobble, he constructed five grand masonry Jantar Mantar observatories—at Delhi, Jaipur (UNESCO World Heritage), Ujjain, Varanasi, and Mathura—featuring massive limestone Samrat Yantra sundials.',
          'Measuring 27 meters tall in Jaipur, the Samrat Yantra casts a crisp shadow moving visibly every second across curved marble quadrants, reading local solar time accurate within two seconds.'
        ],
        characters: ['Sawai Jai Singh II', 'Varahamihira', 'Pt. Jagannath Samrat'],
        mainEvents: ['Compilation of Zij-i-Muhammad Shahi', 'Building five masonry Jantar Mantar observatories (1724–1738)', 'Calibration of Jaipur’s 27m Samrat Yantra'],
        importantPlaces: ['Jaipur', 'New Delhi', 'Ujjain', 'Varanasi'],
        interestingFacts: [
          'Jaipur’s Vrihat Samrat Yantra remains the largest stone sundial in the world.',
          'Jai Singh also built hemispheric Jai Prakash Yantra bowls letting astronomers step inside to read sky positions.'
        ],
        moralOrSignificance: 'Scaling everyday geometry cleanly solves mechanical drift without fragile materials.',
        illustration: img('science_math', 4),
        recap: ['Sawai Jai Singh II built five stone observatories called Jantar Mantar.', 'Jaipur houses the 27-meter Samrat Yantra stone sundial.', 'Varahamihira earlier summarized five major astronomical systems in Pancha-Siddhantika.']
      },
      {
        id: 'sci_ch7',
        chapterNumber: 7,
        title: 'J.C. Bose, C.V. Raman & Modern Scientific Pioneers',
        introduction:
          'With modest handmade lab apparatus in colonial-era Kolkata, Indian physicists reshaped global radio, plant biology, and optics.',
        paragraphs: [
          'Working at Presidency College Kolkata in 1895, Sir Jagadish Chandra Bose demonstrated wireless millimeter microwave transmission—inventing the coherer and horn antenna years before commercial radio—and later built the ultra-sensitive Crescograph proving plants respond dynamically to light and stimuli.',
          'In February 1928, gazing thoughtfully at the deep Mediterranean blue sea during a voyage inspired Sir C.V. Raman to investigate molecular light scattering—discovering the Raman Effect and winning Asia’s first Nobel Prize in Physics in 1930.',
          'Meanwhile, Satyendra Nath Bose transformed quantum mechanics via Bose-Einstein statistics, giving his surname forever to half the universe’s fundamental particles: Bosons!'
        ],
        characters: ['Sir J.C. Bose', 'Sir C.V. Raman', 'Satyendra Nath Bose', 'Meghnad Saha'],
        mainEvents: ['Wireless microwave demonstration (1895) & Crescograph', 'Discovery of Raman Effect (Feb 28, 1928)', 'Bose-Einstein quantum statistics (1924)'],
        importantPlaces: ['Kolkata (IACS & Presidency University)', 'Bengaluru', 'Dhaka'],
        interestingFacts: [
          'Every February 28, India celebrates National Science Day marking C.V. Raman’s 1928 discovery.',
          'Half of subatomic particles—photons, gluons, Higgs boson—are named "Bosons" after Satyendra Nath Bose.'
        ],
        moralOrSignificance: 'Deep curiosity paired with ingenuity overcomes scarce equipment to win global breakthroughs.',
        illustration: img('science_math', 6),
        recap: ['J.C. Bose pioneered millimeter wireless waves and the Crescograph.', 'C.V. Raman won the 1930 Physics Nobel Prize for the Raman Effect.', 'S.N. Bose’s quantum statistics gave "Bosons" their name.']
      },
      {
        id: 'sci_ch8',
        chapterNumber: 8,
        title: 'Srinivasa Ramanujan: Intuitions Beyond Boundaries',
        introduction:
          'Self-taught from a single library textbook in Kumbakonam, a young clerk filled notebooks with mathematical identities still startling scientists today.',
        paragraphs: [
          'Born in Erode and raised beside Kumbakonam’s temple tanks, Srinivasa Ramanujan taught himself mathematics passionately from Carr’s "Synopsis of Pure Mathematics," jotting nearly 4,000 original theorems in notebooks using slate pencils when paper was scarce.',
          'Sending a humble letter filled with astonishing formulas to Cambridge mathematician G.H. Hardy in 1913, Ramanujan collaborated on partition theory, mock theta functions, and hypergeometric series for π.',
          'Even from a hospital bed when Hardy jokingly remarked his taxi number 1729 seemed dull, Ramanujan replied instantly: "No, it is the smallest number expressible as the sum of two cubes in two different ways: 1³ + 12³ and 9³ + 10³!"'
        ],
        characters: ['Srinivasa Ramanujan', 'G.H. Hardy', 'Janakiammal'],
        mainEvents: ['Kumbakonam notebooks', 'Cambridge collaboration with Hardy', 'Partition formula & 1729 Taxicab number'],
        importantPlaces: ['Kumbakonam', 'Chennai (Port Trust)', 'Trinity College (Cambridge)'],
        interestingFacts: [
          'India celebrates December 22—Ramanujan’s birth date—as National Mathematics Day.',
          'Ramanujan’s "Lost Notebook" mock theta functions now find unexpected applications in 21st-century black-hole physics.'
        ],
        moralOrSignificance: 'Boundless love for patterns unlocks mathematical beauty transcending background.',
        illustration: img('science_math', 2),
        recap: ['Ramanujan compiled thousands of original formulas in notebooks.', '1729 is the famous Hardy-Ramanujan taxicab number (1³+12³ = 9³+10³).', 'December 22 is National Mathematics Day in India.']
      },
      {
        id: 'sci_ch9',
        chapterNumber: 9,
        title: 'Pioneers of Chemistry, Nuclear Physics & Women in STEM',
        introduction:
          'Modern Indian laboratories blossomed through visionary institution-builders and trailblazing women scientists.',
        paragraphs: [
          'Chemist Acharya Prafulla Chandra Ray founded Bengal Chemicals in 1901—India’s first indigenous pharmaceutical factory—while authoring the landmark "History of Hindu Chemistry" tracing ancient laboratory heritage.',
          'Following independence, Dr. Homi Jehangir Bhabha built Tata Institute of Fundamental Research (TIFR) and mapped India’s three-stage peaceful nuclear program, while botanist Janaki Ammal improved high-yielding sweet sugarcane crops and defended Silent Valley forests.',
          'Meteorologist Anna Mani built reliable native weather and ozone instruments across India, inspiring Dr. Tessy Thomas ("Missile Woman of India") and ISRO’s Chandrayaan women mission directors.'
        ],
        characters: ['Prafulla Chandra Ray', 'Dr. Homi J. Bhabha', 'E.K. Janaki Ammal', 'Anna Mani'],
        mainEvents: ['Founding of Bengal Chemicals (1901)', 'Creation of TIFR (1945)', 'Botanical & meteorological instrumentation breakthroughs'],
        importantPlaces: ['Kolkata', 'Mumbai (TIFR)', 'Kerala', 'Pune'],
        interestingFacts: [
          'World Meteorological Organization honored Anna Mani as a pioneer who standardized wind and solar radiation gauges in India.',
          'Prafulla Chandra Ray donated most of his modest university salary toward student fellowships.'
        ],
        moralOrSignificance: 'Building self-reliant instruments and inspiring women researchers multiplies national innovation.',
        illustration: img('science_math', 6),
        recap: ['P.C. Ray founded Bengal Chemicals and chronicled ancient Indian chemistry.', 'Dr. Homi Bhabha anchored India’s foundational physics institutes.', 'Janaki Ammal and Anna Mani blazed paths for Indian women in science.']
      },
      {
        id: 'sci_ch10',
        chapterNumber: 10,
        title: 'ISRO: From Bicycle Rockets to Chandrayaan & Aditya-L1',
        introduction:
          'Carrying sounding rocket cones on bicycles inside a Kerala fishing village church in 1963 sparked one of spaceflight’s most cost-effective triumphs.',
        paragraphs: [
          'Choosing coastal Thumba right along Earth’s magnetic equator, Dr. Vikram Sarabhai insisted space technology must serve ordinary farmers—forecasting cyclones, bringing literacy classrooms via satellite television (SITE 1975), and locating groundwater aquifers.',
          'Alongside Rocket Man Dr. A.P.J. Abdul Kalam building India’s SLV-3 launcher and Satish Dhawan guiding teamwork through early setbacks, ISRO mastered frugal precision.',
          'Launching Mangalyaan directly into Mars orbit (2013), deploying 104 satellites on one PSLV rocket (2017), softly landing Chandrayaan-3’s Vikram & Pragyan near the Lunar South Pole (August 2023), and studying the Sun from Aditya-L1, India opened an inspiring cosmic chapter.'
        ],
        characters: ['Dr. Vikram Sarabhai', 'Dr. A.P.J. Abdul Kalam', 'Prof. Satish Dhawan', 'M. Vanitha & Ritu Karidhal'],
        mainEvents: ['Thumba Nike-Apache launch (1963) & Aryabhata (1975)', 'Mangalyaan Mars Orbit (2013–14)', 'Chandrayaan-3 South Pole Soft Landing (Aug 23, 2023)'],
        importantPlaces: ['Thumba (Thiruvananthapuram)', 'Sriharikota (SDSC)', 'Bengaluru'],
        interestingFacts: [
          'August 23—the date Chandrayaan-3 touched down safely near the lunar south pole—is now celebrated as India’s National Space Day.',
          'Dr. Satish Dhawan famously stood beside A.P.J. Kalam taking personal blame when SLV-3’s first flight fell short, then stepped back to let Kalam face cheering cameras when the next succeeded!'
        ],
        moralOrSignificance: 'Humble teamwork, societal purpose, and learning bravely from failure reach the Moon and stars.',
        illustration: img('science_math', 7),
        recap: ['Vikram Sarabhai founded India’s space program with social welfare goals.', 'Chandrayaan-3 made India the first nation to land near the Lunar South Pole.', 'August 23 is observed as National Space Day in India.']
      }
    ]
  },

  // =========================================================================
  // 9. SACRED BOOKS & LITERATURE (10 Chapters)
  // =========================================================================
  {
    categoryId: 'sacred_literature',
    categoryName: 'Sacred Books & Literature',
    subtitle: 'Vedas, Upanishads, Epics, Buddhist, Jain & Sangam Literary Heritage',
    epistemicNote:
      'Exploring India’s sacred & classical libraries with literary, historical, and philosophical respect across Sanskrit, Pali, Prakrit, Tamil, and devotional traditions.',
    chapters: [
      {
        id: 'lit_ch1',
        chapterNumber: 1,
        title: 'The Four Vedas: Hymns, Chants & Sacred Poetry',
        introduction:
          'Long before ink touched palm leaves, ancient poets heard cosmic order in dawn breezes, rivers, and sacred fire.',
        paragraphs: [
          'Respectively transmitted orally through strict phonetic safeguards (Pathas), the four Vedas—Rigveda, Yajurveda, Samaveda, and Atharvaveda—constitute the earliest surviving literary corpus of South Asia.',
          'The Rigveda contains 1,028 hymns (Suktas) organized across 10 Mandalas; Yajurveda details liturgical prose formulas; Samaveda sets Rigvedic verses to melodic notation shaping later Indian music; and Atharvaveda captures daily domestic prayers, herbal healing, and the famous Prithvi Sukta ("Earth Hymn": "The Earth is my mother, and I am her child").',
          'Famously, Rigveda I.164 proclaims "Ekam Sat Vipra Bahudha Vadanti"—Truth is one, though wise sages describe it in many ways.'
        ],
        characters: ['Vedic Seers (Rishis)', 'Lopamudra', 'Ghosha', 'Vishvamitra'],
        mainEvents: ['Transmission across ten Mandalas', 'Musical origins in Samaveda', 'Prithvi Sukta ecological verse in Atharvaveda'],
        importantPlaces: ['Sapta Sindhu', 'Naimisharanya', 'Kashi'],
        interestingFacts: [
          'Every syllable of the Rigveda was memorized forwards, backwards, and in interlocking combinations (Ghanapatha) so not a single accent drifted over 3,000 years.',
          'Female sages (Brahmavadinis) like Gargi, Lopamudra, and Apala contributed hymns preserved inside the Rigveda.'
        ],
        moralOrSignificance: 'Diversity of expression harmonizes smoothly around shared pursuit of truth and ecological gratitude.',
        illustration: img('sacred_literature', 1),
        recap: ['The four Vedas are Rigveda, Yajurveda, Samaveda, and Atharvaveda.', 'Samaveda laid musical foundations for classical singing.', '"Ekam Sat Vipra Bahudha Vadanti" celebrates pluralism of wisdom.']
      },
      {
        id: 'lit_ch2',
        chapterNumber: 2,
        title: 'The Upanishads: Dialogues on Consciousness & Truth',
        introduction:
          'Sitting close beside wise teachers in quiet forest groves, young students dared ask: "Who sees behind our eyes?"',
        paragraphs: [
          'Literally meaning "sitting closely near a teacher," the Upanishads form the philosophical crown of Vedic literature (Vedanta), shifting attention from outer rituals toward self-knowledge, compassion, and fearless questioning.',
          'Iconic dialogues bring seekers alive: in Katha Upanishad, fearless boy Nachiketa refuses earthly gold to ask Death (Yama) the deepest secret of life; in Brihadaranyaka Upanishad, Gargi debates sage Yajnavalkya publicly before royal assemblies.',
          'India’s National Motto—"Satyameva Jayate" (Truth alone triumphs)—draws directly from Mundaka Upanishad III.1.6, while Brihadaranyaka contributes the timeless prayer: "Asato Ma Sadgamaya" (Lead me from untruth to truth, darkness to light).'
        ],
        characters: ['Nachiketa', 'Yama', 'Gargi', 'Yajnavalkya', 'Svetaketu'],
        mainEvents: ['Katha Upanishad dialogue', 'Brihadaranyaka philosophical debate', 'Mundaka Upanishad & Satyameva Jayate'],
        importantPlaces: ['Videha Court', 'Forest Ashramas'],
        interestingFacts: [
          'Over 108 Upanishads exist in tradition, with 10–13 Principal Upanishads (Isha, Kena, Katha, Prashna, Mundaka, Mandukya, Taittiriya, Aitareya, Chandogya, Brihadaranyaka) commented upon deeply by Adi Shankaracharya.',
          'Translated into Persian as Sirr-i-Akbar (17th century) and later Latin, Upanishads deeply inspired philosopher Arthur Schopenhauer.'
        ],
        moralOrSignificance: 'Asking honest questions gently dissolves fear and illuminates self-knowledge.',
        illustration: img('sacred_literature', 2),
        recap: ['"Satyameva Jayate" comes from the Mundaka Upanishad.', 'Nachiketa’s philosophical dialogue appears in the Katha Upanishad.', 'Upanishads form the foundation of Vedanta philosophy.']
      },
      {
        id: 'lit_ch3',
        chapterNumber: 3,
        title: 'Valmiki Ramayana & Regional Epic Retellings',
        introduction:
          'Called Adi Kavya (the "First Poem"), Valmiki’s Sanskrit verses inspired poets across every Indian language for centuries.',
        paragraphs: [
          'Traditional accounts relate how sage Valmiki witnessed a hunter strike down one of a loving pair of krauncha cranes—his spontaneous grief bursting outward in disciplined poetic meter (Anushtubh shloka), inspiring the Ramayana across 24,000 couplets and seven Kandas.',
          'Far from freezing in a single version, the Ramayana blossomed uniquely in regional Indian tongues: Kampan’s musical Tamil Iramavataram (Kamba Ramayanam), Krittibas Ojha’s beloved Bengali Krittivasi Ramayan, Ezhuthachan’s Malayalam Adhyatma Ramayanam, and Goswami Tulsidas’s 16th-century Awadhi masterpiece Ramcharitmanas.',
          'Every autumn through Ramleela community drama—another UNESCO Intangible Heritage jewel—villages recite and enact verses emphasizing brotherhood and truth.'
        ],
        characters: ['Maharishi Valmiki', 'Goswami Tulsidas', 'Kavi Kampan', 'Krittibas Ojha'],
        mainEvents: ['Origin of Anushtubh shloka meter', 'Composition of Kamba Ramayanam & Ramcharitmanas', 'UNESCO recognition of Ramlila'],
        importantPlaces: ['Tamasa River Ashram', 'Ayodhya', 'Varanasi (Tulsi Ghat)'],
        interestingFacts: [
          'Valmiki’s Ramayana is honored as "Adi Kavya" (First Ornate Poem) and Valmiki as "Adi Kavi" (First Poet).',
          'Adaptations also travel warmly across Thailand (Ramakien), Indonesia (Kakawin Ramayana), and Cambodia.'
        ],
        moralOrSignificance: 'Great stories stay alive by singing cleanly in every mother tongue.',
        illustration: img('sacred_literature', 3),
        recap: ['Valmiki is revered as Adi Kavi for composing the Sanskrit Ramayana.', 'Tulsidas authored the Awadhi Ramcharitmanas; Kampan wrote Tamil Kamba Ramayanam.', 'Ramayana contains seven Kandas totaling roughly 24,000 verses.']
      },
      {
        id: 'lit_ch4',
        chapterNumber: 4,
        title: 'Mahabharata & the Bhagavad Gita: Ocean of Ethics',
        introduction:
          '"Whatever exists elsewhere on ethics, wealth, joy, and liberation is found here—and what is not here is nowhere else."',
        paragraphs: [
          'Traditionally attributed to Krishna Dvaipayana (Ved Vyasa) across 18 monumental Parvas, the Mahabharata weaves nested moral parables, statecraft manuals, genealogies, and tragic realism.',
          'At its philosophical center sits the 700-verse Bhagavad Gita (Chapters 23–40 of Bhishma Parva), synthesizing active civic responsibility (Karma Yoga) with meditative poise (Dhyana), discriminating wisdom (Jnana), and humble love (Bhakti).',
          'Because the Mahabharata refuses tidy cardboard villains—giving even flawed figures courageous loyalty and wise heroes tragic moments of doubt—it mirrors complex human ethics honestly.'
        ],
        characters: ['Maharishi Ved Vyasa', 'Lord Ganesha (traditional scribe)', 'Adi Shankaracharya'],
        mainEvents: ['Organization into 18 Parvas', 'Embedding of the Bhagavad Gita in Bhishma Parva', 'Commentaries by Sankara, Ramanuja & Madhva'],
        importantPlaces: ['Naimisharanya', 'Badrinath Vyasa Gufa', 'Kurukshetra'],
        interestingFacts: [
          'An earlier kernel known as "Jaya" expanded through "Bharata" into the grand "Mahabharata" of 100,000 verses.',
          'The Harivamsa serves as an appendix chronicle celebrating the life of Sri Krishna.'
        ],
        moralOrSignificance: 'Wisdom requires wrestling honestly with moral ambiguity rather than seeking simple slogans.',
        illustration: img('sacred_literature', 4),
        recap: ['Ved Vyasa is the traditional composer of the 18-Parva Mahabharata.', 'The Bhagavad Gita belongs to Bhishma Parva and consists of 700 verses.', 'It harmonizes action (Karma), devotion (Bhakti), and knowledge (Jnana).']
      },
      {
        id: 'lit_ch5',
        chapterNumber: 5,
        title: 'Buddhist Literature: Tripitaka & Jataka Tales',
        introduction:
          'Chosen deliberately in everyday Pali so farmers and merchants could understand directly without priestly intermediaries, Buddhist books became timeless storybooks.',
        paragraphs: [
          'Recorded around the 1st century BCE after centuries of oral chanting in Councils (Rajagriha, Vaishali, Pataliputra), the Pali Canon is arranged as the Tripitaka ("Three Baskets"): Vinaya Pitaka (monastic discipline), Sutta Pitaka (discourses of the Buddha, including Dhammapada), and Abhidhamma Pitaka (systematic psychology).',
          'The poetic Dhammapada’s opening line teaches: "Mind precedes all mental states; speak or act with pure mind, and happiness follows like an inseparable shadow."',
          'Meanwhile, the 547 Jataka Tales wove gentle animal and merchant parables—influencing Panchatantra, Aesop-style fables, and sculptures across Sanchi and Bharhut—while Ashvaghosha later crafted the Sanskrit classic Buddhacharita.'
        ],
        characters: ['Gautama Buddha', 'Ananda', 'Upali', 'Ashvaghosha', 'Nagarjuna'],
        mainEvents: ['Buddhist Councils & Pali Tripitaka compilation', 'Dhammapada verses on mindfulness', 'Diffusion of Jataka parables across Asia'],
        importantPlaces: ['Sarnath', 'Rajagriha', 'Aluvihara (Sri Lanka)', 'Sanchi'],
        interestingFacts: [
          '"Therigatha" inside the Pali Khuddaka Nikaya is one of the world’s earliest surviving anthologies of poetry composed solely by women.',
          'Sanskrit poet Ashvaghosha also composed Saundarananda alongside Buddhacharita.'
        ],
        moralOrSignificance: 'Clarity of mind, kindness to all creatures, and accessible language open wisdom to everyone.',
        illustration: img('sacred_literature', 5),
        recap: ['Tripitaka consists of Vinaya, Sutta, and Abhidhamma Pitakas.', 'The Dhammapada emphasizes mindfulness and ethical speech.', 'Therigatha preserves early poetry by Buddhist women elders.']
      },
      {
        id: 'lit_ch6',
        chapterNumber: 6,
        title: 'Jain Literature: Agamas, Anekantavada & Prakrit Verse',
        introduction:
          'Built on profound respect for every microscopic spark of life and multiple perspectives on truth, Jain libraries rank among India’s best preserved.',
        paragraphs: [
          'Composed predominantly in Ardhamagadhi Prakrit—and codified prominently at the 5th-century Valabhi Council in Gujarat—Jain Agamas preserve ethical teachings traced to Lord Mahavira across Angas and Upangas.',
          'Jain philosophy contributed Anekantavada ("many-sidedness of truth")—symbolized by the classic parable of several people touching different parts of an elephant—teaching humility before claiming we hold the sole absolute view.',
          'Great scholar-monks such as Hemachandra, Kundakunda, Umasvati (author of Tattvartha Sutra), and Kannada pioneer Pampa left priceless illuminated palm-leaf manuscripts preserved carefully in Bhandaras across Patan and Jaisalmer.'
        ],
        characters: ['Vardhamana Mahavira', 'Acharya Umasvati', 'Acharya Hemachandra', 'Kundakunda'],
        mainEvents: ['Valabhi Council codification of Prakrit Agamas', 'Umasvati’s Tattvartha Sutra ("Samyagdarshana-Jnana-Charitrani")', 'Preservation in Patan & Jaisalmer manuscript libraries'],
        importantPlaces: ['Pavapuri', 'Valabhi (Gujarat)', 'Shravanabelagola', 'Jaisalmer'],
        interestingFacts: [
          'Umasvati’s Tattvartha Sutra is revered respectfully across both Digambara and Shvetambara Jain traditions.',
          'Gyan Panchami honors copying and carefully repairing treasured paper and palm-leaf manuscripts.'
        ],
        moralOrSignificance: 'Non-violence in action (Ahimsa) begins with non-violence in thought—listening to another’s viewpoint.',
        illustration: img('sacred_literature', 6),
        recap: ['Jain Agamas were preserved largely in Ardhamagadhi Prakrit.', 'Anekantavada teaches recognizing multiple perspectives on truth.', 'Umasvati authored the Tattvartha Sutra.']
      },
      {
        id: 'lit_ch7',
        chapterNumber: 7,
        title: 'Classical Sangam & Tamil Epics',
        introduction:
          'Two millennia ago along Madurai’s assemblies, poets classified human life gracefully into Love (Akam) and Heroic Public Duty (Puram).',
        paragraphs: [
          'Spanning roughly 300 BCE to 300 CE, Sangam poetry preserves 2,381 Tamil poems composed by 473 poets—including over thirty women poets such as Avvaiyar—categorized across Ettuttokai (Eight Anthologies) and Pattuppattu (Ten Idylls).',
          'Alongside Tolkappiyam (oldest surviving Tamil grammar) and Thiruvalluvar’s luminous 1,330 couplets in Tirukkural, poet-prince Ilango Adigal authored the tragic epic Silappadikaram ("Tale of the Anklet") centering fearless citizen Kannagi demanding justice from a king.',
          'Paired with Buddhist Tamil classic Manimekalai by Sattanar—celebrating a courageous heroine feeding famine-struck citizens with an inexhaustible alms bowl—Tamil literature shines with civic conscience.'
        ],
        characters: ['Thiruvalluvar', 'Ilango Adigal', 'Kannagi', 'Poet Avvaiyar', 'Tolkappiyar'],
        mainEvents: ['Madurai Sangam literary academies', 'Composition of Tirukkural & Silappadikaram', 'Women poets like Avvaiyar shaping Tamil ethics'],
        importantPlaces: ['Madurai', 'Puhar (Kaveripattinam)', 'Vanchi'],
        interestingFacts: [
          'One famous Purananuru poem by Kaniyan Pungundranar declares: "Yaadhum Oore Yaavarum Kelir" (Every town is my hometown; every person is my kin!).',
          'Tirukkural contains three books: Aram (Virtue), Porul (Polity/Wealth), and Inbam (Love).'
        ],
        moralOrSignificance: 'True citizenship stands for justice above royal rank and embraces all humanity as kin.',
        illustration: img('sacred_literature', 7),
        recap: ['Sangam poetry divides themes cleanly into Akam (interior/love) and Puram (public/ethics).', 'Ilango Adigal wrote Silappadikaram; Sattanar wrote Manimekalai.', '"Yaadhum Oore Yaavarum Kelir" celebrates universal kinship.']
      },
      {
        id: 'lit_ch8',
        chapterNumber: 8,
        title: 'Puranas, Panchatantra & Classical Sanskrit Drama',
        introduction:
          'How do timeless life-skills reach playful children alongside kings? Disguised inside talking lions, clever jackals, and lively plays!',
        paragraphs: [
          'Traditional scholar Vishnu Sharma composed the Panchatantra ("Five Treatises")—clever stories of Mitrabheda and worldly discernment taught to three reluctant princes through talking monkeys, cranes, and rabbits—becoming one of history’s most translated storybooks (Kalila wa Dimna, La Fontaine).',
          'Alongside the eighteen Mahapuranas (including Bhagavata Purana) preserving myths, pilgrimages, and river hymns, Sanskrit theater blossomed through Bhasa, Shudraka’s witty urban play Mrichchhakatika ("The Little Clay Cart"), and Kalidasa’s masterpieces Shakuntalam and Meghaduta.',
          'Later in 12th-century Kashmir, Kalhana authored Rajatarangini ("River of Kings")—honored as India’s pioneering critical historical chronicle naming archival inscriptions and earlier texts.'
        ],
        characters: ['Vishnu Sharma', 'Kalidasa', 'Shudraka', 'Kalhana'],
        mainEvents: ['World spread of Panchatantra fables', 'Kalidasa’s Abhijnana Shakuntalam & Meghaduta', 'Kalhana’s critical chronicle Rajatarangini (1148 CE)'],
        importantPlaces: ['Pataliputra', 'Ujjain', 'Kashmir'],
        interestingFacts: [
          'Kalhana criticized biased court flatterers in Rajatarangini, writing that a true historian’s word must remain free of anger or favor like a fair judge.',
          'Hitopadesha by Narayana adapted Panchatantra fables warmly in Bengal.'
        ],
        moralOrSignificance: 'Clever stories, drama, and honest historical writing awaken empathy and critical thinking.',
        illustration: img('sacred_literature', 3),
        recap: ['Vishnu Sharma authored the globally influential Panchatantra fables.', 'Kalidasa crafted Shakuntalam and Meghaduta; Shudraka wrote Mrichchhakatika.', 'Kalhana’s Rajatarangini chronicles Kashmir’s history using archival sources.']
      },
      {
        id: 'lit_ch9',
        chapterNumber: 9,
        title: 'Guru Granth Sahib & Medieval Vernacular Classics',
        introduction:
          'When spiritual poetry stepped down from scholarly towers into village courtyards, ordinary farmers sang classics by heart.',
        paragraphs: [
          'Compiled first as Adi Granth by fifth Sikh Guru Arjan Dev Ji in 1604 and revered eternally as Guru Granth Sahib Ji following Guru Gobind Singh Ji, Sikhism’s holy scripture uniquely unites hymns of the Sikh Gurus alongside poems by Kabir, Namdev, Ravidas, and Sufi saint Baba Farid—a monument of shared reverence.',
          'Across every region rose beloved vernacular epics: Sant Dnyaneshwar’s Marathi Dnyaneshwari (at age 16!), Kamban & Appar in Tamil, Potana’s Telugu Bhagavatamu, Sankardev’s Borgeets in Assamese, Surdas’s Sur Sagar, and Narasi Mehta’s "Vaishnava Jana To" in Gujarati.',
          'These songs kept moral conscience alive across households regardless of formal literacy.'
        ],
        characters: ['Guru Arjan Dev Ji', 'Sant Dnyaneshwar', 'Surdas', 'Narsi Mehta', 'Srimanta Sankardev'],
        mainEvents: ['Compilation of Adi Granth (1604)', 'Creation of Guru Granth Sahib (1708)', 'Vernacular devotional poetry across India'],
        importantPlaces: ['Amritsar', 'Alandi (Pune)', 'Braj', 'Vadnagar'],
        interestingFacts: [
          'Guru Granth Sahib is composed entirely in musical Ragas (31 main ragas) guiding how each hymn is sung.',
          'Narsi Mehta’s 15th-century Gujarati bhajan "Vaishnava Jana To" remains beloved globally for defining goodness as feeling another’s sorrow.'
        ],
        moralOrSignificance: 'Putting compassion into mother-tongue song unites diverse saints in shared scripture.',
        illustration: img('sacred_literature', 4),
        recap: ['Guru Arjan Dev compiled the Adi Granth in 1604 organized by musical Ragas.', 'Guru Granth Sahib honors hymns from diverse Bhakti and Sufi saints.', 'Dnyaneshwari, Tiruppavai, and Vaishnava Jana To enriched regional tongues.']
      },
      {
        id: 'lit_ch10',
        chapterNumber: 10,
        title: 'Modern Indian Literature & Global Literary Laureates',
        introduction:
          'In 1913, a slim collection of English prose-poems translated from Bengali brought Asia’s first Nobel Prize to Santiniketan.',
        paragraphs: [
          'Rabindranath Tagore’s Gitanjali ("Song Offerings") carried tender imagery of nature, monsoon clouds, and quiet devotion globally—while he founded Visva-Bharati University and composed both India’s ("Jana Gana Mana") and Bangladesh’s ("Amar Shonar Bangla") national anthems.',
          'Alongside Tagore emerged fearless chroniclers of everyday society: Munshi Premchand’s Hindi-Urdu realism in Godaan, Subramania Bharati’s fiery Tamil freedom verse, Kuvempu in Kannada, Gopinath Mohanty in Odia, and Amrita Pritam in Punjabi.',
          'Today, India’s Sahitya Akademi celebrates creative storytelling in 24 languages, keeping centuries-old oral and literary rivers flowing vibrantly.'
        ],
        characters: ['Rabindranath Tagore', 'Munshi Premchand', 'Subramania Bharati', 'Amrita Pritam'],
        mainEvents: ['1913 Nobel Prize in Literature for Gitanjali', 'Social realism of Premchand’s Godaan', 'Establishment of Sahitya Akademi (1954)'],
        importantPlaces: ['Santiniketan', 'Varanasi (Lamhi)', 'Ettayapuram'],
        interestingFacts: [
          'Subramania Bharati wrote passionate poems demanding women’s liberation and equality decades before 1947.',
          'Rabindranath Tagore personally wrote over 2,200 songs (Rabindra Sangeet) alongside novels, essays, and paintings!'
        ],
        moralOrSignificance: 'Honest literature gives voice to the quiet struggles and radiant hopes of everyday people.',
        illustration: img('sacred_literature', 7),
        recap: ['Rabindranath Tagore won the 1913 Literature Nobel for Gitanjali.', 'Munshi Premchand pioneered social realism in Hindi and Urdu.', 'Subramania Bharati awakened modern Tamil poetry and equality.']
      }
    ]
  },

  // =========================================================================
  // 10. WORLD HISTORY (10 Chapters)
  // =========================================================================
  {
    categoryId: 'world_history',
    categoryName: 'World History & Civilizations',
    subtitle: 'From Cradle River Valleys to Global Scientific & Civic Revolutions',
    epistemicNote:
      'Reflecting mainstream global historiography and UNESCO archaeological archives spanning Mesopotamia, Egypt, China, Greece, Rome, the Silk Road, the Renaissance, and modern world history.',
    chapters: [
      {
        id: 'wh_ch1',
        chapterNumber: 1,
        title: 'Mesopotamia & Ancient Egypt: Cradles Beside Great Rivers',
        introduction:
          'Roughly 5,500 years ago, rich silt left by annual floods let farming villages along the Tigris-Euphrates and Nile transform into writing civilizations.',
        paragraphs: [
          'In Mesopotamia ("Land Between Rivers"—modern Iraq), Sumerian cities such as Ur and Uruk invented cuneiform wedge writing pressed onto damp clay tablets, wheeled pottery carts, bronze metallurgy, and base-60 timekeeping giving us 60-minute hours and 360-degree circles!',
          'Babylon’s King Hammurabi later engraved one of history’s earliest comprehensive written legal codes onto a black diorite stele so citizens could inspect laws openly.',
          'Meanwhile along Egypt’s Nile River, scribes crafted hieroglyphics on papyrus reeds while Old Kingdom architects engineered stone monuments like the Great Pyramid of Giza (c. 2560 BCE)—the lone surviving Wonder of the Ancient World.'
        ],
        characters: ['Hammurabi', 'Imhotep', 'Queen Hatshepsut', 'Enheduanna (first named poet)'],
        mainEvents: ['Invention of Sumerian Cuneiform & Wheel', 'Code of Hammurabi (c. 1750 BCE)', 'Pyramids of Giza & Egyptian Hieroglyphs'],
        importantPlaces: ['Uruk & Babylon (Mesopotamia)', 'Giza & Thebes (Nile Valley)'],
        interestingFacts: [
          'Sumerian priestess-writer Enheduanna (c. 2285 BCE) is the earliest named author in recorded world history.',
          'The 1799 discovery of the trilingual Rosetta Stone unlocked Egyptian hieroglyphs for Jean-François Champollion.'
        ],
        moralOrSignificance: 'River water, shared writing systems, and written civic laws launched recorded human civilization.',
        illustration: img('world_history', 1),
        recap: ['Mesopotamia invented cuneiform writing and base-60 timekeeping.', 'Ancient Egypt developed papyrus hieroglyphs and built Giza’s Great Pyramid.', 'Enheduanna is the earliest named author known in history.']
      },
      {
        id: 'wh_ch2',
        chapterNumber: 2,
        title: 'Ancient China: Dynasties, Paper, Silk & Compass',
        introduction:
          'Along the Yellow and Yangtze rivers, patient craft guilds gifted humankind four inventions that transformed learning and navigation forever.',
        paragraphs: [
          'Rising from Shang bronze oracle-bone scripts through the Zhou dynasty—whose "Warring States" era sparked Confucian civic ethics and Daoist harmony with nature—Emperor Qin Shi Huang unified China in 221 BCE, standardizing axle widths, coins, and linking frontier ramparts into early sections of the Great Wall.',
          'During the glorious Han Dynasty (202 BCE–220 CE), China established civil service scholarship examinations, opened overland Silk Road caravans reaching Central Asia and India, and official Cai Lun perfected fine papermaking around 105 CE.',
          'Combined later under Tang and Song dynasties with woodblock/movable printing, magnetic compass navigation, and gunpowder, Chinese Four Great Inventions accelerated global literacy and sea exploration.'
        ],
        characters: ['Confucius', 'Qin Shi Huang', 'Cai Lun', 'Ban Zhao (historian)', 'Zheng He'],
        mainEvents: ['Unification of China (221 BCE) & Great Wall', 'Four Great Inventions: Paper, Printing, Compass, Gunpowder', 'Han Silk Road expansion'],
        importantPlaces: ['Xi’an (Chang’an)', 'Beijing', 'Dunhuang Mogao Caves'],
        interestingFacts: [
          'Nearly 8,000 life-sized unique clay Terracotta Warriors guard Emperor Qin Shi Huang’s mausoleum near Xi’an.',
          'Buddhist scholars from India and China collaborated closely translating manuscripts along oasis towns like Dunhuang.'
        ],
        moralOrSignificance: 'Standardized paper and ethical learning democratized human knowledge across continents.',
        illustration: img('world_history', 2),
        recap: ['China’s Four Great Inventions are paper, printing, the compass, and gunpowder.', 'Qin Shi Huang unified China in 221 BCE.', 'Cai Lun refined papermaking during the Han Dynasty (c. 105 CE).']
      },
      {
        id: 'wh_ch3',
        chapterNumber: 3,
        title: 'Classical Greece: Democracy, Philosophy & Drama',
        introduction:
          'On sunlit marble hillsides above the Aegean Sea, citizens gathered openly to debate laws, geometry, and tragedies.',
        paragraphs: [
          'Developing city-states (Poleis) across rugged islands and valleys, 5th-century BCE Athens experimented boldly with direct citizen Democracy (Demokratia—"rule of the people") inside the Ecclesia assembly alongside jury courts—even though rights remained restricted then to free adult male citizens.',
          'Athenian theater birthed poignant tragedies by Sophocles and Euripides questioning fate and conscience, while teachers Socrates, Plato (Academy), and Aristotle (Lyceum) laid systematic foundations of Western philosophy, logic, and political science.',
          'Further south in Alexandria, mathematician Euclid gathered plane geometry systematically in the Elements while Archimedes uncovered principles of levers, buoyancy, and mirrors.'
        ],
        characters: ['Pericles', 'Socrates', 'Plato', 'Aristotle', 'Euclid', 'Archimedes'],
        mainEvents: ['Athenian Direct Democracy', 'Olympic Games at Olympia (776 BCE)', 'Euclidean Geometry & Hellenistic science'],
        importantPlaces: ['Athens (Acropolis)', 'Alexandria Library', 'Olympia'],
        interestingFacts: [
          'The ancient Olympic Truce paused regional Greek conflicts so athletes could travel safely to compete every four years.',
          'Greek historian Herodotus ("Father of History") also recorded early distant accounts of India along the Indus!'
        ],
        moralOrSignificance: 'Critical questioning and open civic assemblies nurture philosophy and enduring science.',
        illustration: img('world_history', 3),
        recap: ['Athens pioneered early direct citizen Democracy in the 5th century BCE.', 'Socrates, Plato, and Aristotle shaped philosophical inquiry.', 'Euclid authored the Elements; Archimedes discovered buoyancy laws.']
      },
      {
        id: 'wh_ch4',
        chapterNumber: 4,
        title: 'Rome: From Republic Laws to Mediterranean Empire',
        introduction:
          'Engineering paved concrete roads, arched aqueducts, and codified civil law knit shores from Britain to Syria into an enduring Mediterranean network.',
        paragraphs: [
          'Beginning as the Roman Republic (509–27 BCE) governed by elected Consuls, Senate deliberations, and Citizens’ Tribunes alongside the written Twelve Tables law code, Rome expanded across the Mediterranean basin before transitioning to the Roman Empire under Augustus.',
          'Pioneering volcanic pozzolanic concrete and load-bearing arches, Roman engineers built subterranean sewers, multi-tiered aqueduct bridges like Pont du Gard feeding public fountains, amphitheaters like the Colosseum, and the soaring unreinforced concrete dome of the Pantheon.',
          'Simultaneously, maritime merchant fleets sailed annually via Egyptian Red Sea ports across the Indian Ocean to Muziris and Kaveripattinam seeking Indian pepper and silks.'
        ],
        characters: ['Cicero', 'Julius Caesar', 'Augustus', 'Marcus Aurelius'],
        mainEvents: ['Roman Republic & Twelve Tables Law', 'Aqueducts & Pantheon Concrete Dome', 'Indo-Roman Red Sea monsoon trade'],
        importantPlaces: ['Rome (Forum & Colosseum)', 'Pompeii', 'Berenike (Red Sea port)'],
        interestingFacts: [
          'Excavations at Berenike on Egypt’s Red Sea coast uncovered Indian black pepper pots and Tamil-Brahmi pottery sherds proving direct Indian-Roman sailor contacts!',
          'Latin became the root of French, Spanish, Italian, Portuguese, and Romanian ("Romance languages").'
        ],
        moralOrSignificance: 'Durable civic infrastructure and codified courts sustain sprawling regions—until corruption erodes them.',
        illustration: img('world_history', 4),
        recap: ['The Roman Republic posted written Twelve Tables law publicly.', 'Roman pozzolanic concrete and arches built aqueducts and the Pantheon.', 'Roman vessels traded Indian spices via Egyptian Red Sea harbors.']
      },
      {
        id: 'wh_ch5',
        chapterNumber: 5,
        title: 'Islamic Golden Age, Baghdad House of Wisdom & Maritime Trade',
        introduction:
          'Between the 8th and 13th centuries, scholars of Baghdad, Cordoba, and Cairo translated, tested, and expanded Indian and Greek sciences alike.',
        paragraphs: [
          'In Abbasid Baghdad’s grand Bayt al-Hikma (House of Wisdom), multilingual Muslim, Christian, Jewish, and Indian scholars collaborated warmly—translating Brahmagupta’s astronomy alongside Aristotle and Euclid into Arabic.',
          'Mathematician Muhammad ibn Musa al-Khwarizmi authored foundational treatises introducing Indian decimal numerals globally and giving Algebra its name ("al-jabr")—while his Latinized name birthed the word "Algorithm!"',
          'Meanwhile, Ibn al-Haytham pioneered experimental optics using the Camera Obscura, Ibn Sina (Avicenna) wrote the Canon of Medicine, and Arab-Indian dhows linked Kilwa, Calicut, and Malacca peacefully through monsoon sails.'
        ],
        characters: ['al-Khwarizmi', 'Ibn Sina (Avicenna)', 'Ibn al-Haytham', 'Al-Biruni'],
        mainEvents: ['Translation movement in Bayt al-Hikma', 'Origin of Algebra & Algorithm concepts', 'Al-Biruni’s careful study of Indian science & sanskrit (Kitab al-Hind)'],
        importantPlaces: ['Baghdad', 'Cordoba (Spain)', 'Cairo', 'Samarkand'],
        interestingFacts: [
          'Central Asian polymath Al-Biruni spent years mastering Sanskrit in 11th-century India to translate works on Indian mathematics and culture respectfully.',
          'Ibn al-Haytham insisted hypotheses must be tested strictly through controlled repeatable experiments—anticipating the modern scientific method.'
        ],
        moralOrSignificance: 'Science leaps forward whenever scholars translate and build respectfully upon every culture’s wisdom.',
        illustration: img('world_history', 5),
        recap: ['Baghdad’s House of Wisdom translated Indian numerals and Greek philosophy.', 'Al-Khwarizmi inspired both "Algebra" and "Algorithm."', 'Ibn al-Haytham championed controlled experimental optics.']
      },
      {
        id: 'wh_ch6',
        chapterNumber: 6,
        title: 'Great African, Andean & Mesoamerican Civilizations',
        introduction:
          'World history gleams brightly far beyond Eurasia—in West African desert universities, stone palaces of Great Zimbabwe, and Inca mountain terraces.',
        paragraphs: [
          'Across West Africa, the Mali Empire thrived around Timbuktu’s legendary Sankore University and mosques—preserving hundreds of thousands of astronomy, law, and medical manuscripts while Mali’s Mansa Musa amazed 14th-century Cairo with golden generosity.',
          'Further south, dry-stone mortarless walls of Great Zimbabwe rose gracefully without concrete; meanwhile across the Atlantic, Maya astronomers tracked Venus cycles accurately alongside Mesoamerican base-20 zero calendars.',
          'High in South America’s Andes Mountains, Inca engineers linked cloud-level Machu Picchu sanctuaries through 40,000 km of suspension stone trails, seismic mortarless masonry, and knotted quipu accounting cords!'
        ],
        characters: ['Mansa Musa', 'Pachacuti (Inca)', 'Queen Nzinga'],
        mainEvents: ['Manuscript libraries of Timbuktu', 'Construction of Great Zimbabwe', 'Inca mountain terraces & Machu Picchu'],
        importantPlaces: ['Timbuktu (Mali)', 'Great Zimbabwe', 'Machu Picchu (Peru)', 'Chichen Itza'],
        interestingFacts: [
          'Both the ancient Maya (independently around the 4th century CE) and ancient Indians developed dedicated zero symbols!',
          'Timbuktu’s desert families courageously hid and rescued over 350,000 medieval manuscripts in trunks during modern conflicts.'
        ],
        moralOrSignificance: 'Every continent holds brilliant architecture, astronomy, and libraries worthy of equal wonder.',
        illustration: img('world_history', 3),
        recap: ['Mali’s Timbuktu became a renowned medieval center of manuscript scholarship.', 'Great Zimbabwe featured giant mortarless granite masonry.', 'Incas engineered Machu Picchu, terraces, and quipu knotted cords.']
      },
      {
        id: 'wh_ch7',
        chapterNumber: 7,
        title: 'The Renaissance, Printing Press & Scientific Revolution',
        introduction:
          'How did a mechanical metal-type press in Germany help astronomers topple assumptions held for a thousand years?',
        paragraphs: [
          'Starting in 14th-century Italian city-states like Florence, the Renaissance ("rebirth") sparked humanism, linear artistic perspective through Leonardo da Vinci and Michelangelo, and direct inquiry into anatomy and classical manuscripts.',
          'Around 1440, Johannes Gutenberg’s movable metal-type printing press slashed book costs dramatically—enabling rapid continent-wide debate across science and philosophy.',
          'Soon, Nicolaus Copernicus placed the Sun near our planetary center, Galileo Galilei turned newly improved telescopes onto Jupiter’s moons, and Isaac Newton unified falling apples with planetary orbits inside the Principia Mathematica (1687).'
        ],
        characters: ['Leonardo da Vinci', 'Johannes Gutenberg', 'Nicolaus Copernicus', 'Galileo Galilei', 'Isaac Newton'],
        mainEvents: ['Gutenberg movable-type press (c. 1440)', 'Heliocentric model & Galileo’s telescope', 'Newton’s Principia Laws of Motion & Gravity (1687)'],
        importantPlaces: ['Florence', 'Mainz (Germany)', 'Padua', 'Cambridge'],
        interestingFacts: [
          'Chinese printer Bi Sheng created movable clay type around 1040 CE—400 years before Gutenberg’s metal-alloy press in Europe!',
          'Leonardo da Vinci’s mirror-written notebooks sketched flying gliders, diving suits, and water pumps centuries ahead of factories.'
        ],
        moralOrSignificance: 'Affordable printed books empower thinkers everywhere to check claims against observation.',
        illustration: img('world_history', 5),
        recap: ['Gutenberg’s press accelerated literacy and scientific exchange.', 'Copernicus and Galileo advanced the heliocentric solar system model.', 'Isaac Newton formulated laws of motion and universal gravitation.']
      },
      {
        id: 'wh_ch8',
        chapterNumber: 8,
        title: 'Age of Enlightenment, Revolutions & Human Rights',
        introduction:
          'When people asked why kings claimed divine authority without citizen consent, modern constitutional charters took shape.',
        paragraphs: [
          'Enlightenment thinkers such as John Locke, Montesquieu (who argued cleanly for separating Legislative, Executive, and Judicial powers), Voltaire, and early feminist Mary Wollstonecraft championed reason, free speech, and equal education.',
          'Those ideas helped ignite the American Declaration of Independence (1776), the French Revolution’s "Declaration of the Rights of Man and of the Citizen" (1789), and the world’s first successful Black enslaved-people’s revolution establishing Haiti (1804) under Toussaint Louverture.',
          'Yet contradictions remained: while republics celebrated liberty at home, European powers expanded overseas colonial empires—sparking 19th- and 20th-century anti-colonial struggles worldwide.'
        ],
        characters: ['Montesquieu', 'Mary Wollstonecraft', 'Toussaint Louverture', 'Abraham Lincoln'],
        mainEvents: ['Separation of Powers philosophy', 'American (1776), French (1789) & Haitian (1804) Revolutions', 'Global abolition of slavery movements'],
        importantPlaces: ['Philadelphia', 'Paris', 'Port-au-Prince', 'London'],
        interestingFacts: [
          'New Zealand became the first self-governing nation in 1893 to grant women the right to vote in national elections.',
          'Montesquieu’s separation-of-powers design strongly influenced democratic constitutions worldwide, including India’s.'
        ],
        moralOrSignificance: 'Liberty truly comes of age only when universal rights belong equally to every human being.',
        illustration: img('world_history', 6),
        recap: ['Montesquieu advocated separating legislative, executive, and judicial powers.', 'The Haitian Revolution (1791–1804) ended slavery and founded an independent republic.', 'New Zealand led national women’s suffrage in 1893.']
      },
      {
        id: 'wh_ch9',
        chapterNumber: 9,
        title: 'Industrial Revolution, World Wars & the United Nations',
        introduction:
          'Steam engines and railways shrank continents rapidly—while two devastating World Wars taught humanity the urgent price of peaceful cooperation.',
        paragraphs: [
          'Powered by coal, iron metallurgy, textiles, James Watt’s improved steam engine, and later electricity, the Industrial Revolution lifted productivity globally—yet crowded early factory workers into harsh slums until labor movements secured safety laws and weekends.',
          'Tragically, imperial rivalries sparked World War I (1914–1918) and World War II (1939–1945), claiming tens of millions of lives alongside the horrors of the Holocaust and the first atomic bombings at Hiroshima and Nagasaki.',
          'Determined "to save succeeding generations from the scourge of war," fifty nations founded the United Nations in 1945 and adopted the Universal Declaration of Human Rights in 1948—with Indian diplomat Hansa Mehta famously changing "all men are born free" to the inclusive **"All human beings are born free and equal!"**'
        ],
        characters: ['James Watt', 'Eleanor Roosevelt', 'Hansa Mehta', 'Mahatma Gandhi'],
        mainEvents: ['Industrial Revolution & steam railways', 'World Wars I & II (1914–1945)', 'Founding of UN (Oct 24, 1945) & Universal Declaration (1948)'],
        importantPlaces: ['Manchester', 'Hiroshima', 'San Francisco (UN Charter)', 'Paris (Palais de Chaillot)'],
        interestingFacts: [
          'India’s Hansa Mehta persuaded the UN Human Rights drafting committee in 1948 to ensure gender-inclusive wording ("All human beings").',
          'October 24 is celebrated worldwide annually as United Nations Day.'
        ],
        moralOrSignificance: 'Peace institutions and human-rights charters remain humanity’s shared shield against catastrophe.',
        illustration: img('world_history', 6),
        recap: ['The United Nations was founded on October 24, 1945 after WWII.', 'India’s Hansa Mehta helped change UDHR Article 1 wording to "All human beings."', 'Labor and civic reforms gradually protected industrial workers.']
      },
      {
        id: 'wh_ch10',
        chapterNumber: 10,
        title: 'Decolonization, Space Exploration & the Connected Earth',
        introduction:
          'Between 1947 and 1975, dozens of colonized nations across Asia and Africa reclaimed self-rule just as Earth looked fragile from space.',
        paragraphs: [
          'Inspired substantially by India’s 1947 independence and Non-Aligned solidarity at the 1955 Bandung Conference, leaders such as Kwame Nkrumah (Ghana), Julius Nyerere (Tanzania), and later Nelson Mandela (ending South African apartheid in 1994) dismantled formal empires across Africa and Asia.',
          'Simultaneously, humanity lifted off the home planet—Yuri Gagarin (1961), Valentina Tereshkova (1963), Neil Armstrong & Buzz Aldrin (Apollo 11, 1969), and international climate/conservation science linking oceans and atmosphere.',
          'Entering a digital, renewable-energy century, humanity shares one delicate blue orb where climate care, antibiotics, and open collaboration determine our shared future.'
        ],
        characters: ['Nelson Mandela', 'Kwame Nkrumah', 'Yuri Gagarin', 'Valentina Tereshkova', 'Wangari Maathai'],
        mainEvents: ['1955 Bandung Conference & African Independence', 'Human Spaceflight & Apollo 11 Moon Landing (1969)', 'End of Apartheid (1994) & Clean Energy Transition'],
        importantPlaces: ['Bandung (Indonesia)', 'Accra', 'Robben Island', 'Kennedy Space Center'],
        interestingFacts: [
          'Kenyan environmentalist Wangari Maathai won the Nobel Peace Prize (2004) for empowering women to plant over 50 million trees across Africa.',
          'The World Wide Web was gifted royalty-free to the public by Tim Berners-Lee at CERN in 1993.'
        ],
        moralOrSignificance: 'Sharing one small planet demands global friendship, ecological care, and equal dignity.',
        illustration: img('world_history', 7),
        recap: ['Bandung (1955) united newly independent Asian and African nations.', 'Nelson Mandela helped dismantle apartheid peacefully in South Africa.', 'Tim Berners-Lee invented the World Wide Web openly at CERN.']
      }
    ]
  },

  // =========================================================================
  // 11. INDIAN CONSTITUTION & GENERAL KNOWLEDGE (10 Chapters)
  // =========================================================================
  {
    categoryId: 'general_knowledge',
    categoryName: 'Indian Constitution & General Knowledge',
    subtitle: 'Making of the Constitution, Rights, Parliament, Judiciary & National Symbols',
    epistemicNote:
      'Grounded directly in Constituent Assembly debates, the Constitution of India (26 November 1949 / 26 January 1950), official national emblems, and parliamentary statutes.',
    chapters: [
      {
        id: 'gk_ch1',
        chapterNumber: 1,
        title: 'Constituent Assembly & Making of India’s Constitution',
        introduction:
          'How did 299 representatives write the world’s longest written democratic constitution inside 2 years, 11 months, and 18 days?',
        paragraphs: [
          'Convening for its historic first sitting on December 9, 1946 with Dr. Sachchidananda Sinha as temporary chair before electing Dr. Rajendra Prasad as permanent President, India’s Constituent Assembly included distinguished thinkers—including 15 pioneering women members such as Hansa Mehta, Dakshayani Velayudan, Durgabai Deshmukh, and Rajkumari Amrit Kaur.',
          'Guided by Constitutional Advisor B.N. Rau’s careful comparative research and the 7-member Drafting Committee chaired by Dr. B.R. Ambedkar, members debated every article openly across eleven monumental sessions.',
          'Adopted solemnly on **November 26, 1949** (celebrated annually as Constitution Day / Samvidhan Diwas), the Constitution entered full force on **January 26, 1950**—India’s Republic Day, honoring the 1930 Purna Swaraj pledge.'
        ],
        characters: ['Dr. B.R. Ambedkar', 'Dr. Rajendra Prasad', 'B.N. Rau', 'Dakshayani Velayudan', 'Prem Behari Narain Raizada'],
        mainEvents: ['First Constituent Assembly sitting (Dec 9, 1946)', 'Objectives Resolution & Drafting Committee', 'Adoption (Nov 26, 1949) & Commencement (Jan 26, 1950)'],
        importantPlaces: ['Constitution Hall (Central Hall of Parliament, New Delhi)', 'Santiniketan (Artworks)'],
        interestingFacts: [
          'Calligrapher Prem Behari Narain Raizada handwritten the entire original English Constitution in flowing italic style—refusing payment on one condition: writing his name on every page and his grandfather’s on the final sheet!',
          'Master artist Nandalal Bose and his Santiniketan students hand-illuminated every constitutional part with scenes from Mohenjo-daro to Freedom Struggle.'
        ],
        moralOrSignificance: 'Thoughtful public debate and artistic pride turned diversity into shared democratic law.',
        illustration: img('general_knowledge', 1),
        recap: ['Dr. Rajendra Prasad chaired the Constituent Assembly; Dr. B.R. Ambedkar chaired the Drafting Committee.', 'Adopted on November 26, 1949 and enacted on January 26, 1950.', 'Calligrapher Prem Behari Narain Raizada handwrote the original text with Santiniketan illustrations.']
      },
      {
        id: 'gk_ch2',
        chapterNumber: 2,
        title: 'The Preamble: Soul of the Republic',
        introduction:
          'In less than ninety majestic words, the Preamble answers who rules India and what ideals guide the nation.',
        paragraphs: [
          'Opening with **"WE, THE PEOPLE OF INDIA,"** the Preamble affirms unequivocally that sovereignty rests not with monarchs or external powers, but with ordinary Indian citizens themselves—rooted in Jawaharlal Nehru’s 1946 Objectives Resolution.',
          'It declares India a **Sovereign, Socialist, Secular, Democratic Republic**, pledging to secure four civic pillars for everyone: **Justice** (social, economic, political), **Liberty** (thought, expression, belief, faith, worship), **Equality** (status and opportunity), and **Fraternity** assuring individual dignity and national unity.',
          'In the landmark 1973 *Kesavananda Bharati* judgment, the Supreme Court affirmed that the Basic Structure of the Constitution—rooted deeply in the Preamble’s democratic ideals—cannot be destroyed.'
        ],
        characters: ['Jawaharlal Nehru', 'Alladi Krishnaswami Ayyar', 'Supreme Court Bench (1973)'],
        mainEvents: ['Objectives Resolution (Dec 13, 1946)', '42nd Amendment additions (1976)', 'Basic Structure Doctrine (1973)'],
        importantPlaces: ['Parliament House', 'Supreme Court of India'],
        interestingFacts: [
          'The three words "Socialist," "Secular," and "Integrity" were added to the Preamble by the 42nd Constitutional Amendment in 1976.',
          'Beohar Rammanohar Sinha illuminated the ornamental gold border framing the original Preamble.'
        ],
        moralOrSignificance: 'Every citizen holds equal co-ownership of "We, the People of India."',
        illustration: img('general_knowledge', 2),
        recap: ['Sovereignty in India belongs to "We, the People of India."', 'The four core ideals are Justice, Liberty, Equality, and Fraternity.', 'Kesavananda Bharati (1973) established the Basic Structure Doctrine.']
      },
      {
        id: 'gk_ch3',
        chapterNumber: 3,
        title: 'Fundamental Rights: Shield of Every Citizen',
        introduction:
          'Found in Part III (Articles 12–35), Fundamental Rights act as an enforceable shield protecting individuals against unfair state power.',
        paragraphs: [
          'India’s Constitution originally provided seven Fundamental Rights and today guarantees **six comprehensive categories**: Right to Equality (Articles 14–18, abolishing untouchability & titles), Right to Freedom (Articles 19–22, speech, peaceful assembly, life & personal liberty, plus Article 21A free compulsory education ages 6–14!), Right against Exploitation (Articles 23–24, banning forced labor & child labor), Right to Freedom of Religion (Articles 25–28), Cultural & Educational Rights (Articles 29–30), and Right to Constitutional Remedies (Article 32).',
          'Dr. B.R. Ambedkar famously called **Article 32** the **"Heart and Soul of the Constitution"** because without an independent court issuing writs (Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari), paper rights mean nothing!',
          'The 86th Amendment (2002) elevated free elementary education (Article 21A) directly to a Fundamental Right for every child.'
        ],
        characters: ['Dr. B.R. Ambedkar', 'Sardar Patel (Chair, Fundamental Rights Sub-Committee)'],
        mainEvents: ['Enshrinement of Part III (Articles 12–35)', '44th Amendment shifting Right to Property to Article 300A (1978)', '86th Amendment inserting Article 21A Right to Education (2002)'],
        importantPlaces: ['Supreme Court & State High Courts'],
        interestingFacts: [
          'While most Article 19 freedoms apply strictly to citizens, Article 14 (Equality before Law) and Article 21 (Protection of Life & Personal Liberty) protect ALL persons in India!',
          'India’s Fundamental Rights inspired Part III’s "Magna Carta of India" nickname.'
        ],
        moralOrSignificance: 'Rights remain living protections only when every young citizen knows how courts enforce them.',
        illustration: img('general_knowledge', 3),
        recap: ['Part III protects six categories of Fundamental Rights.', 'Article 32 ("Heart and Soul") grants direct Supreme Court remedies.', 'Article 21A guarantees free elementary education for children aged 6–14.']
      },
      {
        id: 'gk_ch4',
        chapterNumber: 4,
        title: 'Directive Principles & Fundamental Duties',
        introduction:
          'Balanced alongside individual rights stand society’s welfare goals and every citizen’s civic responsibilities.',
        paragraphs: [
          'Placed in Part IV (Articles 36–51), Directive Principles of State Policy (inspired partly by Ireland’s Constitution) guide elected governments toward living wages, village Panchayats (Article 40), free legal aid (39A), environmental forest protection (48A), and international peace (Article 51).',
          'Added in 1976 via the 42nd Amendment on the Swaran Singh Committee’s recommendations, **Part IVA (Article 51A)** lists eleven **Fundamental Duties** for citizens—respecting the Flag and Anthem, cherishing freedom-struggle ideals, protecting lakes and wildlife, developing scientific temper and humanism, and guarding public property.',
          'The 11th Fundamental Duty (added by the 86th Amendment, 2002) affirms parents’ responsibility to provide educational opportunities for their children aged 6–14.'
        ],
        characters: ['Sir B.N. Rau', 'Swaran Singh Committee'],
        mainEvents: ['Part IV Welfare Directives (Articles 36–51)', 'Part IVA Fundamental Duties added (1976)', '11th Duty on child education added (2002)'],
        importantPlaces: ['Gram Panchayats across India', 'Sansad Bhavan'],
        interestingFacts: [
          'Fundamental Duty 51A(h) uniquely makes "developing scientific temper, humanism and the spirit of inquiry and reform" a constitutional civic duty!',
          'Unlike Fundamental Rights, Directive Principles and Fundamental Duties are non-justiciable directly yet shape national laws deeply.'
        ],
        moralOrSignificance: 'Healthy democracies pair strong personal rights with daily responsibility toward nature, neighbors, and truth.',
        illustration: img('general_knowledge', 4),
        recap: ['Part IV Directive Principles guide social and environmental welfare policy.', 'Article 51A lists 11 Fundamental Duties including protecting wildlife and developing scientific temper.', 'Rights and Duties work hand in hand.']
      },
      {
        id: 'gk_ch5',
        chapterNumber: 5,
        title: 'Indian Parliament & How Laws Are Made',
        introduction:
          'Every national bill passes scrutiny across two distinct chambers before becoming an Act of Parliament.',
        paragraphs: [
          'India’s Parliament (Sansad) comprises three integral parts: **the President of India**, the **Rajya Sabha** (Council of States, permanent upper house up to 250 members representing states), and the **Lok Sabha** (House of the People, directly elected across constituencies up to 550 members, led by the Speaker).',
          'How does an Ordinary Bill become Law? Introduced in either House, it undergoes Three Readings: first introduction, thorough clause-by-clause scrutiny (often by Standing Committees), and voting across both Houses before the President grants assent. A **Money Bill** (Article 110) must originate exclusively in the Lok Sabha with the Speaker certifying it.',
          'Through **Question Hour**, Zero Hour, and Public Accounts Committees, opposition and ruling MPs alike question ministers daily—holding government spending publicly accountable.'
        ],
        characters: ['Ganesh Vasudev Mavalankar (First Lok Sabha Speaker)', 'Dr. Sarvepalli Radhakrishnan (First Rajya Sabha Chairman)'],
        mainEvents: ['First Elected Parliament (1952)', 'Three Readings of a Bill & Joint Sitting (Art. 108)', 'Creation of the New Sansad Bhavan (2023)'],
        importantPlaces: ['Sansad Bhavan (New Delhi)', 'State Legislative Assemblies'],
        interestingFacts: [
          'Rajya Sabha cannot be dissolved permanently; one-third of its members retire smoothly every two years.',
          'The 73rd and 74th Constitutional Amendments (1992) strengthened Grassroots Panchayati Raj and Urban Municipalities as the third tier of democracy!'
        ],
        moralOrSignificance: 'Patient parliamentary scrutiny across elected representatives keeps power accountable to citizens.',
        illustration: img('general_knowledge', 5),
        recap: ['Parliament consists of the President, Rajya Sabha, and Lok Sabha.', 'Money Bills (Article 110) can only be introduced in the Lok Sabha.', '73rd & 74th Amendments empower Gram Panchayats and Municipalities.']
      },
      {
        id: 'gk_ch6',
        chapterNumber: 6,
        title: 'The Supreme Court & Independent Judiciary',
        introduction:
          'Carrying the Sanskrit motto "Yato Dharmastato Jayah" (Where there is Dharma, there is Victory), courts safeguard constitutional balance.',
        paragraphs: [
          'Inaugurated on January 28, 1950 with Harilal Jekisundas Kania as first Chief Justice, the **Supreme Court of India** stands at the apex of an integrated single judicial pyramid spanning State High Courts down to District Courts.',
          'Empowering Judicial Review under Articles 13, 32, and 226, courts can strike down laws violating Fundamental Rights or the Constitution’s Basic Structure, settle federal disputes between Union and States, and protect citizens through Public Interest Litigation (PIL)—pioneered notably by Justice P.N. Bhagwati so even voiceless citizens could seek justice via a simple postcard!',
          'Meanwhile, Justice M. Fathima Beevi became the first woman Judge of the Supreme Court in 1989, opening doors for broader judicial representation.'
        ],
        characters: ['Justice H.J. Kania', 'Justice P.N. Bhagwati', 'Justice M. Fathima Beevi', 'Justice Anna Chandy'],
        mainEvents: ['Inauguration of Supreme Court (Jan 28, 1950)', 'Expansion of Public Interest Litigation (1980s)', 'First Female Supreme Court Judge (1989)'],
        importantPlaces: ['Tilak Marg Supreme Court Building (New Delhi)', 'High Courts of States'],
        interestingFacts: [
          'Anna Chandy became India’s first female judge (1937) and first woman High Court Judge (1959 in Kerala)—ahead of several Western nations!',
          'The Supreme Court acts as ultimate "Guardian of the Constitution."'
        ],
        moralOrSignificance: 'An impartial, fearless judiciary protects even a single citizen against arbitrary power.',
        illustration: img('general_knowledge', 6),
        recap: ['Justice H.J. Kania was India’s first Chief Justice (1950).', 'M. Fathima Beevi was the first woman appointed to India’s Supreme Court.', 'Public Interest Litigation opened court access for vulnerable communities.']
      },
      {
        id: 'gk_ch7',
        chapterNumber: 7,
        title: 'National Symbols: Flag, Emblem, Anthem & Heritage Icons',
        introduction:
          'Every hue, spoke, and wild emblem chosen for the Republic carries thoughtful ethical and ecological symbolism.',
        paragraphs: [
          'Designed upon Pingali Venkayya’s framework and adopted by the Constituent Assembly on **July 22, 1947**, the **Tiranga** in 3:2 proportion displays deep Saffron (courage & sacrifice), pure White with the 24-spoke navy-blue **Ashoka Chakra** (truth, peace & ceaseless righteous motion), and India Green (growth & fertility).',
          'Adopted on January 26, 1950, the **State Emblem** derives from Ashoka’s Sarnath Lion Capital showing four back-to-back lions atop a drum carrying the bull, horse, elephant, and lion—inscribed below with "Satyameva Jayate."',
          'Adopted January 24, 1950, Rabindranath Tagore’s **Jana Gana Mana** serves as National Anthem alongside Bankim Chandra Chattopadhyay’s **Vande Mataram** as National Song—paired with National Animal Royal Bengal Tiger, National Bird Indian Peacock, National Aquatic Animal Ganges River Dolphin, and Banyan Tree.'
        ],
        characters: ['Pingali Venkayya', 'Surayya Tyabji', 'Rabindranath Tagore', 'Bankim Chandra Chattopadhyay'],
        mainEvents: ['Flag Adoption (July 22, 1947)', 'Anthem & Song Adoption (Jan 24, 1950)', 'State Emblem Adoption (Jan 26, 1950)'],
        importantPlaces: ['Sarnath Lion Capital Museum', 'Constituent Assembly Hall'],
        interestingFacts: [
          'The National Flag’s length-to-height ratio must strictly remain 3:2, and the navy-blue Ashoka Chakra bears exact 24 spokes.',
          'The Saka Samvat National Calendar begins on Chaitra 1 (March 22, or March 21 in leap years).'
        ],
        moralOrSignificance: 'Honoring national symbols means practicing courage, truth, and ecological care daily.',
        illustration: img('general_knowledge', 7),
        recap: ['Pingali Venkayya designed the framework of India’s 3:2 Tricolour.', 'The State Emblem features Sarnath’s four lions and "Satyameva Jayate."', 'Ganges River Dolphin is India’s National Aquatic Animal.']
      },
      {
        id: 'gk_ch8',
        chapterNumber: 8,
        title: 'Geography of India: Rivers, Peaks & Ecological Treasures',
        introduction:
          'Stretching across 28 States and 8 Union Territories, India’s geography links glacier peaks, desert dunes, rainforests, and island archipelagos.',
        paragraphs: [
          'Crowned northward by the Himalayan range—including Kanchenjunga (8,586 m, India’s highest Himalayan peak) and vibrant Ladakh cold deserts—northern plains are nourished by snow-fed Indus, Ganga, and Brahmaputra systems before meeting the Sundarbans mangrove delta.',
          'Across peninsular India rise ancient Western and Eastern Ghats (UNESCO biodiversity hotspot!) feeding rain-dependent rivers—Godavari ("Dakshin Ganga"), Krishna, Kaveri, plus westward-flowing Narmada and Tapti emptying into the Arabian Sea.',
          'From coastal Backwaters of Kerala to Assam’s one-horned rhinos in Kaziranga, Gujarat’s Asiatic lions in Gir, and Andaman-Nicobar coral reefs, geography shapes India’s extraordinary biodiversity.'
        ],
        characters: ['Geographers & Forest Rangers', 'Sunderlal Bahuguna (Chipko Movement)'],
        mainEvents: ['Biodiversity preservation in Western Ghats & Northeast', '1973 Project Tiger & Chipko tree-hugging conservation', 'Coastal & Island ecology stewardship'],
        importantPlaces: ['Kanchenjunga', 'Sundarbans', 'Gir Forest', 'Kaziranga', 'Andaman & Nicobar'],
        interestingFacts: [
          'India currently comprises 28 States and 8 Union Territories.',
          'Both Narmada and Tapti flow distinctly westward through rift valleys into the Arabian Sea rather than eastward to the Bay of Bengal.'
        ],
        moralOrSignificance: 'Every river and mountain valley depends on thoughtful human stewardship.',
        illustration: img('general_knowledge', 4),
        recap: ['India has 28 States and 8 Union Territories.', 'Narmada and Tapti flow westward into the Arabian Sea; Godavari flows east.', 'Sundarbans forms the world’s largest tidal mangrove forest.']
      },
      {
        id: 'gk_ch9',
        chapterNumber: 9,
        title: 'Constitutional Bodies: Election Commission, CAG & Federalism',
        introduction:
          'Impartial watchdogs—independent from day-to-day party politics—keep elections honest and public accounts transparent.',
        paragraphs: [
          'Under **Article 324**, the **Election Commission of India (ECI)** supervises parliamentary, state assembly, and presidential elections impartially across snowy mountain booths and remote island villages alike—ensuring a single voter waiting in Gir Forest receives their own ballot booth!',
          'Similarly, the **Comptroller and Auditor General (CAG, Art. 148)** audits public expenditures transparently, **UPSC** conducts merit-based civil exams, and the **Finance Commission (Art. 280)** balances tax revenue fairly between Union and States.',
          'Through clear **Union, State, and Concurrent Lists** in the Seventh Schedule, cooperative federalism lets regions govern local languages and policing while safeguarding national unity.'
        ],
        characters: ['Sukumar Sen', 'T.N. Seshan', 'Independent Auditors & Polling Officers'],
        mainEvents: ['Founding of ECI (Jan 25, 1950)', 'National Voters’ Day observance (Jan 25)', 'Federal Seventh Schedule division of powers'],
        importantPlaces: ['Nirvachan Sadan (New Delhi)', 'Polling Stations nationwide'],
        interestingFacts: [
          'January 25—Election Commission’s founding day—is celebrated nationwide as National Voters’ Day.',
          'A single citizen in Banej inside Gir Forest famously gets a dedicated polling booth every election so no citizen is excluded.'
        ],
        moralOrSignificance: 'Fair referees—autonomous election commissions and public auditors—preserve civic trust.',
        illustration: img('general_knowledge', 5),
        recap: ['Article 324 empowers the independent Election Commission of India.', 'January 25 is celebrated annually as National Voters’ Day.', 'Seventh Schedule divides legislative subjects across Union, State, and Concurrent Lists.']
      },
      {
        id: 'gk_ch10',
        chapterNumber: 10,
        title: 'Digital India, Citizen Empowerment & Informed General Knowledge',
        introduction:
          'An engaged young citizen pairs constitutional awareness with practical curiosity about public institutions, awards, and the wider world.',
        paragraphs: [
          'Modern civic empowerment shines through tools like the **Right to Information Act (RTI, 2005)** letting citizens inspect government records transparently, **Unified Payments Interface (UPI)** expanding low-cost digital inclusion across street vendors, and **Aadhaar-linked direct benefits** reducing leakages.',
          'Culturally, India honors extraordinary service through civilian awards—**Bharat Ratna**, Padma Vibhushan, Padma Bhushan, and Padma Shri—and military gallantry medals like the **Param Vir Chakra**, instituted on January 26, 1950 (first awarded to Major Somnath Sharma).',
          'Whether reading your local municipality budget, protecting endangered habitats, or voting thoughtfully at age 18 (lowered from 21 via the 61st Amendment, 1988), democracy thrives through informed participation!'
        ],
        characters: ['Major Somnath Sharma', 'Grassroots RTI Activists', 'Young First-Time Voters'],
        mainEvents: ['61st Amendment lowering voting age to 18 (1988)', 'Right to Information Act (2005)', 'Digital public infrastructure (UPI / Digital India)'],
        importantPlaces: ['Gram Sabhas', 'Parliament Digital Archives'],
        interestingFacts: [
          'The 61st Constitutional Amendment reduced India’s universal voting age from 21 to 18 in 1988–89.',
          'India’s Param Vir Chakra highest gallantry medal was designed by Savitri Khanolkar showing the Vajra motif.'
        ],
        moralOrSignificance: 'General knowledge isn’t trivia—it is your everyday compass as an active, thoughtful citizen.',
        illustration: img('general_knowledge', 7),
        recap: ['The 61st Amendment lowered the voting age in India from 21 to 18.', 'Right to Information Act (2005) strengthens citizen transparency.', 'Param Vir Chakra is India’s highest military gallantry decoration.']
      }
    ]
  }
];
