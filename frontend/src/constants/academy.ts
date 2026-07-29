import { NavItem, ProgramItem, FAQItem, DojoLocation } from '../types';

export const ACADEMY_INFO = {
  name: 'Funakoshi Shotokan Karate Association International',
  shortName: 'FSKAI',
  fullName: 'Sunil Gavaskar Funakoshi Shotokan Karate Association International',
  masterName: 'Sensei Sunil Gavaskar',
  title: 'Founder & Chief Instructor | International President',
  lineage: 'Shotokan Karate International Federation Standard',
  tagline: 'FEARLESS. DISCIPLINED. CHAMPION MINDSET.',
  establishedYear: '1995',
  contactPhone: '+91 98765 43210',
  contactEmail: 'contact@fskai-karate.com',
  address: 'FSKAI International High Performance Center, Sector 4',
  cityState: 'Mumbai, Maharashtra, India',
};

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Sensei Sunil Gavaskar', path: '/master', description: 'Leader, Lineage & International Legacy' },
  { label: 'Association Standards', path: '/academy', description: 'FSKAI Code, Athletics & Philosophy' },
  { label: 'Programs', path: '/programs', description: 'Cadet, Youth, Elite Competition & Masters' },
  { label: 'Events & Tournaments', path: '/events', description: 'Seminars, Championships & Dan Gradings' },
  { label: 'Knowledge Hub', path: '/knowledge', description: 'Philosophy, History, Etiquette & Terminology Glossary' },
  { label: 'Success Stories & Alumni', path: '/stories', description: 'Student Journeys, Alumni Wall & Testimonials' },
  { label: 'Achievements', path: '/achievements', description: 'Global Titles & Black Belt Wall' },
  { label: 'Media Gallery', path: '/gallery', description: 'High-Impact Action & Championship Gallery' },
  { label: 'Training Centers', path: '/locations', description: 'Global High-Performance Hubs' },
  { label: 'FAQ', path: '/faq', description: 'Frequently Asked Questions' },
  { label: 'Contact & Join', path: '/contact', description: 'Apply For Membership or Trial' },
];

export const TRIBUTE_COPY = {
  quote: 'True martial excellence is built through relentless discipline, mental composure under pressure, and unyielding character.',
  quoteAuthor: 'Sensei Sunil Gavaskar',
  masterDedicationTitle: 'International Leadership & Tribute',
  masterDedicationText: `Crafted with admiration for Sensei Sunil Gavaskar, President and Chief Instructor of Funakoshi Shotokan Karate Association International (FSKAI). For over three decades, Sensei's high-performance training standards, competitive edge, and unwavering leadership have trained national champions, international representatives, and thousands of disciplined martial artists worldwide.`,
  developerCredit: 'Designed & Developed with Respect by Kumar',
};

