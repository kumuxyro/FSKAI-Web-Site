export interface UpcomingEvent {
  id: string;
  title: string;
  category: 'Competitions' | 'Seminars' | 'Training Camps' | 'Black Belt Gradings' | 'Community Events' | 'Instructor Programs';
  level: 'National' | 'International' | 'State' | 'Inter-Dojo';
  date: string;
  year: number;
  month: string;
  location: string;
  city: string;
  registrationStatus: 'OPEN' | 'EARLY BIRD' | 'FILLING FAST' | 'CLOSED';
  spotsLeft: number;
  countdownTarget: string; // ISO format date string for live timer
  image: string;
  description: string;
  isFeatured?: boolean;
  chiefInstructor: string;
  fee: string;
  prizes?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: 'Tournament' | 'Seminar' | 'Grading' | 'Workshop' | 'National' | 'International';
  date: string; // YYYY-MM-DD format for filtering
  day: number;
  month: string; // e.g. "Aug", "Sep"
  year: number;
  location: string;
  time: string;
  badge: string;
}

export interface PastEvent {
  id: string;
  title: string;
  year: number;
  date: string;
  location: string;
  summary: string;
  participants: number;
  medalsTotal: string;
  image: string;
  highlights: string[];
}

export interface EventCategoryItem {
  id: string;
  name: string;
  tagline: string;
  count: number;
  description: string;
  image: string;
  badgeText: string;
}

export interface EventHighlightItem {
  id: string;
  title: string;
  event: string;
  year: string;
  category: string;
  image: string;
  badge: string;
  stats: string;
  description: string;
}

