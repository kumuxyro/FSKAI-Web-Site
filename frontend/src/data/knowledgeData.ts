import {
  KnowledgeCategory,
  TimelineMilestone,
  EtiquetteCard,
  TerminologyItem,
  KnowledgeFAQ,
  ResourceItem,
  PhilosophyQuote
} from '../types/knowledge';

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  {
    id: 'history',
    title: 'History of Shotokan',
    subtitle: 'From Okinawa to the Global Arena',
    description: 'Trace the evolutionary roots of Shotokan Karate from ancient Okinawan Te to Master Gichin Funakoshi and modern global organizations.',
    iconName: 'Scroll',
    color: '#E50914',
    badge: 'Heritage & Roots',
    longContent: 'Shotokan Karate originated in Okinawa, synthesized by Master Gichin Funakoshi in the early 20th century. By combining elements from Shorei-ryu and Shorin-ryu master traditions, Funakoshi transformed martial combat into a lifetime path of personal development (Karate-Do). The name "Shotokan" derives from Funakoshi’s pen name "Shoto" (Pine Waves) and "Kan" (Hall).',
    keyTakeaways: [
      'Originated in Okinawa through fusion of Chinese Kempo and indigenous Okinawan Te.',
      'Introduced to mainland Japan in 1922 during a physical education demonstration in Tokyo.',
      'Transformed from "Empty Hand" (唐手) to "Way of the Empty Hand" (空手道) emphasizing spiritual discipline.',
      'Expanded globally post-WWII under the Japan Karate Association (JKA) and Master Hidetaka Nishiyama.'
    ]
  },
  {
    id: 'philosophy',
    title: 'Karate Philosophy',
    subtitle: 'Mind, Spirit & The Niju Kun',
    description: 'Explore the 20 fundamental principles (Niju Kun) and core philosophical tenets that guide martial ethics on and off the tatami.',
    iconName: 'BookOpen',
    color: '#E50914',
    badge: 'Code & Ethos',
    longContent: 'At the heart of Shotokan lies the conviction that karate is 80% mental and 20% physical. Master Funakoshi established the Niju Kun (Twenty Precepts) to ensure students used karate for character perfection rather than conflict. The first and last rules state that Karate begins and ends with respect (Rei).',
    keyTakeaways: [
      'Dojo Kun: Character, Sincerity, Effort, Etiquette, and Self-Control.',
      'Karate ni Sente Nashi: There is no first strike in Karate; defense precedes attack.',
      'Mind of Water (Mizu no Kokoro) & Mind of Moon (Tsuki no Kokoro) for combat awareness.',
      'Ultimate goal: The perfection of human character through rigorous physical training.'
    ]
  },
  {
    id: 'etiquette',
    title: 'Dojo Etiquette',
    subtitle: 'Reiho & Sacred Practice Rules',
    description: 'Master the traditional rules of conduct, bowing protocols, gi care, and mutual respect observed in standard Shotokan dojos.',
    iconName: 'Shield',
    color: '#E50914',
    badge: 'Protocol & Manners',
    longContent: 'Dojo etiquette (Reiho) forms the protective shield around hard combat practice. By adhering strictly to ritualized courtesy—such as bowing upon entering the dojo, addressing instructors as Sensei, and maintaining a clean uniform—athletes cultivate deep humility and mutual protection.',
    keyTakeaways: [
      'Ritsurei (standing bow at 30 degrees) and Zarei (seated bowing in Seiza).',
      'Maintaining spotless Gi (uniform) and correctly tied Obi (belt) as symbols of commitment.',
      'Greeting training partners with "Osu" to signify perseverance and respect.',
      'Punctuality and active assistance in maintaining dojo cleanliness before and after class.'
    ]
  },
  {
    id: 'terminology',
    title: 'Karate Terminology',
    subtitle: 'Glossary of Japanese Commands & Techniques',
    description: 'A searchable reference dictionary covering stances, blocks, strikes, kicks, and referee terminology used in competition.',
    iconName: 'Languages',
    color: '#E50914',
    badge: 'Language of Dojo',
    longContent: 'Japanese terminology is the universal language of karate worldwide. Whether training in Mumbai, Tokyo, London, or Sydney, commands like "Seiza", "Hajime", and "Yame" unite athletes across borders without language barriers.',
    keyTakeaways: [
      'Universal global standard for commands, stances, and technical names.',
      'Essential for grading examinations, kata performance, and international refereeing.',
      'Includes counting from Ichi (1) to Ju (10) and body target levels (Jodan, Chudan, Gedan).'
    ]
  },
  {
    id: 'kihon',
    title: 'Kihon (Fundamentals)',
    subtitle: 'Biomechanical Power & Stances',
    description: 'Discover the foundational pillars: hip rotation (Koshino Kaiten), expansion/contraction, kime (focus), and dynamic rooted stances.',
    iconName: 'Zap',
    color: '#E50914',
    badge: 'Core Biomechanics',
    longContent: 'Kihon is the systematic repetition of fundamental techniques to build muscle memory, explosive hip drive, precise body alignment, and instant tension/relaxation cycles. Without strong Kihon, Kata lacks power and Kumite lacks precision.',
    keyTakeaways: [
      'Kime (Focus): Maximum energy transfer at the moment of impact.',
      'Koshino Kaiten (Hip Rotation): Generating explosive torque from core muscles.',
      'Rooted Stances: Zenkutsu-dachi (front stance) and Kokutsu-dachi (back stance) for balance.',
      'Hikite (Pulling Hand): Equal opposite reaction force for kinetic power amplification.'
    ]
  },
  {
    id: 'kata',
    title: 'Kata (Forms & Bunkai)',
    subtitle: 'The Encrypted Library of Combat',
    description: 'Understand the 26 Shotokan Katas, from Heian Shodan to Unsu, and how Bunkai reveals hidden self-defense applications.',
    iconName: 'Compass',
    color: '#E50914',
    badge: 'Forms & Applications',
    longContent: 'Kata is a formalized sequence of defensive and offensive movements against imaginary opponents. Beyond formal aesthetics, Kata contains encrypted combative wisdom—including joint locks, throws, vital point strikes, and escapes—unlocked through Bunkai analysis.',
    keyTakeaways: [
      '26 official Shotokan katas starting with 5 Heian (Peaceful Mind) foundational forms.',
      'Advanced master katas: Kanku-Dai, Jion, Enpi, Hangetsu, Kanku-Sho, and Unsu.',
      'Embusen: The prescribed line of movement that must return to the exact starting point.',
      'Bunkai & Oyo: Practical combative analysis and dynamic application against real partners.'
    ]
  },
  {
    id: 'kumite',
    title: 'Kumite (Sparring)',
    subtitle: 'Combat Strategy & Distance Control',
    description: 'Explore the progression from Gohon Kumite (5-step) to Jiyu Kumite (free sparring) and modern WKF championship point fighting.',
    iconName: 'Swords',
    color: '#E50914',
    badge: 'Sparring Tactics',
    longContent: 'Kumite bridges static technical practice with dynamic combat realities. FSKAI athletes progress through structured steps—Gohon, Sanbon, Kihon Ippon, and Jiyu Ippon—before engaging in full speed Jiyu Kumite (free sparring) with control.',
    keyTakeaways: [
      'Ma-ai (Spatial Distance): Calculating optimal attack and retreat ranges.',
      'Sen-no-sen: Attacking simultaneously as opponent initiates motion.',
      'De-ai: Intercepting attack midway through execution with counter timing.',
      'Safety and Control (Sundai): Delivering maximum power with hairline stopping control.'
    ]
  },
  {
    id: 'self-defence',
    title: 'Self-Defence (Goshin-jutsu)',
    subtitle: 'Tactical Awareness & Practical Protection',
    description: 'Practical street application of Shotokan principles, situational awareness, vital target strikes, and escape biomechanics.',
    iconName: 'Target',
    color: '#E50914',
    badge: 'Real-World Tactics',
    longContent: 'While sports competition emphasizes point scoring and rules, Goshin-Jutsu focuses on survival, conflict de-escalation, rapid counter-striking, and escaping dangerous physical holds or multiple aggressors.',
    keyTakeaways: [
      'Conflict de-escalation and situational threat scanning.',
      'Joint manipulation, wrist release escapes, and balance breaking (Kuzushi).',
      'Targeting vulnerable weak points (eyes, throat, groin, solar plexus).',
      'Mental composure under acute threat adrenaline surges.'
    ]
  }
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'origins',
    period: '1400s – 1800s',
    title: 'Ancient Okinawan & Shaolin Roots',
    subtitle: 'The Creation of Okinawan Te',
    description: 'Under weapon bans imposed by King Sho Shin and later the Satsuma Clan, Okinawan masters synthesized indigenous boxing (Te) with Southern Chinese Shaolin Kempo in strict secrecy, crafting lethal hand-to-hand combat methods.',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000',
    keyFigures: ['Busho Matsumura', 'Itosu Anko', 'Higashionna Kanryo'],
    historicalImpact: 'Laid the foundational Katas and physical conditioning methods that later shaped modern Shotokan.',
    location: 'Shuri & Naha, Okinawa',
    tags: ['Secret Practice', 'Shorin-Ryu', 'Shorei-Ryu', 'Okinawa']
  },
  {
    id: 'founder',
    period: '1922',
    title: 'Master Gichin Funakoshi & The Tokyo Public Debut',
    subtitle: 'Birth of Modern Karate-Do',
    description: 'Master Gichin Funakoshi demonstrated Karate at the First National Athletic Exhibition in Tokyo at the invitation of Jigoro Kano (Founder of Judo). Its popularity led to Karate being introduced into Japanese universities and military academies.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000',
    keyFigures: ['Master Gichin Funakoshi', 'Jigoro Kano', 'Gigo Funakoshi'],
    historicalImpact: 'Systematized Shotokan with standardized stances, white/black gi, belt ranking system, and philosophical precepts (Niju Kun).',
    location: 'Tokyo, Japan',
    tags: ['Funakoshi', 'First Demonstration', 'Tokyo', 'Shotokan Creation']
  },
  {
    id: 'global-expansion',
    period: '1950s – 1980s',
    title: 'Global Expansion & Modern Competition',
    subtitle: 'The Spread across Europe, Americas & Asia',
    description: 'Following Master Funakoshi’s passing in 1957, senior JKA masters were dispatched worldwide to introduce Shotokan. International federations codified competition rules, sports science integration, and unified referee standards.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
    keyFigures: ['Masatoshi Nakayama', 'Hidetaka Nishiyama', 'Hirokazu Kanazawa'],
    historicalImpact: 'Transformed traditional karate into a world-renowned competitive martial sport recognized by Olympic committees.',
    location: 'Worldwide',
    tags: ['JKA', 'SKIF', 'International Champions', 'WKF Standard']
  },
  {
    id: 'fskai-legacy',
    period: '1995 – 2010s',
    title: 'Establishment of FSKAI under Sensei Sunil Gavaskar',
    subtitle: '30+ Years of High-Performance Leadership',
    description: 'Sensei Sunil Gavaskar established Funakoshi Shotokan Karate Association International (FSKAI) to uphold authentic Shotokan standards, champion athletic conditioning, and develop international black belt medalists.',
    image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=1000',
    keyFigures: ['Sensei Sunil Gavaskar', 'FSKAI Senior Technical Committee'],
    historicalImpact: 'Trained over 15,000 students, certified 800+ black belts, and led national teams to international championship podiums.',
    location: 'Mumbai & Global Dojos',
    tags: ['FSKAI Foundation', 'Sensei Sunil Gavaskar', 'National Dominance']
  },
  {
    id: 'modern-era',
    period: 'Present Day',
    title: 'The Modern Digital & Olympic Era',
    subtitle: 'Combining Tradition with Sports Science',
    description: 'Today, FSKAI combines high-tech biomechanical athletic analysis with traditional Shotokan values, maintaining its elite position in international sport karate while preserving the timeless spirit of Karate-Do.',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&q=80&w=1000',
    keyFigures: ['FSKAI World Athletes', 'International Youth Division'],
    historicalImpact: 'Pioneered digital knowledge hubs, video referee technology, and athletic nutrition programs for karate fighters.',
    location: 'Global FSKAI Network',
    tags: ['High Performance', 'Sports Science', 'Youth Champions', 'Future Era']
  }
];

