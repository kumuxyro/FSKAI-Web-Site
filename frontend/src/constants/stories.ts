export interface JourneyStage {
  year: string;
  stageTitle: string;
  subtitle: string;
  description: string;
  highlightBadge: string;
}

export interface FeaturedStudentJourneyData {
  name: string;
  title: string;
  currentRank: string;
  dojo: string;
  yearsTraining: string;
  image: string;
  quote: string;
  stages: JourneyStage[];
}

export interface SuccessStoryItem {
  id: string;
  name: string;
  ageGroup: string;
  trainingDuration: string;
  currentBelt: string;
  achievement: string;
  storyTitle: string;
  shortStory: string;
  fullStory: string;
  image: string;
  badgeTag: string;
  quote: string;
  stats: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string; // 'Student' | 'Parent' | 'Alumni'
  category: 'Student' | 'Parent' | 'Alumni' | 'Video';
  avatar: string;
  rating: number;
  title: string;
  quote: string;
  dojoLocation: string;
  videoDuration?: string;
  videoPoster?: string;
  videoUrl?: string;
}

export interface AlumniItem {
  id: string;
  name: string;
  graduationYear: number;
  currentProfession: string;
  companyLocation: string;
  karateAchievement: string;
  blackBeltRank: string;
  image: string;
  quote: string;
  category: 'Military/Govt' | 'Tech & Business' | 'Medicine & Science' | 'Sports & Media';
}

export interface InstructorItem {
  id: string;
  name: string;
  role: string;
  danRank: string;
  experienceYears: number;
  teachingPhilosophy: string;
  achievements: string[];
  specialty: string;
  image: string;
}

export interface MilestoneStep {
  stepNumber: number;
  title: string;
  beltBadge: string;
  beltColorHex: string;
  duration: string;
  summary: string;
  keyLearnings: string[];
}

export interface ImpactStat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  iconName: string;
  description: string;
}

export interface StoriesFAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const FEATURED_STUDENT_JOURNEY: FeaturedStudentJourneyData = {
  name: 'Ananya Deshmukh',
  title: '3x National Kumite Champion & WKF Certified Referee Candidate',
  currentRank: '2nd Dan Black Belt',
  dojo: 'FSKAI Main High Performance Center, Mumbai',
  yearsTraining: '8 Years at FSKAI',
  image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200',
  quote: 'FSKAI did not just teach me how to punch and kick; it taught me how to stand fearless in the face of failure and lead with humility.',
  stages: [
    {
      year: '2018',
      stageTitle: 'Before Joining',
      subtitle: 'The Initial Spark',
      description: 'Shy 12-year-old student struggling with low self-esteem, poor physical stamina, and difficulty concentrating in academics.',
      highlightBadge: 'White Belt • Novice',
    },
    {
      year: '2019',
      stageTitle: 'First Training',
      subtitle: 'Dojo Discipline',
      description: 'Entered FSKAI Main Dojo. Inspired by Sensei Sunil Gavaskar’s high-energy Kihon drills, strict etiquette, and focus on warrior mindset.',
      highlightBadge: 'Yellow Belt • 8th Kyu',
    },
    {
      year: '2020',
      stageTitle: 'First Competition',
      subtitle: 'Testing Under Pressure',
      description: 'Participated in State Cadet Championship. Overcame stage anxiety to win Bronze in individual Kata after 8 months of relentless practice.',
      highlightBadge: 'Green Belt • 6th Kyu',
    },
    {
      year: '2022',
      stageTitle: 'Belt Progression',
      subtitle: 'Forging High Performance',
      description: 'Promoted to Brown Belt. Spent 15+ hours weekly mastering explosive Gyaku-Zuki counter-attacks and complex Kanku-Dai kata dynamics.',
      highlightBadge: 'Brown Belt 1st Kyu',
    },
    {
      year: '2024',
      stageTitle: 'Black Belt & Leadership',
      subtitle: 'Conferment & Captaincy',
      description: 'Passed grueling 3-day 1st Dan Black Belt examination. Appointed FSKAI Cadet Squad Captain leading 40 young athletes at Nationals.',
      highlightBadge: '1st Dan Black Belt',
    },
    {
      year: '2026',
      stageTitle: 'Today',
      subtitle: 'International Representative',
      description: 'Secured Gold at 31st All-India FSKAI Nationals. Now serving as Assistant Sensei mentoring 80+ young girls and preparing for Asian WKF Trials.',
      highlightBadge: '2nd Dan Black Belt • Master Class',
    },
  ],
};