export interface EventFAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: 'fskai-nat-championship-2026',
    title: '31st FSKAI All-India National Shotokan Championship 2026',
    category: 'Competitions',
    level: 'National',
    date: 'Nov 14 - 16, 2026',
    year: 2026,
    month: 'November',
    location: 'High Performance Sports Complex, Bandra Kurla Complex',
    city: 'Mumbai',
    registrationStatus: 'EARLY BIRD',
    spotsLeft: 42,
    countdownTarget: '2026-11-14T09:00:00',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1200',
    description: 'The premier national Shotokan karate spectacle bringing together 2,500+ elite athletes across 48 state contingents competing in WKF standard Kata and electronic Kumite.',
    isFeatured: true,
    chiefInstructor: 'Sensei Sunil Gavaskar – 5th Dan Black Belt',
    fee: '₹1,500 per entry',
    prizes: '₹5,000,000 Total Prize Pool & National Selection Team Badges',
  },
  {
    id: 'asian-shotokan-masterclass-2026',
    title: 'Asian Shotokan Masters Technical Seminar & Bunkai Clinic',
    category: 'Seminars',
    level: 'International',
    date: 'Oct 02 - 04, 2026',
    year: 2026,
    month: 'October',
    location: 'FSKAI International Dojo Headquarters',
    city: 'Mumbai',
    registrationStatus: 'OPEN',
    spotsLeft: 18,
    countdownTarget: '2026-10-02T08:30:00',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200',
    description: 'Exclusive 3-day intensive masterclass focusing on advanced Kanku-Dai & Unsu kata application, biomechanical explosive striking physics, and Kumite distance tactics.',
    isFeatured: true,
    chiefInstructor: 'Sensei Sunil Gavaskar & Visiting SKIF Grandmasters',
    fee: '₹3,000 (Includes Diploma & Official Gi Patch)',
  },
  {
    id: 'black-belt-dan-grading-winter-2026',
    title: 'International Black Belt Dan Grading & Technical Accreditation',
    category: 'Black Belt Gradings',
    level: 'International',
    date: 'Dec 18 - 20, 2026',
    year: 2026,
    month: 'December',
    location: 'High Performance Center, Sector 4',
    city: 'Mumbai',
    registrationStatus: 'FILLING FAST',
    spotsLeft: 12,
    countdownTarget: '2026-12-18T07:00:00',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200',
    description: 'Rigorous 1st Dan to 6th Dan Black Belt evaluation under official WKF and SKIF international standards. Includes written dojo ethics thesis and 20-man kumite test.',
    chiefInstructor: 'International Dan Examination Board presided by Sensei Sunil Gavaskar',
    fee: 'Varies by Dan Rank',
  },
  {
    id: 'monsoon-high-performance-camp-2026',
    title: 'Monsoon High-Performance Athletic Summer & Conditioning Camp',
    category: 'Training Camps',
    level: 'State',
    date: 'Aug 22 - 25, 2026',
    year: 2026,
    month: 'August',
    location: 'Lonavala Martial Athletics Training Resort',
    city: 'Pune / Lonavala',
    registrationStatus: 'OPEN',
    spotsLeft: 25,
    countdownTarget: '2026-08-22T06:00:00',
    image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=1200',
    description: 'High-altitude cardiovascular conditioning, forest outdoor stances, ocean sand Kumite drills, and mental focus under extreme weather conditions.',
    chiefInstructor: 'FSKAI Senior Faculty & Sports Scientists',
    fee: '₹4,500 (Full Residential Boarding & Food Included)',
  },
  {
    id: 'wkf-referee-judge-clinic-2026',
    title: 'WKF Competition Referee & Corner Judge Certification Course',
    category: 'Instructor Programs',
    level: 'National',
    date: 'Sep 12 - 13, 2026',
    year: 2026,
    month: 'September',
    location: 'State Sports Academy Center',
    city: 'Mumbai',
    registrationStatus: 'OPEN',
    spotsLeft: 30,
    countdownTarget: '2026-09-12T09:00:00',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200',
    description: 'Comprehensive certification program covering updated WKF 2026 tournament scoring rules, electronic point flagging, and penalty protocols.',
    chiefInstructor: 'WKF Certified A-Grade Referees',
    fee: '₹2,500 (Includes Official Rulebook & Badge)',
  },
  {
    id: 'inter-school-cadet-trophy-2026',
    title: 'Inter-School & Cadet Grassroots Karate League 2026',
    category: 'Community Events',
    level: 'Inter-Dojo',
    date: 'Sep 27, 2026',
    year: 2026,
    month: 'September',
    location: 'Andheri Indoor Sports Stadium',
    city: 'Mumbai',
    registrationStatus: 'EARLY BIRD',
    spotsLeft: 60,
    countdownTarget: '2026-09-27T08:00:00',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1200',
    description: 'Grassroots tournament for young cadets aged 5 to 14 years to experience formal stage competition, sportsmanship, and medal encouragement.',
    chiefInstructor: 'FSKAI Youth Development Board',
    fee: '₹800 per student',
  }
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'cal-1',
    title: 'Monsoon High-Performance Camp',
    type: 'Workshop',
    date: '2026-08-22',
    day: 22,
    month: 'Aug',
    year: 2026,
    location: 'Lonavala Athletic Center',
    time: '06:00 AM - 05:00 PM',
    badge: 'State Camp',
  },
  {
    id: 'cal-2',
    title: 'WKF Referee & Judge Clinic',
    type: 'Seminar',
    date: '2026-09-12',
    day: 12,
    month: 'Sep',
    year: 2026,
    location: 'Mumbai State Sports Academy',
    time: '09:00 AM - 04:00 PM',
    badge: 'Official Clinic',
  },
  {
    id: 'cal-3',
    title: 'Inter-School Cadet Karate League',
    type: 'Tournament',
    date: '2026-09-27',
    day: 27,
    month: 'Sep',
    year: 2026,
    location: 'Andheri Indoor Stadium',
    time: '08:00 AM - 06:00 PM',
    badge: 'Cadet League',
  },
  {
    id: 'cal-4',
    title: 'Asian Shotokan Technical Seminar',
    type: 'International',
    date: '2026-10-02',
    day: 2,
    month: 'Oct',
    year: 2026,
    location: 'FSKAI International HQ',
    time: '08:30 AM - 06:00 PM',
    badge: 'Grandmaster Seminar',
  },
  {
    id: 'cal-5',
    title: 'All-India National Championship',
    type: 'National',
    date: '2026-11-14',
    day: 14,
    month: 'Nov',
    year: 2026,
    location: 'Bandra Kurla Complex Arena',
    time: '08:00 AM - 08:00 PM',
    badge: 'National Title',
  },
  {
    id: 'cal-6',
    title: 'Black Belt Dan Grading Examinations',
    type: 'Grading',
    date: '2026-12-18',
    day: 18,
    month: 'Dec',
    year: 2026,
    location: 'FSKAI High Performance Center',
    time: '07:00 AM - 05:00 PM',
    badge: 'Dan Test',
  },
];