export const ETIQUETTE_CARDS: EtiquetteCard[] = [
  {
    id: 'respect-rei',
    title: 'Respect & Courtesy',
    japaneseTitle: 'Rei (礼)',
    iconName: 'HeartHandshake',
    shortDesc: 'Karate begins with respect and ends with respect. Honoring instructors, partners, and the training space.',
    detailedRules: [
      'Bow (Rei) facing the Dojo center upon stepping onto or off the tatami mat.',
      'Bow to your training partner before and after every drill or sparring match.',
      'Address instructors as "Sensei" and senior black belts as "Senpai".',
      'Never cross directly in front of practicing athletes without bowing.'
    ],
    dojoSignificance: 'Humility prevents arrogance. Courtesy ensures a safe training climate where combat power can be practiced with trust.'
  },
  {
    id: 'discipline-focus',
    title: 'Mindfulness & Discipline',
    japaneseTitle: 'Zanshin (残心)',
    iconName: 'Eye',
    shortDesc: 'Unwavering focus from the moment you step into the dojo until training concludes.',
    detailedRules: [
      'Maintain alert posture (Zanshin) during explanations; avoid leaning against walls.',
      'Respond promptly and energetically with "Osu!" when receiving instructions.',
      'Keep mobile devices silent and stored inside lockers prior to class start.',
      'Remain silent and focused during Seiza (meditation) at class commencement.'
    ],
    dojoSignificance: 'Focus prevents injuries during high-speed Kumite and builds psychological resilience under intense pressure.'
  },
  {
    id: 'bowing-protocol',
    title: 'Bowing Protocols',
    japaneseTitle: 'Ritsurei & Zarei (立礼・座礼)',
    iconName: 'Users',
    shortDesc: 'Formal standing and seated bowing procedures observing exact angles and eye contact ethics.',
    detailedRules: [
      'Ritsurei: Stand in Musubi-dachi (heels together), bend forward 30 degrees maintaining back straight.',
      'Zarei: Kneel into Seiza, place left hand then right hand on tatami forming a subtle triangle.',
      'Shomen-ni-Rei (Bow to front/lineage), Sensei-ni-Rei (Bow to Chief Instructor), Otagai-ni-Rei (Bow to fellow students).',
      'Do not bow with eyes fixed hostilely on partner during formal bowing rituals.'
    ],
    dojoSignificance: 'Bowing acknowledges the lineage of grandmasters and pledges mutual safety with your training partner.'
  },
  {
    id: 'uniform-care',
    title: 'Uniform & Belt Honor',
    japaneseTitle: 'Dogi & Obi (道着・帯)',
    iconName: 'Sparkles',
    shortDesc: 'Maintaining clean, crisp martial attire and treating the Obi (belt) with deep personal pride.',
    detailedRules: [
      'Ensure Karate Gi is clean, pressed, and properly fits without trailing sleeves.',
      'Tie Obi evenly with tails of equal length symbolizing balanced spirit and body.',
      'Never wash or throw your belt carelessly on the floor; fold and store with care.',
      'Remove all jewelry, rings, watches, and sharp accessories before stepping on mats.'
    ],
    dojoSignificance: 'The condition of your uniform reflects your internal discipline and respect for the art.'
  },
  {
    id: 'punctuality-prep',
    title: 'Punctuality & Dojo Care',
    japaneseTitle: 'Soji & Time (掃除)',
    iconName: 'Clock',
    shortDesc: 'Arriving early, preparing mind and body, and taking active ownership of dojo cleanliness.',
    detailedRules: [
      'Arrive 15 minutes prior to class to change, stretch, and center your thoughts.',
      'If arriving late, bow onto the mat, kneel in Seiza at the edge, and await Sensei’s permission.',
      'Participate willingly in cleaning the dojo mats (Soji) before and after training.',
      'Keep finger and toe nails neatly trimmed to avoid scratching partners.'
    ],
    dojoSignificance: 'Taking ownership of the dojo fosters community brotherhood and personal responsibility.'
  },
  {
    id: 'ethics-humility',
    title: 'Training Ethics & Non-Violence',
    japaneseTitle: 'Karate-Do Ethos (空手道)',
    iconName: 'Award',
    shortDesc: 'Using martial skill exclusively for defense, justice, and self-perfection.',
    detailedRules: [
      'Never use karate techniques recklessly outside the dojo except in genuine self-defense.',
      'Practice controlled techniques during light sparring to protect less experienced teammates.',
      'Celebrate partners’ progress and support fellow students in their grading journeys.',
      'Embrace critique from Sensei with gratitude and immediate willingness to refine.'
    ],
    dojoSignificance: 'Mastering lethal combat techniques requires an equal mastery of moral restraint.'
  }
];