export const SUCCESS_STORIES: SuccessStoryItem[] = [
  {
    id: 'rohan-verma',
    name: 'Rohan Verma',
    ageGroup: 'Youth Cadet (Age 16)',
    trainingDuration: '5 Years at FSKAI',
    currentBelt: '1st Dan Black Belt',
    achievement: 'Gold Medalist - 30th FSKAI National Championship 2025',
    storyTitle: 'From Hyperactive Kid to National Kata Champion',
    shortStory: 'Rohan joined FSKAI to channel excessive restlessness. Through rigorous Kihon repetition and mental focus drills under Sensei Sunil Gavaskar, he transformed into an exceptionally disciplined national medalist.',
    fullStory: 'When Rohan first walked into FSKAI as an 11-year-old, he struggled to remain still during meditation or bow with composure. Sensei Sunil Gavaskar recognized his boundless energy and channeled it into high-velocity Kata footwork. Over five years, Rohan refined his posture, built fierce core strength, and eventually captured Gold in the Under-17 Male Kata division at the 30th All-India Nationals in 2025.',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    badgeTag: 'NATIONAL GOLD MEDALIST',
    quote: 'Karate taught me that true power is not loud—it is calm, precise, and completely controlled.',
    stats: '12 State & National Medals',
  },
  {
    id: 'dr-vikramaditya',
    name: 'Dr. Vikramaditya Roy',
    ageGroup: 'Masters Division (Age 38)',
    trainingDuration: '12 Years at FSKAI',
    currentBelt: '3rd Dan Black Belt',
    achievement: 'Neurosurgeon & FSKAI Senior Masters Delegate',
    storyTitle: 'Balancing Medical Residency & 3rd Dan Black Belt Mastery',
    shortStory: 'A leading neurosurgeon who credits FSKAI karate conditioning and spatial awareness drills for his exceptional hand stability and razor-sharp stamina during 10-hour surgical procedures.',
    fullStory: 'Dr. Vikramaditya Roy began training at FSKAI while completing medical school. Despite demanding 80-hour hospital shifts, he never missed 6:00 AM dojo sessions. He discovered that the deep breath control (Kokyu) and laser focus developed in Shotokan Karate directly enhanced his surgical precision in operating theaters. Today, he holds a 3rd Dan Black Belt and advises FSKAI on sports biomechanics.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    badgeTag: 'MASTERS & NEUROSURGEON',
    quote: 'The mental clarity I maintain in surgery was forged on the FSKAI tatami under intense Kumite pressure.',
    stats: '12 Years Continuous Dojo Practice',
  },
  {
    id: 'kulkarni-sisters',
    name: 'Priya & Neha Kulkarni',
    ageGroup: 'Junior & Senior Squad',
    trainingDuration: '6 Years at FSKAI',
    currentBelt: '1st Dan & Brown Belt',
    achievement: 'All-India Synchronized Team Kata Gold Medalists',
    storyTitle: 'The Sister Duo Dominating Synchronized Team Kata',
    shortStory: 'Sisters Priya and Neha unlocked flawless telepathic timing in Team Kata competition, representing FSKAI across 14 state and national meets with matching silver and gold tallies.',
    fullStory: 'Training together under Sensei Rajesh Shinde, Priya and Neha spent countless hours synchronizing every eye shift, stance transition, and kiai punch in the master Unsu kata. Their sisterly bond converted into unprecedented execution speed, capturing first place in the All-India Synchronized Team Kata Division two years in a row.',
    image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
    badgeTag: 'TEAM KATA CHAMPIONS',
    quote: 'When we move on the tatami, we move as one single breathing organism.',
    stats: '8 Synchronized Gold Trophies',
  },
  {
    id: 'siddharth-malhotra',
    name: 'Siddharth Malhotra',
    ageGroup: 'Elite Competition Squad (Age 22)',
    trainingDuration: '8 Years at FSKAI',
    currentBelt: '2nd Dan Black Belt',
    achievement: 'Asian Shotokan Championship Bronze Medalist',
    storyTitle: 'Overcoming Ligament Injury to Claim Asian Championship Title',
    shortStory: 'After suffering a severe ACL strain during competition, Siddharth underwent 10 months of FSKAI sports rehabilitation and returned to win Bronze on the international Asian stage.',
    fullStory: 'A devastating knee injury threatened to end Siddharth’s competitive karate career in 2023. Supported by FSKAI physical trainers and Sensei Sunil Gavaskar’s unwavering encouragement, Siddharth focused on upper-body speed and mental visualization during recovery. He made a spectacular comeback at the 2024 Asian Shotokan Open in Goa, earning an international podium finish.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    badgeTag: 'INTERNATIONAL MEDALIST',
    quote: 'An injury can break a bone, but it can never touch the Spirit of Shotokan.',
    stats: 'Asian Podium & 2nd Dan Rank',
  },
  {
    id: 'tanvi-mehta',
    name: 'Tanvi Mehta',
    ageGroup: 'Collegiate Cadet (Age 19)',
    trainingDuration: '4 Years at FSKAI',
    currentBelt: '1st Dan Black Belt',
    achievement: 'IIT Engineering Admission via Sports Excellence Distinction',
    storyTitle: 'Building Unshakable Self-Worth & College Sports Distinction',
    shortStory: 'Tanvi used FSKAI karate discipline to conquer academic stress, earning a 1st Dan Black Belt while securing admission to a top engineering institution via prestigious sports quotas.',
    fullStory: 'Faced with intense high school entrance exam pressure, Tanvi found her sanctuary in FSKAI evening classes. The physical exertion allowed her to reset mentally, while FSKAI athletic certificates qualified her for prestigious university sports admissions. She credits FSKAI for building time management habits that serve her engineering career.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    badgeTag: 'SCHOLAR & ATHLETE',
    quote: 'Karate taught me how to break complex engineering problems down with the same logic as a Kata.',
    stats: '1st Dan & IIT Engineering',
  },
  {
    id: 'arjun-nair',
    name: 'Arjun Nair',
    ageGroup: 'Young Faculty (Age 24)',
    trainingDuration: '9 Years at FSKAI',
    currentBelt: '2nd Dan Black Belt',
    achievement: 'Youngest Qualified WKF State Corner Judge',
    storyTitle: 'Cadet Captain to Certified WKF Referee & Instructor',
    shortStory: 'Arjun started as a 15-year-old white belt and rose through FSKAI ranks to become an international referee board participant and senior dojo instructor.',
    fullStory: 'Driven by a passion for technical accuracy, Arjun mastered both the physical sparring and rulebook mechanics of World Karate Federation (WKF) tournaments. Under Sensei Sunil Gavaskar’s mentorship, Arjun passed the WKF State Referee Certification on his first attempt and now judges national championship finals.',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    badgeTag: 'WKF CERTIFIED JUDGE',
    quote: 'Passing the torch to the next generation of karatekas is the greatest honor of my life.',
    stats: '2nd Dan & WKF Official',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Sunita Deshmukh',
    role: 'Parent of Ananya (2nd Dan)',
    category: 'Parent',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    title: 'Transformed My Daughter Into a Confident Leader',
    quote: 'Enrolling Ananya in FSKAI eight years ago was the single best decision we made as parents. Sensei Sunil Gavaskar and his instructors treat every student with fatherly care while maintaining uncompromising standards. My daughter is now fearless, respectful, and academically outstanding.',
    dojoLocation: 'FSKAI Main High Performance Center, Mumbai',
  },
  {
    id: 't-2',
    name: 'Capt. Aditya Kulkarni',
    role: 'FSKAI Black Belt Alumni & Indian Army Captain',
    category: 'Alumni',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    title: 'The Physical & Mental Foundation of My Military Career',
    quote: 'The mental toughness required during National Defence Academy officer training was familiar to me because FSKAI had already forged it. The stances, hand-to-hand combat mechanics, and officer-like composure I learned from Sensei Gavaskar stay with me every day in uniform.',
    dojoLocation: 'Alumni Batch of 2014',
  },
  {
    id: 't-3',
    name: 'Rohan Verma',
    role: 'Student & National Gold Medalist',
    category: 'Student',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    title: 'FSKAI Gave Me Purpose and Championship Titles',
    quote: 'Training at FSKAI feels like being part of an elite athletic family. The feedback from Senseis is precise and immediate. Winning Gold at the 30th Nationals was the proudest moment of my life, but the real reward is the brotherhood inside the dojo.',
    dojoLocation: 'FSKAI Youth Squad, Bandra',
  },
  {
    id: 't-4',
    name: 'Rajesh & Sangeeta Verma',
    role: 'Parents of Rohan (1st Dan)',
    category: 'Parent',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    title: 'Flawless Safety, Ethics, and World-Class Coaching',
    quote: 'As parents, safety and moral grounding were our top concerns. FSKAI provides a zero-injury environment with WKF protective equipment, while instilling timeless values of respect for elders and humility in victory.',
    dojoLocation: 'FSKAI Bandra Dojo',
  },
  {
    id: 't-5',
    name: 'Meera Joshi',
    role: 'Google Staff Engineer & 2nd Dan Alumni',
    category: 'Alumni',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    title: 'Focus Under Pressure: From Dojo Tatami to Tech Leadership',
    quote: 'People ask how I manage high-stakes engineering incidents at Google without panic. The answer is simple: I survived Sensei Gavaskar’s black belt kumite drills! The resilience FSKAI builds is a lifelong competitive advantage.',
    dojoLocation: 'Alumni Batch of 2016',
  },
  {
    id: 't-6',
    name: 'Dr. Vikramaditya Roy',
    role: 'Neurosurgeon & 3rd Dan Black Belt',
    category: 'Video',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    title: 'Watch: How Shotokan Biomechanics Enhance Surgical Precision',
    quote: 'Click to watch Dr. Roy share how FSKAI breathwork, kinetic alignment, and mental focus translate directly into neurosurgical operating rooms.',
    dojoLocation: 'FSKAI Masters Division',
    videoDuration: '3:45 MIN',
    videoPoster: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 't-7',
    name: 'Ananya Deshmukh',
    role: '2nd Dan Black Belt & Squad Captain',
    category: 'Video',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    title: 'Watch: My 8-Year Journey From White Belt to National Gold',
    quote: 'An inspirational documentary-style interview highlighting Ananya’s growth, training regimen, and advice for young female martial artists.',
    dojoLocation: 'FSKAI Main Dojo',
    videoDuration: '4:20 MIN',
    videoPoster: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
  },
];

