export type AdminRole = 'SUPER_ADMIN' | 'Super Admin' | 'Content Editor' | 'Event Manager';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  avatar: string;
  dojoBranch?: string;
  phone?: string;
  designation?: string;
  bio?: string;
  status?: string;
  lastLogin?: string;
  createdAt?: string;
}

export type ContentStatus = 'published' | 'draft' | 'archived';

export interface AnnouncementItem {
  id: string;
  title: string;
  content: string;
  type: 'alert' | 'event' | 'general' | 'closure';
  priority: 'high' | 'normal' | 'low';
  status: ContentStatus;
  publishDate: string;
  bannerBg?: string;
  linkUrl?: string;
}

export interface AdminEventItem {
  id: string;
  title: string;
  category: 'Tournament' | 'Seminar' | 'Grading' | 'Camp';
  date: string;
  time: string;
  location: string;
  registrationDeadline: string;
  fee: string;
  capacity: number;
  registeredCount: number;
  status: ContentStatus;
  image: string;
  description: string;
  featured: boolean;
}

export interface MediaLibraryItem {
  id: string;
  title: string;
  type: 'image' | 'video';
  url: string;
  posterUrl?: string;
  category: 'Kata' | 'Kumite' | 'Dojo' | 'Events' | 'Certificates';
  size: string;
  dimensions: string;
  uploadedAt: string;
  tags: string[];
  status?: ContentStatus;
}

export interface ProgramCMSItem {
  id: string;
  title: string;
  category: 'Cadet' | 'Youth' | 'Elite' | 'Masters';
  ageGroup: string;
  beltRequirement: string;
  description: string;
  schedule: string;
  fee: string;
  status: ContentStatus;
  image: string;
}

export interface AchievementCMSItem {
  id: string;
  title: string;
  athleteName: string;
  year: number;
  category: 'Global Title' | 'National Gold' | 'Black Belt Wall' | 'Special Honor';
  rank: string;
  description: string;
  image: string;
  status: ContentStatus;
}

export interface StoryCMSItem {
  id: string;
  name: string;
  role: 'Student' | 'Parent' | 'Alumni';
  ageGroup: string;
  currentBelt: string;
  storyTitle: string;
  shortStory: string;
  fullStory: string;
  achievement: string;
  image: string;
  badgeTag: string;
  quote: string;
  status: ContentStatus;
  featured: boolean;
}

export interface InstructorCMSItem {
  id: string;
  name: string;
  role: string;
  danRank: string;
  experienceYears: number;
  teachingPhilosophy: string;
  specialty: string;
  image: string;
  status: ContentStatus;
}

export interface LocationCMSItem {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  branchSensei: string;
  mapUrl: string;
  trainingHours: string;
  status: ContentStatus;
}

export interface FAQCMSItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  status: ContentStatus;
}

export interface HeroBannerCMSItem {
  id: string;
  title: string;
  subtitle: string;
  badgeText: string;
  ctaPrimaryText: string;
  ctaPrimaryLink: string;
  bgImage: string;
  status: ContentStatus;
  order: number;
}

export interface HomepageSectionCMSItem {
  id: string;
  sectionKey: string;
  title: string;
  description: string;
  isEnabled: boolean;
  order: number;
}

export interface NavMenuCMSItem {
  id: string;
  label: string;
  path: string;
  description?: string;
  badge?: string;
  isEnabled: boolean;
  order: number;
}

export interface SEOSettingsCMS {
  siteTitle: string;
  metaDescription: string;
  ogImage: string;
  keywords: string;
  googleAnalyticsId: string;
  robotsTxt: string;
}

export interface SiteSettingsCMS {
  associationName: string;
  chiefInstructor: string;
  contactPhone: string;
  contactEmail: string;
  mainAddress: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  copyrightText: string;
}

export interface AuditLogItem {
  id: string;
  userName: string;
  userRole: AdminRole;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'PUBLISH' | 'UNPUBLISH' | 'BULK_DELETE';
  module: string;
  targetTitle: string;
  timestamp: string;
}
