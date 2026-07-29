// Centralized Image Management System for FSKAI Website
// All image URLs, placeholder labels, aspect ratios, and fallback assets are structured here.
// To replace placeholder images with real academy photos, simply update the URLs in this file.

export interface ImageAsset {
  id: string;
  url: string;
  alt: string;
  placeholderLabel: string;
  category: string;
  aspectRatio?: 'square' | 'video' | 'portrait' | 'landscape' | '4/3' | '3/4' | '16/9';
  width?: number;
  height?: number;
  caption?: string;
}

export const IMAGE_CATALOG = {
  // Hero Banners
  HERO: {
    main: {
      id: 'hero-main',
      url: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1920',
      alt: 'Shotokan Karate Master executing dynamic kicks in dojo',
      placeholderLabel: 'Hero Main Placeholder',
      category: 'Hero',
      aspectRatio: '16/9',
    },
    master: {
      id: 'hero-master',
      url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1920',
      alt: 'Sensei Sunil Gavaskar demonstrating traditional martial arts precision',
      placeholderLabel: 'Sensei Hero Placeholder',
      category: 'Hero',
      aspectRatio: '16/9',
    },
    championship: {
      id: 'hero-championship',
      url: 'https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&q=80&w=1920',
      alt: 'FSKAI World Karate Championship Arena',
      placeholderLabel: 'Championship Hero Placeholder',
      category: 'Hero',
      aspectRatio: '16/9',
    },
  },

  // Sensei Sunil Gavaskar & Leadership
  SENSEI: {
    portrait: {
      id: 'sensei-portrait',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
      alt: 'Official portrait of Sensei Sunil Gavaskar, President & Chief Instructor FSKAI',
      placeholderLabel: 'Sensei Photo Placeholder',
      category: 'Leadership',
      aspectRatio: '3/4',
    },
    teaching: {
      id: 'sensei-teaching',
      url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200',
      alt: 'Sensei Sunil Gavaskar instructing senior black belt instructors',
      placeholderLabel: 'Sensei Instruction Placeholder',
      category: 'Leadership',
      aspectRatio: '4/3',
    },
    award: {
      id: 'sensei-award',
      url: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=1200',
      alt: 'Sensei Sunil Gavaskar receiving International Karate Leadership Award',
      placeholderLabel: 'Sensei Award Placeholder',
      category: 'Leadership',
      aspectRatio: '4/3',
    },
  },

  // FSKAI Organization & History
  FSKAI: {
    emblem: {
      id: 'fskai-emblem',
      url: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=600',
      alt: 'Official FSKAI Shotokan Crest and Crest Shield',
      placeholderLabel: 'FSKAI Logo Placeholder',
      category: 'Branding',
      aspectRatio: 'square',
    },
    dojoMain: {
      id: 'fskai-dojo-main',
      url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200',
      alt: 'FSKAI Central Hombu Dojo Training Floor',
      placeholderLabel: 'Hombu Dojo Placeholder',
      category: 'Branches',
      aspectRatio: '16/9',
    },
  },

  // Training & Martial Sessions
  TRAINING: {
    kata: {
      id: 'training-kata',
      url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=1000',
      alt: 'Synchronization in Shotokan Kanku-Dai Kata practice',
      placeholderLabel: 'Training Kata Placeholder',
      category: 'Training',
      aspectRatio: '4/3',
    },
    kumite: {
      id: 'training-kumite',
      url: 'https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&q=80&w=1000',
      alt: 'High-speed WKF Point Kumite sparring session',
      placeholderLabel: 'Training Kumite Placeholder',
      category: 'Training',
      aspectRatio: '16/9',
    },
    kihon: {
      id: 'training-kihon',
      url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
      alt: 'Basic stances and punching power fundamentals',
      placeholderLabel: 'Training Kihon Placeholder',
      category: 'Training',
      aspectRatio: '4/3',
    },
  },

  // Championships & Competitions
  CHAMPIONSHIPS: {
    goldMedal: {
      id: 'champ-gold',
      url: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=1000',
      alt: 'Gold Medal celebration at FSKAI International Cup',
      placeholderLabel: 'Championship Photo Placeholder',
      category: 'Championships',
      aspectRatio: '4/3',
    },
    podium: {
      id: 'champ-podium',
      url: 'https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&q=80&w=1000',
      alt: 'FSKAI National Karate Champions on victory podium',
      placeholderLabel: 'Podium Photo Placeholder',
      category: 'Championships',
      aspectRatio: '16/9',
    },
  },

  // Events & Seminars
  EVENTS: {
    winterCamp: {
      id: 'event-winter-camp',
      url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200',
      alt: 'Annual International Gasshuku Beach & Dojo Training Camp',
      placeholderLabel: 'Event Banner Placeholder',
      category: 'Events',
      aspectRatio: '16/9',
    },
    gradingExam: {
      id: 'event-grading',
      url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200',
      alt: 'Black Belt Dan Grading Examination under Sensei Sunil Gavaskar',
      placeholderLabel: 'Grading Event Placeholder',
      category: 'Events',
      aspectRatio: '16/9',
    },
  },

  // Gallery
  GALLERY: {
    item1: {
      id: 'gal-1',
      url: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
      alt: 'Mastery in Shotokan Kata stance and focus',
      placeholderLabel: 'Gallery Image Placeholder #1',
      category: 'Kata',
      aspectRatio: '4/3',
    },
    item2: {
      id: 'gal-2',
      url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
      alt: 'Intensity in national kumite sparring round',
      placeholderLabel: 'Gallery Image Placeholder #2',
      category: 'Kumite',
      aspectRatio: '16/9',
    },
    item3: {
      id: 'gal-3',
      url: 'https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&q=80&w=800',
      alt: 'Trophy ceremony and athletic sports awards',
      placeholderLabel: 'Gallery Image Placeholder #3',
      category: 'Awards',
      aspectRatio: '4/3',
    },
  },

  // Instructors & Students
  STUDENTS: {
    blackBelts: {
      id: 'students-black-belts',
      url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
      alt: 'FSKAI Senior Black Belt Instructors and Champions',
      placeholderLabel: 'Student Photo Placeholder',
      category: 'Students',
      aspectRatio: '16/9',
    },
  },

  // Dojo Branches
  BRANCHES: {
    headquarters: {
      id: 'branch-hq',
      url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
      alt: 'FSKAI Central Dojo Facility in Mumbai',
      placeholderLabel: 'Branch Image Placeholder',
      category: 'Branches',
      aspectRatio: '16/9',
    },
  },
};

// Generic Fallback Image for Network Failures or Missing File Paths
export const DEFAULT_FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1200';