export const ALUMNI_WALL: AlumniItem[] = [
  {
    id: 'alum-1',
    name: 'Capt. Aditya Kulkarni',
    graduationYear: 2014,
    currentProfession: 'Captain, Indian Army Special Forces',
    companyLocation: 'New Delhi / Field Operations',
    karateAchievement: '3rd Dan Black Belt & National Kumite Champion',
    blackBeltRank: '3rd Dan Black Belt',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    quote: 'The warrior code of Shotokan is identical to the ethos of military leadership.',
    category: 'Military/Govt',
  },
  {
    id: 'alum-2',
    name: 'Meera Joshi',
    graduationYear: 2016,
    currentProfession: 'Staff Software Engineer at Google',
    companyLocation: 'California, USA',
    karateAchievement: '2nd Dan Black Belt & State Kata Medalist',
    blackBeltRank: '2nd Dan Black Belt',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
    quote: 'FSKAI gave me the stamina to solve tough engineering problems with calm focus.',
    category: 'Tech & Business',
  },
  {
    id: 'alum-3',
    name: 'Dr. Sameer Merchant',
    graduationYear: 2012,
    currentProfession: 'Consultant Orthopedic Surgeon',
    companyLocation: 'Lilavati Hospital, Mumbai',
    karateAchievement: '4th Dan Senior Black Belt & FSKAI Medical Board Advisor',
    blackBeltRank: '4th Dan Senior Black Belt',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800',
    quote: 'Understanding martial joint mechanics made me a significantly better orthopedic surgeon.',
    category: 'Medicine & Science',
  },
  {
    id: 'alum-4',
    name: 'Neha Saxena',
    graduationYear: 2018,
    currentProfession: 'Senior Sports Anchor & Journalist',
    companyLocation: 'Star Sports Network, Mumbai',
    karateAchievement: '1st Dan Black Belt & WKF Media Representative',
    blackBeltRank: '1st Dan Black Belt',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
    quote: 'Reporting on global athletics is second nature when you have competed on the tatami yourself.',
    category: 'Sports & Media',
  },
  {
    id: 'alum-5',
    name: 'Kabir Singhania',
    graduationYear: 2015,
    currentProfession: 'Founder & CEO, FitAthletica India',
    companyLocation: 'Bengaluru, India',
    karateAchievement: '2nd Dan Black Belt & All-India Inter-Dojo Winner',
    blackBeltRank: '2nd Dan Black Belt',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800',
    quote: 'Entrepreneurship is 10% strategy and 90% Shotokan resilience when things go wrong.',
    category: 'Tech & Business',
  },
  {
    id: 'alum-6',
    name: 'Rashmi Nair',
    graduationYear: 2020,
    currentProfession: 'Aerospace Propulsion Engineer',
    companyLocation: 'ISRO Satellite Center, ISRO',
    karateAchievement: '1st Dan Black Belt & University Sports Captain',
    blackBeltRank: '1st Dan Black Belt',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800',
    quote: 'Rocket science and Shotokan Kata both demand absolute mathematical perfection.',
    category: 'Medicine & Science',
  },
];