export const FEATURED_SEMINAR = {
  title: 'ANNUAL INTERNATIONAL SHOTOKAN MASTERCLASS 2026',
  subtitle: 'Conducted by Chief Instructor Sensei Sunil Gavaskar – 5th Dan Black Belt',
  instructor: 'Sensei Sunil Gavaskar',
  instructorTitle: 'Founder & Chief Instructor | SKIF International Delegate',
  instructorImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
  bannerImage: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1600',
  date: 'October 2 - 4, 2026 • 3 Full Days',
  venue: 'FSKAI International High Performance Headquarters, Mumbai',
  description:
    'An extraordinary 3-day immersive seminar dedicated to deconstructing the hidden self-defense applications (Bunkai) of master Shotokan Katas, refining speed mechanics, and mastering WKF electronic Kumite distance management.',
  keyTopics: [
    'Biomechanical Explosive Power Generation in Gyaku-Zuki',
    'Advanced Kanku-Dai & Unsu Kata Bunkai Deconstruction',
    'Subtle Footwork & Angle Creation in WKF Point Sparring',
    'Mental Fortitude & Stress Control in High-Stakes Championship Finals',
  ],
  schedule: [
    { time: 'Day 1 • 08:30 AM', topic: 'Kihon Mechanics & Kinetic Chain Explosiveness' },
    { time: 'Day 1 • 02:00 PM', topic: 'Advanced Kata Stance Alignment & Rhythm' },
    { time: 'Day 2 • 09:00 AM', topic: 'Master Bunkai Combat Applications & Joint Locks' },
    { time: 'Day 2 • 02:30 PM', topic: 'WKF Electronic Point Kumite Distance Tactics' },
    { time: 'Day 3 • 09:00 AM', topic: 'Referee Scenarios & Tactical Combat Sparring' },
    { time: 'Day 3 • 03:00 PM', topic: 'Diploma Award Ceremony & Black Belt Dan Conferment' },
  ],
  seatsRemaining: 18,
};

export const PAST_EVENTS: PastEvent[] = [
  {
    id: 'past-2025-national',
    title: '30th FSKAI National Shotokan Championship 2025',
    year: 2025,
    date: 'November 2025',
    location: 'Mumbai, Maharashtra',
    summary: 'Gathered 2,200 athletes from 24 Indian states with over 150 black belt judges presiding over 3 days of high-octane competition.',
    participants: 2200,
    medalsTotal: '180 Medals Awarded across 60 Weight Categories',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    highlights: ['Record 2,200 participants', 'State Contingent Trophy won by Maharashtra', 'Electronic WKF Scoring System Introduced'],
  },
  {
    id: 'past-2024-asian-seminar',
    title: 'International Shotokan Technical Camp 2024',
    year: 2024,
    date: 'December 2024',
    location: 'Goa Sports Complex, Goa',
    summary: 'A 4-day beachfront residential camp focusing on traditional Shotokan philosophy, kata dynamics, and instructor accreditation.',
    participants: 650,
    medalsTotal: '45 Black Belt Dan Ranks Awarded',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    highlights: ['45 new Black Belts certified', 'Beachfront morning Kihon conditioning', 'Global SKIF delegates in attendance'],
  },
  {
    id: 'past-2023-world-cup',
    title: 'FSKAI International Open Championship 2023',
    year: 2023,
    date: 'October 2023',
    location: 'New Delhi Indoor Arena',
    summary: 'Featured international delegations from Japan, Nepal, Sri Lanka, UAE, and Singapore competing in open invitation divisions.',
    participants: 1800,
    medalsTotal: '28 International Trophies',
    image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
    highlights: ['5 Visiting Overseas Contingents', 'Team India FSKAI secured Overall Championship', 'Sensei Sunil Gavaskar Keynote Address'],
  },
  {
    id: 'past-2022-silver-jubilee',
    title: 'FSKAI Silver Jubilee Grand Celebration & Masters Meet 2022',
    year: 2022,
    date: 'August 2022',
    location: 'Taj Mahal Palace Convention Hall, Mumbai',
    summary: 'Honoring 25 years of FSKAI karate excellence, featuring live demonstrations, black belt alumni reunions, and lifetime achievement honors.',
    participants: 1200,
    medalsTotal: '25 Legend Awards',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    highlights: ['25 Years of FSKAI Legacy', 'Alumni Reunion of over 500 Black Belts', 'Special Commemorative Book Launch'],
  },
];

export const EVENT_CATEGORIES: EventCategoryItem[] = [
  {
    id: 'cat-competitions',
    name: 'Competitions & Championships',
    tagline: 'State, National & International WKF Tournaments',
    count: 14,
    description: 'High-visibility competitive arenas featuring individual Kata, synchronized team Kata, and point Kumite sparring under official WKF scoring.',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    badgeText: 'CHAMPIONSHIP ARENA',
  },
  {
    id: 'cat-camps',
    name: 'Training Camps & Summer Intensives',
    tagline: 'Outdoor High-Altitude & Coastal Conditioning',
    count: 8,
    description: 'Immersive residential bootcamps designed to push athletic boundaries, refine mental endurance, and bond dojo teammates.',
    image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
    badgeText: 'INTENSIVE ATHLETICS',
  },
  {
    id: 'cat-seminars',
    name: 'Master Seminars & Technical Clinics',
    tagline: 'Deep Dive into Shotokan Kata & Bunkai',
    count: 12,
    description: 'Specialized clinics led by Sensei Sunil Gavaskar and visiting Japanese grandmasters exploring hidden applications and biomechanics.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    badgeText: 'MASTERCLASS',
  },
  {
    id: 'cat-gradings',
    name: 'Black Belt Dan Gradings',
    tagline: 'Official International Dan Ranks',
    count: 6,
    description: 'Prestigious belt promotion examinations evaluating physical execution, combat kumite, kata precision, and martial ethics.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    badgeText: 'INTERNATIONAL DAN',
  },
  {
    id: 'cat-community',
    name: 'Community & Grassroots Events',
    tagline: 'Youth Encouragement & Anti-Bullying Workshops',
    count: 18,
    description: 'Free public self-defense workshops, school demonstrations, and grassroots cadet development days.',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    badgeText: 'YOUTH & COMMUNITY',
  },
  {
    id: 'cat-instructors',
    name: 'Instructor Certification Programs',
    tagline: 'Sensei Pedagogy & Dojo Accreditation',
    count: 5,
    description: 'Comprehensive instructor education covering safe teaching methodology, student psychology, and dojo management.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    badgeText: 'INSTRUCTOR PATH',
  },
];