export const TERMINOLOGY_ITEMS: TerminologyItem[] = [
  {
    id: 't-1',
    term: 'Karate-Do',
    kanji: '空手道',
    pronunciation: 'Kah-rah-teh Doh',
    meaning: 'The Way of the Empty Hand',
    category: 'Concepts',
    description: 'The martial path emphasizing mental discipline, self-defense without weapons, and character refinement.'
  },
  {
    id: 't-2',
    term: 'Osu',
    kanji: '押忍',
    pronunciation: 'Oh-soo',
    meaning: 'Perseverance / I Understand / Respect',
    category: 'Commands',
    description: 'Universal expression of intent, respect, and endurance in the dojo derived from "Oshi Shinobu" (to press through).'
  },
  {
    id: 't-3',
    term: 'Sensei',
    kanji: '先生',
    pronunciation: 'Sen-say',
    meaning: 'Teacher / One who has gone before',
    category: 'General',
    description: 'Title of respect reserved for black belt instructors guiding student growth.'
  },
  {
    id: 't-4',
    term: 'Dojo',
    kanji: '道場',
    pronunciation: 'Doh-joh',
    meaning: 'Place of the Way',
    category: 'General',
    description: 'The formal facility or training space dedicated to martial arts practice.'
  },
  {
    id: 't-5',
    term: 'Kihon',
    kanji: '基本',
    pronunciation: 'Kee-hon',
    meaning: 'Fundamentals / Basic Techniques',
    category: 'General',
    description: 'Repetitive drill practice of punches, blocks, strikes, and stances.'
  },
  {
    id: 't-6',
    term: 'Kata',
    kanji: '形',
    pronunciation: 'Kah-tah',
    meaning: 'Form / Prescribed Sequence',
    category: 'General',
    description: 'Pre-arranged martial movements simulating defensive and offensive combat encounters.'
  },
  {
    id: 't-7',
    term: 'Kumite',
    kanji: '組手',
    pronunciation: 'Koo-mee-teh',
    meaning: 'Sparring / Grappling Hands',
    category: 'General',
    description: 'Partner practice ranging from structured step-sparring to free competition fighting.'
  },
  {
    id: 't-8',
    term: 'Rei',
    kanji: '礼',
    pronunciation: 'Ray',
    meaning: 'Bow / Formal Courtesy',
    category: 'Commands',
    description: 'The bow exchanged between athletes, instructors, and when entering the dojo.'
  },
  {
    id: 't-9',
    term: 'Kiai',
    kanji: '気合',
    pronunciation: 'Kee-ai',
    meaning: 'Spirit Shout / Harmonized Energy',
    category: 'Concepts',
    description: 'Explosive vocal release from the diaphragm uniting breathing, body torque, and intent.'
  },
  {
    id: 't-10',
    term: 'Kime',
    kanji: '極め',
    pronunciation: 'Kee-meh',
    meaning: 'Focus / Momentary Total Tension',
    category: 'Concepts',
    description: 'Instantaneous muscular focus at point of impact followed by immediate relaxation.'
  },
  {
    id: 't-11',
    term: 'Zenkutsu-Dachi',
    kanji: '前屈立ち',
    pronunciation: 'Zen-koo-tsoo Dah-chee',
    meaning: 'Front Forward Stance',
    category: 'Stances',
    description: 'Long powerful stance with 60% weight on bent front leg and rear leg locked straight.'
  },
  {
    id: 't-12',
    term: 'Kokutsu-Dachi',
    kanji: '後屈立ち',
    pronunciation: 'Koh-koo-tsoo Dah-chee',
    meaning: 'Back Stance',
    category: 'Stances',
    description: 'Defensive stance with 70% weight on deep back leg and front foot resting lightly.'
  },
  {
    id: 't-13',
    term: 'Kiba-Dachi',
    kanji: '騎馬立ち',
    pronunciation: 'Kee-bah Dah-chee',
    meaning: 'Horse Riding Stance',
    category: 'Stances',
    description: 'Wide lateral stance with knees bent outward and weight evenly distributed 50/50.'
  },
  {
    id: 't-14',
    term: 'Nekoashi-Dachi',
    kanji: '猫足立ち',
    pronunciation: 'Neh-koh-ah-shee Dah-chee',
    meaning: 'Cat Stance',
    category: 'Stances',
    description: 'Compact high stance with 90% weight on rear leg, allowing rapid front kicks.'
  },
  {
    id: 't-15',
    term: 'Age-Uke',
    kanji: '上げ受け',
    pronunciation: 'Ah-geh Oo-keh',
    meaning: 'Rising Upper Block',
    category: 'Blocks',
    description: 'Forearm block driving upward at 45 degrees to deflect strikes aimed at head level (Jodan).'
  },
  {
    id: 't-16',
    term: 'Soto-Uke',
    kanji: '外受け',
    pronunciation: 'Soh-toh Oo-keh',
    meaning: 'Outside Chest Block',
    category: 'Blocks',
    description: 'Forearm block sweeping inward from outside shoulder across chest level (Chudan).'
  },
  {
    id: 't-17',
    term: 'Uchi-Uke',
    kanji: '内受け',
    pronunciation: 'Oo-chee Oo-keh',
    meaning: 'Inside-Out Chest Block',
    category: 'Blocks',
    description: 'Forearm block travelling outward from opposite hip to deflect mid-level attacks.'
  },
  {
    id: 't-18',
    term: 'Gedan-Barai',
    kanji: '下段払い',
    pronunciation: 'Geh-dahn Bah-rye',
    meaning: 'Downward Low Block / Sweep',
    category: 'Blocks',
    description: 'Powerful downward forearm sweep protecting groin and abdomen from kicks.'
  },
  {
    id: 't-19',
    term: 'Shuto-Uke',
    kanji: '手刀受け',
    pronunciation: 'Shoo-toh Oo-keh',
    meaning: 'Knife-Hand Block',
    category: 'Blocks',
    description: 'Open hand edge block performed in Kokutsu-dachi protecting solar plexus.'
  },
  {
    id: 't-20',
    term: 'Oi-Tsuki',
    kanji: '追い突き',
    pronunciation: 'Oy-Tsoo-kee',
    meaning: 'Lunge Punch',
    category: 'Strikes',
    description: 'Direct punch executed stepping forward with fist matching front leg.'
  },
  {
    id: 't-21',
    term: 'Gyaku-Tsuki',
    kanji: '逆突き',
    pronunciation: 'Gyah-koo Tsoo-kee',
    meaning: 'Reverse Punch',
    category: 'Strikes',
    description: 'Punch delivered using hip drive from rear hand opposite front lead leg.'
  },
  {
    id: 't-22',
    term: 'Kizami-Tsuki',
    kanji: '刻み突き',
    pronunciation: 'Kee-zah-mee Tsoo-kee',
    meaning: 'Lead Jab Punch',
    category: 'Strikes',
    description: 'High-speed snap punch from front lead hand used for point scoring in Kumite.'
  },
  {
    id: 't-23',
    term: 'Mae-Geri',
    kanji: '前蹴り',
    pronunciation: 'My-Geh-ree',
    meaning: 'Front Snap Kick',
    category: 'Kicks',
    description: 'Direct linear kick utilizing knee chamber and ball of foot (Koshos) impact point.'
  },
  {
    id: 't-24',
    term: 'Yoko-Geri Keage / Kekomi',
    kanji: '横蹴り',
    pronunciation: 'Yoh-koh Geh-ree',
    meaning: 'Side Snap / Thrust Kick',
    category: 'Kicks',
    description: 'Lateral kick striking with knife-edge of foot (Sokuto) aimed at ribcage or knee joints.'
  },
  {
    id: 't-25',
    term: 'Mawashi-Geri',
    kanji: '回し蹴り',
    pronunciation: 'Mah-wah-shee Geh-ree',
    meaning: 'Roundhouse Kick',
    category: 'Kicks',
    description: 'Circular whipping kick striking with instep or ball of foot to head or ribs.'
  },
  {
    id: 't-26',
    term: 'Ushiro-Geri',
    kanji: '後ろ蹴り',
    pronunciation: 'Oo-shee-roh Geh-ree',
    meaning: 'Back Thrust Kick',
    category: 'Kicks',
    description: 'Spinning rear linear kick striking with heel directly behind body.'
  },
  {
    id: 't-27',
    term: 'Seiza',
    kanji: '正座',
    pronunciation: 'Say-zah',
    meaning: 'Formal Kneeling Posture',
    category: 'Commands',
    description: 'Traditional seated kneeling position for meditation (Mokuso) and formal bowing.'
  },
  {
    id: 't-28',
    term: 'Mokuso',
    kanji: '黙想',
    pronunciation: 'Mok-soh',
    meaning: 'Meditation / Silent Reflection',
    category: 'Commands',
    description: 'Brief quiet mental focus before and after class to clear thoughts and transition focus.'
  },
  {
    id: 't-29',
    term: 'Hajime',
    kanji: '始め',
    pronunciation: 'Hah-jee-meh',
    meaning: 'Begin / Start',
    category: 'Commands',
    description: 'Referee or instructor command to commence sparring match or drill sequence.'
  },
  {
    id: 't-30',
    term: 'Yame',
    kanji: '止め',
    pronunciation: 'Yah-meh',
    meaning: 'Stop / Freeze',
    category: 'Commands',
    description: 'Immediate order to halt action and return to ready stance (Yoi).'
  }
];