export const INSTRUCTOR_SPOTLIGHT: InstructorItem[] = [
  {
    id: 'inst-1',
    name: 'Sensei Sunil Gavaskar',
    role: 'Founder & Chief Instructor | SKIF International Delegate',
    danRank: '8th Dan Black Belt (Kyoshi)',
    experienceYears: 30,
    teachingPhilosophy: 'Karate begins and ends with respect. Champions are forged in the unseen hours of quiet repetition and unwavering discipline.',
    achievements: [
      '30+ Years International Coaching Experience',
      'Trained 1,200+ Accredited Black Belts Worldwide',
      'President & Founder of FSKAI International',
      'Official Delegate to SKIF Japan Grandmaster Seminars',
    ],
    specialty: 'Master Kata Bunkai & International Kumite Tactics',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'inst-2',
    name: 'Sensei Rajesh Shinde',
    role: 'Senior Master & Head of Competitive Kumite Squad',
    danRank: '6th Dan Black Belt',
    experienceYears: 22,
    teachingPhilosophy: 'Speed is nothing without distance control, explosive kinetic alignment, and cold mental composure.',
    achievements: [
      'Coached 48 National Kumite Champions',
      'WKF Certified Grade-A Kumite Coach',
      'Former All-India Open Heavyweight Gold Medalist',
    ],
    specialty: 'WKF Electronic Point Sparring & Footwork Blitz',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'inst-3',
    name: 'Sensei Deepa Patil',
    role: 'Director of Female Athletics & Youth Development',
    danRank: '5th Dan Black Belt',
    experienceYears: 16,
    teachingPhilosophy: 'Empowering young women to discover their unshakable inner strength through physical mastery and self-defense leverage.',
    achievements: [
      'Lead Instructor for FSKAI Women Self-Defense Program',
      'Trained over 8,000 Female Athletes & Cadets',
      '3x National Synchronized Team Kata Gold Winner',
    ],
    specialty: 'Advanced Kata Mechanics & Self-Defense Escapes',
    image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'inst-4',
    name: 'Sensei Amit Shah',
    role: 'High-Performance Sports Science & Conditioning Coach',
    danRank: '4th Dan Black Belt',
    experienceYears: 12,
    teachingPhilosophy: 'Merging modern sports physiology with traditional Shotokan spirit to build bulletproof athletic stamina.',
    achievements: [
      'M.Sc. Sports Physiology & Athletic Training',
      'National Team Conditioning Specialist',
      'Designed FSKAI Monsoon High-Altitude Camp Curriculum',
    ],
    specialty: 'Core Explosiveness & Biomechanical Recovery',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
  },
];