export const EVENT_HIGHLIGHTS: EventHighlightItem[] = [
  {
    id: 'hl-1',
    title: '30th National Championship Finals',
    event: 'All-India National Tournament',
    year: '2025',
    category: 'Tournament Gold Match',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    badge: 'GOLD MEDAL MOMENT',
    stats: '2,200 Participants • 48 Finals Matches',
    description: 'Electrifying final round Kumite bout between Maharashtra and Delhi state champions executed under full stadium lighting.',
  },
  {
    id: 'hl-2',
    title: 'Sensei Sunil Gavaskar Bunkai Demo',
    event: 'Asian Masters Seminar',
    year: '2025',
    category: 'Master Keynote',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    badge: 'MASTER DEMONSTRATION',
    stats: '500 Black Belts • Live Analysis',
    description: 'Live unedited demonstration of Unsu kata applications showing rapid redirection of heavy linear attacks.',
  },
  {
    id: 'hl-3',
    title: '1st Dan Black Belt Conferment Ceremony',
    event: 'Winter Dan Grading Examination',
    year: '2024',
    category: 'Dan Conferment',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    badge: '45 NEW BLACK BELTS',
    stats: '100% WKF Accredited Certification',
    description: '45 dedicated students bowing in to receive their official international FSKAI Black Belts and Dan diplomas.',
  },
  {
    id: 'hl-4',
    title: 'Monsoon High-Altitude Stance Drills',
    event: 'Lonavala Martial Athletics Camp',
    year: '2025',
    category: 'Conditioning',
    image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
    badge: 'EXTREME CONDITIONING',
    stats: '60-Min Continuous Kiba-Dachi',
    description: 'Athletes holding deep lower-body stances during heavy rain to forge mental fortitude and muscle endurance.',
  },
  {
    id: 'hl-5',
    title: 'Women Self-Defense Empowerment Workshop',
    event: 'Community Outreach Series',
    year: '2025',
    category: 'Community',
    image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
    badge: 'EMPOWERMENT',
    stats: '800+ Women Trained Free',
    description: 'Empowering college and corporate women with biomechanical escape leverage techniques.',
  },
];

export const EVENT_FAQS: EventFAQItem[] = [
  {
    id: 'faq-evt-1',
    question: 'How do I register for an FSKAI tournament or seminar?',
    category: 'Registration',
    answer:
      'You can register online through this portal by clicking the "Register Now" button on any upcoming event card, or by contacting your affiliated dojo instructor. Once submitted, an official athlete entry pass and registration ID will be generated.',
  },
  {
    id: 'faq-evt-2',
    question: 'Can beginners or white belts participate in events?',
    category: 'Eligibility',
    answer:
      'Yes! FSKAI tournaments feature dedicated Novice divisions categorized strictly by age and belt rank (White to Yellow belt). Seminars and training camps also have specialized tracks designed for beginner athletes.',
  },
  {
    id: 'faq-evt-3',
    question: 'Are official participation and merit certificates provided?',
    category: 'Certifications',
    answer:
      'All registered participants receive official FSKAI International certificates signed by Chief Instructor Sensei Sunil Gavaskar. Tournament medalists receive custom-minted gold, silver, and bronze championship medals.',
  },
  {
    id: 'faq-evt-4',
    question: 'Who can attend national and international master seminars?',
    category: 'Seminars',
    answer:
      'Master seminars are open to all active FSKAI students as well as guest martial artists from affiliated Shotokan associations upon pre-registration and approval by the admissions board.',
  },
  {
    id: 'faq-evt-5',
    question: 'How are FSKAI tournaments organised under WKF / SKIF rules?',
    category: 'Rules & Judging',
    answer:
      'All FSKAI competitive meets follow strict World Karate Federation (WKF) rules. Kata events use 5-judge corner scoring, and Kumite matches utilize certified electronic scoring systems with required protective gear.',
  },
];
