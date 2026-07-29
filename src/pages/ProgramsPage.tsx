import React from 'react';
import { PageLayout } from '../layouts/PageLayout';
import { Section } from '../layouts/Section';
import { PROGRAMS_LIST } from '../constants/academy';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { useNavigation } from '../contexts/NavigationContext';
import { Clock, Check } from 'lucide-react';

export const ProgramsPage: React.FC = () => {
  const { openTrialModal } = useNavigation();

  return (
    <PageLayout
      title="Training Divisions & Programs"
      eyebrow="High Performance Curricula"
      subtitle="Tailored martial arts divisions for cadet agility, youth competition squads, adult fitness, and championship black belt mastery."
      badge="DIVISIONS"
      seoTitle="Training Divisions | FSKAI Cadet, Youth, Adult & Master Squads"
    >
      <Section variant="primary">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {PROGRAMS_LIST.map((prog) => (
            <Card key={prog.id} variant="surface" redAccentBorder hoverEffect className="flex flex-col justify-between p-8">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="red">{prog.ageGroup}</Badge>
                  <Badge variant="outline">{prog.intensity}</Badge>
                </div>
                <h3 className="text-3xl font-display-sports font-black text-[#FFFFFF] uppercase mb-2">
                  {prog.title}
                </h3>
                <p className="text-xs uppercase tracking-wider text-[#E50914] font-extrabold mb-4">
                  {prog.tagline}
                </p>
                <p className="text-sm text-[#B3B3B3] leading-relaxed mb-6">{prog.description}</p>

                <div className="space-y-2 mb-6">
                  {prog.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-xs text-[#FFFFFF]">
                      <Check className="w-4 h-4 text-[#E50914]" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#2A2A2A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#B3B3B3]">
                  <Clock className="w-4 h-4 text-[#E50914]" />
                  <span>{prog.schedule}</span>
                </div>
                <Button variant="primary" size="sm" onClick={() => openTrialModal(prog.id)}>
                  Apply For Division
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </PageLayout>
  );
};
