import React, { useEffect } from 'react';
import { SectionTitle } from '../components/common/SectionTitle';
import { Section } from './Section';
import { ACADEMY_INFO } from '../constants/academy';

interface PageLayoutProps {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  badge?: string;
  children: React.ReactNode;
  seoTitle?: string;
  seoDescription?: string;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  title,
  eyebrow,
  subtitle,
  badge = 'FSKAI INTERNATIONAL',
  children,
  seoTitle,
  seoDescription,
}) => {
  useEffect(() => {
    document.title = seoTitle
      ? `${seoTitle} | FSKAI`
      : `${title} | FSKAI International`;

    if (seoDescription) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', seoDescription);
    }
  }, [title, seoTitle, seoDescription]);

  return (
    <main className="pt-24 sm:pt-32 min-h-screen bg-[#050505] text-[#FFFFFF]">
      {/* Page Header Banner */}
      <Section variant="secondary" hasGrid className="py-16 sm:py-24 border-b border-[#2A2A2A]">
        <SectionTitle
          eyebrow={eyebrow || ACADEMY_INFO.fullName}
          title={title}
          subtitle={subtitle}
          badge={badge}
          align="center"
        />
      </Section>

      {/* Page Content */}
      {children}
    </main>
  );
};