export const PROGRAMS_LIST: ProgramItem[] = [
  {
    id: 'cadet-foundation',
    title: 'Cadet Foundation (Ages 5-10)',
    category: 'kids',
    ageGroup: 'Ages 5 - 10',
    tagline: 'High-Agility, Focus & Confidence Development',
    description: 'Dynamic athletic curriculum designed to build explosive motor control, mental sharpness, physical stamina, and core self-worth.',
    features: ['Reaction Speed & Agility Drills', 'Focus & Behavioral Excellence', 'Anti-Bullying Defense Tactics', 'Fitness Athletic Conditioning'],
    schedule: 'Mon / Wed / Fri · 4:30 PM - 5:30 PM',
    intensity: 'Beginner',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'junior-athletes',
    title: 'Junior Competition Division (Ages 11-16)',
    category: 'kids',
    ageGroup: 'Ages 11 - 16',
    tagline: 'Advanced Shotokan Kata & Championship Kumite',
    description: 'Empowering young athletes with intense physical resilience, tactical sparring strategy, kata speed, and elite mental toughness.',
    features: ['WKF Standard Championship Kata', 'High-Speed Point Kumite Sparring', 'Core Explosive Power Training', 'Youth Leadership Division'],
    schedule: 'Tue / Thu / Sat · 5:30 PM - 6:45 PM',
    intensity: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'adult-performance',
    title: 'Elite Adult Martial Performance',
    category: 'adults',
    ageGroup: 'Ages 17+',
    tagline: 'Full-Body Athletic Conditioning & Tactical Defense',
    description: 'Intense high-performance training for adults. Combining high-intensity interval conditioning, practical self-defense tactics, and belt progression.',
    features: ['Combat Athletic Conditioning', 'Tactical Self-Defense Systems', 'Peak Mental Focus & Stress Reset', 'FSKAI Black Belt Grading Path'],
    schedule: 'Mon / Wed / Fri · 7:00 PM - 8:30 PM',
    intensity: 'All Levels',
    image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'master-championship',
    title: 'Black Belt & Championship Division',
    category: 'advanced',
    ageGroup: 'Senior Belts & Competitors',
    tagline: 'International Tournament Prep & Bunkai Mastery',
    description: 'Reserved for senior athletes and instructors preparing for national tournaments and international WKF/Shotokan championships under Sensei Sunil Gavaskar.',
    features: ['Advanced Bunkai Combat Mechanics', 'International Referee & Coach Certification', 'High-Performance Biomechanics', 'Official FSKAI Master Designation'],
    schedule: 'Saturday & Sunday · 7:00 AM - 9:30 AM',
    intensity: 'Advanced',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
  },
];

export const DOJO_LOCATIONS: DojoLocation[] = [
  {
    id: 'central-hpc',
    name: 'FSKAI International High Performance Center',
    address: 'National Sports Complex, Sector 4, Link Road',
    city: 'Mumbai, Maharashtra',
    phone: '+91 98765 43210',
    email: 'mumbai@fskai-karate.com',
    timings: ['Mon - Fri: 6:00 AM - 9:00 PM', 'Sat - Sun: 7:00 AM - 6:00 PM'],
  },
  {
    id: 'suburban-hpc',
    name: 'FSKAI Athletic Training Center',
    address: '8th Floor, Imperial Sports Dome, Bandra West',
    city: 'Mumbai, Maharashtra',
    phone: '+91 98765 43211',
    email: 'bandra@fskai-karate.com',
    timings: ['Tue - Thu: 4:00 PM - 8:30 PM', 'Sat - Sun: 8:00 AM - 1:00 PM'],
  },
];

export const FAQS_LIST: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Membership',
    question: 'How do I join Funakoshi Shotokan Karate Association International (FSKAI)?',
    answer: 'FSKAI accepts candidates from age 5 onwards. You can apply online or request an introductory assessment session with our senior coaching staff.',
  },
  {
    id: 'faq-2',
    category: 'Certification',
    question: 'Are FSKAI Black Belt certifications internationally recognized?',
    answer: 'Yes. FSKAI diplomas and black belt ranks are certified under international Shotokan standards and signed directly by Sensei Sunil Gavaskar.',
  },
  {
    id: 'faq-3',
    category: 'Competition',
    question: 'Does FSKAI prepare athletes for state, national, and international tournaments?',
    answer: 'Absolutely. FSKAI runs dedicated competition squads for Kumite and Kata, competing at national championships and international open tournaments.',
  },
  {
    id: 'faq-4',
    category: 'Trial Session',
    question: 'Can prospective athletes attend a trial class?',
    answer: 'Yes, we offer a complimentary introductory assessment session where you can experience the training rigor and facility before formal enrollment.',
  },
];

export const SOCIAL_LINKS = [
  { name: 'Instagram', url: 'https://instagram.com', icon: 'Instagram' },
  { name: 'YouTube', url: 'https://youtube.com', icon: 'Youtube' },
  { name: 'Facebook', url: 'https://facebook.com', icon: 'Facebook' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin' },
];