export const STUDENT_MILESTONES: MilestoneStep[] = [
  {
    stepNumber: 1,
    title: 'First Class & White Belt',
    beltBadge: 'White Belt (10th-9th Kyu)',
    beltColorHex: '#FFFFFF',
    duration: 'Months 0 - 3',
    summary: 'Building basic stances (Zenkutsu-Dachi), dojo etiquette, Japanese terminology, and bowing in with respect.',
    keyLearnings: [
      'Dojo etiquette & Rei (bowing ritual)',
      'Basic stances: Zenkutsu-Dachi & Kiba-Dachi',
      'Fundamentals of Seiken Chudan-Zuki (straight punch)',
    ],
  },
  {
    stepNumber: 2,
    title: 'Yellow & Orange Belt Graduation',
    beltBadge: 'Yellow/Orange Belt (8th-7th Kyu)',
    beltColorHex: '#EAB308',
    duration: 'Months 4 - 12',
    summary: 'Mastering Heian Shodan & Nidan katas, basic block-strike combinations, and introductory controlled sparring (Gohon Kumite).',
    keyLearnings: [
      'Mastery of Heian Shodan & Heian Nidan',
      'Basic defense against linear attacks',
      'Gohon Kumite (5-step pre-arranged sparring)',
    ],
  },
  {
    stepNumber: 3,
    title: 'First Competition & Green Belt',
    beltBadge: 'Green/Blue Belt (6th-4th Kyu)',
    beltColorHex: '#22C55E',
    duration: 'Years 1 - 2',
    summary: 'Stepping onto the competitive tatami under WKF referee judging. Developing speed, distance awareness, and emotional composure.',
    keyLearnings: [
      'Intermediate Katas: Heian Sandan, Yondan, Godan',
      'Jiyu Ippon Kumite (Semi-free sparring)',
      'First district & state tournament entry',
    ],
  },
  {
    stepNumber: 4,
    title: 'Brown Belt & Squad Leadership',
    beltBadge: 'Brown Belt (3rd-1st Kyu)',
    beltColorHex: '#92400E',
    duration: 'Years 2 - 4',
    summary: 'Deep dive into Tekki Shodan, Bassai-Dai & Jion master katas. In-depth Bunkai combat applications and junior dojo assistance.',
    keyLearnings: [
      'Advanced Master Katas & Bunkai joint locks',
      'WKF Point Sparring tactics & counter-punches',
      'Assisting faculty with Cadet Foundation classes',
    ],
  },
  {
    stepNumber: 5,
    title: 'Black Belt Dan Examination',
    beltBadge: '1st Dan Black Belt (Shodan)',
    beltColorHex: '#000000',
    duration: 'Year 4+',
    summary: 'Rigorous 3-day examination evaluating physical execution, written martial philosophy thesis, and 20-man kumite test.',
    keyLearnings: [
      'Conferment of official FSKAI / SKIF Black Belt Diploma',
      'Execution of master Kanku-Dai kata',
      'Full-contact 20-man Kumite endurance test',
    ],
  },
  {
    stepNumber: 6,
    title: 'Mentor, Referee & International Competitor',
    beltBadge: '2nd Dan & Beyond (Mastery)',
    beltColorHex: '#E50914',
    duration: 'Ongoing Legacy',
    summary: 'Passing the torch. Leading cadet classes, refereeing at national tournaments, and competing on international Asian stages.',
    keyLearnings: [
      'WKF State & National Referee Accreditation',
      'Assistant Dojo Sensei appointment',
      'International tournament representation',
    ],
  },
];

