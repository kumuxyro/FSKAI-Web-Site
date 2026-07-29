import React, { useState, useEffect } from 'react';
import { KnowledgeHero } from '../components/knowledge/KnowledgeHero';
import { StickyCategoryNav } from '../components/knowledge/StickyCategoryNav';
import { KnowledgeCategories } from '../components/knowledge/KnowledgeCategories';
import { HistoryTimeline } from '../components/knowledge/HistoryTimeline';
import { DojoEtiquette } from '../components/knowledge/DojoEtiquette';
import { KarateTerminology } from '../components/knowledge/KarateTerminology';
import { KnowledgeFAQ } from '../components/knowledge/KnowledgeFAQ';
import { RecommendedReading } from '../components/knowledge/RecommendedReading';
import { QuoteSpotlight } from '../components/knowledge/QuoteSpotlight';
import { KnowledgeCTA } from '../components/knowledge/KnowledgeCTA';
import { CategoryModal } from '../components/knowledge/CategoryModal';
import { KnowledgeCategory } from '../types/knowledge';
import { ACADEMY_INFO } from '../constants/academy';

export const KarateKnowledgeHubPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<KnowledgeCategory | null>(null);
  const [activeSection, setActiveSection] = useState<string>('categories');

  useEffect(() => {
    document.title = `Karate Knowledge Hub | Shotokan Philosophy, Traditions & Terminology | ${ACADEMY_INFO.shortName}`;
    window.scrollTo(0, 0);
  }, []);

  // Smooth scroll handler for section navigation
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 130; // height of sticky header + sticky category bar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-[#FFFFFF] overflow-x-hidden">
      {/* SECTION 1: HERO */}
      <KnowledgeHero
        onStartLearning={() => scrollToSection('categories')}
        onExploreTopics={() => scrollToSection('terminology')}
      />

      {/* STICKY CATEGORY QUICK-NAV & READING PROGRESS BAR */}
      <StickyCategoryNav
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenSearch={() => scrollToSection('terminology')}
      />

      {/* SECTION 2: KNOWLEDGE CATEGORIES */}
      <KnowledgeCategories onSelectCategory={(category) => setSelectedCategory(category)} />

      {/* SECTION 3: HISTORY TIMELINE */}
      <HistoryTimeline />

      {/* SECTION 4: DOJO ETIQUETTE */}
      <DojoEtiquette />

      {/* SECTION 5: KARATE TERMINOLOGY GLOSSARY */}
      <KarateTerminology />

      {/* SECTION 6: KNOWLEDGE FAQ */}
      <KnowledgeFAQ />

      {/* SECTION 7: RECOMMENDED READING & RESOURCES */}
      <RecommendedReading />

      {/* SECTION 8: QUOTE OF THE DAY & PHILOSOPHY SPOTLIGHT */}
      <QuoteSpotlight />

      {/* SECTION 9: CALL TO ACTION */}
      <KnowledgeCTA />

      {/* CATEGORY DEEP READING MODAL */}
      <CategoryModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
        onNavigateToSection={scrollToSection}
      />
    </main>
  );
};