export const KNOWLEDGE_FAQS: KnowledgeFAQ[] = [
  {
    id: 'faq-1',
    category: 'General Shotokan',
    question: 'What makes Shotokan distinct from other Karate styles?',
    answer: 'Shotokan is known for its long, deep stances that generate explosive linear kinetic power, high dynamic speed, and powerful long-range techniques. It emphasizes strong Kihon, 26 standardized Katas, and strict mental discipline through the 20 Precepts of Master Gichin Funakoshi.'
  },
  {
    id: 'faq-2',
    category: 'Etiquette',
    question: 'What is the true origin and meaning of the word "Osu"?',
    answer: 'Osu comes from the Japanese characters "Oshi" (to push) and "Shinobu" (to endure). It translates to "persevering under pressure." Saying "Osu" in the dojo demonstrates courage, respect, willingness to push physical limits, and acknowledgment of orders.'
  },
  {
    id: 'faq-3',
    category: 'Tradition',
    question: 'Why do karate practitioners bow before entering the Dojo mat?',
    answer: 'Bowing (Rei) is a symbolic reset button. Stepping onto the tatami means leaving mundane daily stresses, ego, and distractions behind. It acknowledges the sacred space dedicated to self-perfection and honors fellow martial artists.'
  },
  {
    id: 'faq-4',
    category: 'Forms & Combat',
    question: 'What is Kata and why do we study Bunkai?',
    answer: 'Kata is a formalized solo combat pattern preserving centuries of martial defense wisdom. Bunkai is the practical application analysis that reveals hidden joint locks, throws, sweeps, and vital strikes concealed within formal kata motions.'
  },
  {
    id: 'faq-5',
    category: 'Belt System',
    question: 'How is the belt rank progression structured in FSKAI Shotokan?',
    answer: 'Students begin at 10th Kyu (White Belt) and progress through Yellow, Orange, Green, Blue, Purple, and Brown Belts (3rd to 1st Kyu) before qualifying for Shodan (1st Degree Black Belt). Progression tests technical Kihon, Kata execution, Kumite combat control, and martial ethics.'
  },
  {
    id: 'faq-6',
    category: 'Philosophy',
    question: 'What are the 20 Precepts (Niju Kun) of Master Gichin Funakoshi?',
    answer: 'The Niju Kun are twenty rules formulated by Master Funakoshi to guide practitioners toward moral excellence. Highlights include: "Karate begins and ends with respect", "There is no first strike in karate", "Karate is like boiling water; if you do not keep heating it, it turns cold", and "Mind comes before technique."'
  },
  {
    id: 'faq-7',
    category: 'Symbolism',
    question: 'What is the meaning of the Shotokan Tiger (Tora no Maki) symbol?',
    answer: 'The iconic circular tiger symbol was painted by artist Hoan Kosugi for Master Funakoshi’s book "Karate-Do Kyohan". The tiger inside the circle represents intense ferocious power contained within a peaceful, controlled spirit.'
  }
];

