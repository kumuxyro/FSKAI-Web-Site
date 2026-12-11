import React from 'react';
import { PageLayout } from '../layouts/PageLayout';
import { Section } from '../layouts/Section';
import { FAQS_LIST } from '../constants/academy';
import { Card } from '../components/common/Card';
import { HelpCircle } from 'lucide-react';
import { useAdminCMS } from '../contexts/AdminCMSContext';

export const FAQPage: React.FC = () => {
  const { faqs: cmsFaqs } = useAdminCMS();
  const publishedFaqs = cmsFaqs.filter((f) => f.status !== 'draft' && f.status !== 'archived');
  const displayFaqs = publishedFaqs.length > 0 ? publishedFaqs : FAQS_LIST;

  return (
    <PageLayout
      title="Frequently Asked Questions"
      eyebrow="FSKAI Knowledge Base"
      subtitle="Everything you need to know about joining Funakoshi Shotokan Karate Association International."
      badge="FAQ"
      seoTitle="FAQ | FSKAI International"
    >
      <Section variant="primary">
        <div className="max-w-4xl mx-auto space-y-6">
          {displayFaqs.map((faq) => (
            <Card key={faq.id} variant="surface" redAccentBorder hoverEffect className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-[#E50914] flex items-center justify-center text-white shrink-0 mt-0.5 shadow-[0_0_15px_rgba(229,9,20,0.3)]">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-display-sports font-black text-[#FFFFFF] uppercase mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-[#B3B3B3] leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </PageLayout>
  );
};