export const COMMUNITY_IMPACT_STATS: ImpactStat[] = [
  {
    id: 'stat-students',
    label: 'Students Trained',
    value: 15000,
    suffix: '+',
    iconName: 'Users',
    description: 'Empowered across 30 years of dedicated Shotokan karate instruction.',
  },
  {
    id: 'stat-blackbelts',
    label: 'Black Belts Awarded',
    value: 1200,
    suffix: '+',
    iconName: 'Award',
    description: 'Accredited under official WKF and SKIF international standards.',
  },
  {
    id: 'stat-national',
    label: 'National Competitors',
    value: 3500,
    suffix: '+',
    iconName: 'Trophy',
    description: 'Represented 48 state contingents at All-India Championships.',
  },
  {
    id: 'stat-international',
    label: 'International Athletes',
    value: 450,
    suffix: '+',
    iconName: 'Globe',
    description: 'Competed at World & Asian Shotokan Cups in Japan, UAE, & Asia.',
  },
  {
    id: 'stat-years',
    label: 'Years of Excellence',
    value: 30,
    suffix: '+ Years',
    iconName: 'Calendar',
    description: 'Unbroken legacy led by Founder Sensei Sunil Gavaskar.',
  },
  {
    id: 'stat-events',
    label: 'Community Workshops',
    value: 500,
    suffix: '+',
    iconName: 'Sparkles',
    description: 'Free public anti-bullying and women self-defense seminars.',
  },
];

