export interface KnowledgeCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  color: string;
  badge: string;
  longContent?: string;
  keyTakeaways?: string[];
}

export interface TimelineMilestone {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  keyFigures: string[];
  historicalImpact: string;
  location: string;
  tags: string[];
}

export interface EtiquetteCard {
  id: string;
  title: string;
  japaneseTitle: string;
  iconName: string;
  shortDesc: string;
  detailedRules: string[];
  dojoSignificance: string;
}

export interface TerminologyItem {
  id: string;
  term: string;
  kanji?: string;
  pronunciation: string;
  meaning: string;
  category: 'General' | 'Stances' | 'Blocks' | 'Strikes' | 'Kicks' | 'Commands' | 'Concepts';
  description?: string;
}

export interface KnowledgeFAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  author: string;
  type: 'Book' | 'Article' | 'Guide' | 'Video';
  description: string;
  image: string;
  badgeText: string;
  linkText: string;
  readTimeOrPages: string;
  featured?: boolean;
}

export interface PhilosophyQuote {
  id: string;
  quote: string;
  author: string;
  role: string;
  context: string;
}
