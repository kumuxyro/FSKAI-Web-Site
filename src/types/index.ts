export interface NavItem {
  label: string;
  path: string;
  description?: string;
  isExternal?: boolean;
}

export interface ProgramItem {
  id: string;
  title: string;
  category: 'kids' | 'adults' | 'advanced' | 'fitness';
  ageGroup: string;
  tagline: string;
  description: string;
  features: string[];
  schedule: string;
  intensity: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  image: string;
}

export interface MasterAchievement {
  year: string;
  title: string;
  organization: string;
  description: string;
  icon?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  yearsInDojo: string;
  avatar?: string;
  rank?: string;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface DojoLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  timings: string[];
  mapUrl?: string;
}

export interface EnrollmentFormData {
  fullName: string;
  email: string;
  phone: string;
  programId: string;
  ageGroup: string;
  message?: string;
  preferredTiming?: string;
}

export interface MetaSEO {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
}
