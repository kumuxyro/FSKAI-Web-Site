import React from 'react';
import { PageLayout } from '../layouts/PageLayout';
import { Section } from '../layouts/Section';
import { DOJO_LOCATIONS } from '../constants/academy';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { useNavigation } from '../contexts/NavigationContext';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const LocationsPage: React.FC = () => {
  const { openTrialModal } = useNavigation();

  return (
    <PageLayout
      title="Training Centers & Headquarters"
      eyebrow="FSKAI International Centers"
      subtitle="Locate your nearest official FSKAI training center, view session schedules, and contact regional directors."
      badge="LOCATIONS"
      seoTitle="Training Centers & Headquarters | FSKAI International"
    >
      <Section variant="primary">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {DOJO_LOCATIONS.map((loc) => (
            <Card key={loc.id} variant="surface" redAccentBorder hoverEffect className="flex flex-col justify-between p-8">
              <div>
                <h3 className="text-2xl font-display-sports font-black text-[#FFFFFF] uppercase mb-4">{loc.name}</h3>
                <div className="space-y-3 text-xs sm:text-sm text-[#B3B3B3] mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                    <span>{loc.address}, {loc.city}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#E50914] shrink-0" />
                    <span>{loc.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#E50914] shrink-0" />
                    <span>{loc.email}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#2A2A2A] mb-6">
                  <h4 className="text-xs uppercase tracking-wider text-[#E50914] font-extrabold mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Training Schedule
                  </h4>
                  <ul className="space-y-1 text-xs text-[#B3B3B3]">
                    {loc.timings.map((t, idx) => (
                      <li key={idx}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <Button variant="primary" fullWidth onClick={() => openTrialModal()}>
                Book Trial Session At {loc.name}
              </Button>
            </Card>
          ))}
        </div>
      </Section>
    </PageLayout>
  );
};