export const STORIES_FAQS: StoriesFAQItem[] = [
  {
    id: 'faq-st-1',
    question: 'Can any FSKAI student participate in state and national tournaments?',
    category: 'Competitions',
    answer: 'Yes! All active FSKAI students who demonstrate consistent dojo attendance and pass basic technical safety checks are eligible to enter Novice or Championship divisions at district, state, and national tournaments.',
  },
  {
    id: 'faq-st-2',
    question: 'How are outstanding student achievements recognized at FSKAI?',
    category: 'Recognition',
    answer: 'FSKAI hosts an Annual Hall of Honors Ceremony where top medalists, academic distinctions, black belt conferments, and "Athlete of the Year" trophies are presented by Sensei Sunil Gavaskar in front of alumni and parents.',
  },
  {
    id: 'faq-st-3',
    question: 'Can alumni stay connected with the academy after graduating or relocating?',
    category: 'Alumni Network',
    answer: 'Absolutely. The FSKAI Alumni Network keeps past black belts connected through annual reunions, master guest clinics, global training passes, and mentorship opportunities for young cadets.',
  },
  {
    id: 'faq-st-4',
    question: 'How are student testimonials and success stories submitted to the board?',
    category: 'Submissions',
    answer: 'Students, parents, and alumni can submit their journey stories and video testimonials through the student portal or by emailing contact@fskai-karate.com. Selected stories are featured in FSKAI publications and digital showcases.',
  },
  {
    id: 'faq-st-5',
    question: 'Does FSKAI issue sports certificates for school/college admissions?',
    category: 'Certificates & Quotas',
    answer: 'Yes. FSKAI issues official, government-recognized tournament participation and medal certificates that qualify athletes for school sports quota marks and university sports admissions.',
  },
];