export const RESOURCE_ITEMS: ResourceItem[] = [
  {
    id: 'res-1',
    title: 'Karate-Do Kyohan: The Master Text',
    author: 'Master Gichin Funakoshi',
    type: 'Book',
    description: 'The fundamental bible of Shotokan Karate detailing stances, foundational katas, history, and philosophical principles written by the founder himself.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
    badgeText: 'Essential Literature',
    linkText: 'Explore Literature',
    readTimeOrPages: '256 Pages · Hardcover',
    featured: true
  },
  {
    id: 'res-2',
    title: 'The Biomechanics of Kime & Explosive Power',
    author: 'FSKAI Technical Research Board',
    type: 'Article',
    description: 'An in-depth scientific analysis on how hip rotation (Koshino Kaiten), ground reaction forces, and breathing mechanics maximize strike energy in joules.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    badgeText: 'Sports Science',
    linkText: 'Read Analysis',
    readTimeOrPages: '12 Min Read · PDF Research',
    featured: false
  },
  {
    id: 'res-3',
    title: 'FSKAI Black Belt Kyu Syllabus & Bunkai Handbook',
    author: 'Sensei Sunil Gavaskar',
    type: 'Guide',
    description: 'The official training curriculum and grading requirements from White Belt (10th Kyu) to Black Belt (Dan ranks) used across all official FSKAI dojos.',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    badgeText: 'Official FSKAI Guide',
    linkText: 'Download Manual',
    readTimeOrPages: '84 Pages · Official Syllabus',
    featured: true
  },
  {
    id: 'res-4',
    title: 'Shotokan Masterclass: Heian to Black Belt Katas',
    author: 'FSKAI Senior Coaching Division',
    type: 'Video',
    description: 'Multi-angle high definition video breakdown showcasing championship kata pacing, embusen precision, and realistic combat partner bunkai.',
    image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
    badgeText: 'Video Masterclass',
    linkText: 'Watch Series',
    readTimeOrPages: '2h 45m · 4K Video Course',
    featured: false
  }
];

