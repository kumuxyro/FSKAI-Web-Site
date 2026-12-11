import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { ArrowRight, Clock, ShieldCheck, Zap } from 'lucide-react';
import { useNavigation } from '../../contexts/NavigationContext';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

const DEFAULT_HOME_PROGRAMS = [
  {
    id: 'kids',
    title: 'Kids Division',
    age: 'Ages 5 - 10',
    tagline: 'Agility, Confidence & Behavioral Focus',
    description: 'Building strong motor control, focus, spatial awareness, and respect through high-energy martial drills and confidence games.',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'teenagers',
    title: 'Teenagers Division',
    age: 'Ages 11 - 16',
    tagline: 'Speed, Discipline & Junior Kumite',
    description: 'Channeling adolescent energy into athletic power, high-speed point sparring, traditional kata accuracy, and peer leadership.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'adults',
    title: 'Adults Division',
    age: 'Ages 17+',
    tagline: 'Combat Conditioning & Self-Defense',
    description: 'Intense physical stamina, full-body metabolic conditioning, stress relief, and practical Shotokan tactical defense for busy professionals.',
    image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'womens-defense',
    title: "Women's Self Defence",
    age: 'All Ages',
    tagline: 'Tactical Awareness & Muscle Memory',
    description: 'Specialized physical empowerment curriculum focused on situational awareness, quick release escapes, strike biomechanics, and threat neutralization.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'pro-athletes',
    title: 'Professional Athletes',
    age: 'WKF Competitors',
    tagline: 'Championship Point Kumite & Kata',
    description: 'High-performance national squad training. Includes reaction timing analysis, tournament simulation, physical strength, and mental coaching.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'black-belt-prep',
    title: 'Black Belt Preparation',
    age: 'Senior Belts',
    tagline: 'Bunkai Mastery & Dan Grading',
    description: 'Comprehensive Dan ranking curriculum under Sensei Sunil Gavaskar. Deep study of advanced Shotokan Katas, applications, and instructor pedagogy.',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
  },
];

export const ProgramsSection: React.FC = () => {
  const { openTrialModal } = useNavigation();
  const { programs: cmsPrograms } = useAdminCMS();
  const { getSlotCollection } = useSiteMedia();
  const managedProgramPhotos = getSlotCollection('programs_showcase');

  const publishedCms = cmsPrograms
    .filter((p) => p.status !== 'draft' && p.status !== 'archived')
    .map((p, i) => ({
      id: p.id,
      title: p.title,
      age: p.ageGroup || 'All Ages',
      tagline: p.beltRequirement || p.schedule || 'Shotokan Curriculum',
      description: p.description,
      image:
        managedProgramPhotos[i]?.optimizedUrl ||
        managedProgramPhotos[i]?.url ||
        p.image ||
        DEFAULT_HOME_PROGRAMS[i % DEFAULT_HOME_PROGRAMS.length].image,
      alt: managedProgramPhotos[i]?.altText || p.title,
    }));

  const programs =
    publishedCms.length > 0
      ? publishedCms
      : DEFAULT_HOME_PROGRAMS.map((p, i) => ({
          ...p,
          image: managedProgramPhotos[i]?.optimizedUrl || managedProgramPhotos[i]?.url || p.image,
          alt: managedProgramPhotos[i]?.altText || p.title,
        }));

  return (
    <Section variant="primary" id="programs">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Athletic Divisions"
          title="TRAINING PROGRAMS"
          subtitle="Precision curricula engineered for every age bracket and performance objective — from first-time cadets to international championship competitors."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {programs.map((prog, idx) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card
                variant="surface"
                padding="none"
                redAccentBorder
                hoverEffect
                className="h-full flex flex-col justify-between group overflow-hidden"
              >
                <div>
                  {/* Image Placeholder Container */}
                  <div className="relative aspect-video overflow-hidden border-b border-[#2A2A2A]">
                    <img
                      src={prog.image}
                      alt={prog.alt}
                      loading="lazy"
                      className="w-full h-full object-cover filter contrast-125 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" />
                    <div className="absolute top-4 left-4">
                      <Badge variant="red">{prog.age}</Badge>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-display-sports font-black text-white uppercase mb-1 group-hover:text-[#E50914] transition-colors">
                      {prog.title}
                    </h3>

                    <p className="text-xs font-mono text-[#E50914] font-extrabold uppercase tracking-wider mb-3">
                      {prog.tagline}
                    </p>

                    <p className="text-sm text-[#B3B3B3] leading-relaxed mb-6">
                      {prog.description}
                    </p>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="p-6 pt-0 mt-auto">
                  <Button
                    variant="dark"
                    fullWidth
                    size="sm"
                    iconRight={<ArrowRight className="w-4 h-4 text-[#E50914]" />}
                    onClick={() => openTrialModal(prog.id)}
                  >
                    Apply For Division
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