export const PHILOSOPHY_QUOTES: PhilosophyQuote[] = [
  {
    id: 'q-1',
    quote: 'Karate-Do is not only for the body, but for the mind and spirit. The ultimate aim of Karate lies not in victory or defeat, but in the perfection of the character of its participants.',
    author: 'Master Gichin Funakoshi',
    role: 'Founder of Shotokan Karate-Do',
    context: 'From Karate-Do: My Way of Life'
  },
  {
    id: 'q-2',
    quote: 'True strength is not measured by how many opponents you defeat, but by how composed, disciplined, and honorable you remain when tested under extreme pressure.',
    author: 'Sensei Sunil Gavaskar',
    role: 'Founder & International President, FSKAI',
    context: 'FSKAI International Black Belt Address'
  },
  {
    id: 'q-3',
    quote: 'When you bow, do not bow with your eyes searching for weakness in your partner. Bow with a clean heart that honors their commitment to sharpen your spirit.',
    author: 'Master Masatoshi Nakayama',
    role: 'Co-Founder of Japan Karate Association',
    context: 'Dynamic Karate Principles'
  },
  {
    id: 'q-4',
    quote: 'Karate is like boiling water. If you do not heat it constantly, it will cool down and turn cold. Continuous relentless training is the only way.',
    author: 'Niju Kun Precept #11',
    role: 'The 20 Precepts of Shotokan',
    context: 'Master Funakoshi Philosophy'
  }
];
