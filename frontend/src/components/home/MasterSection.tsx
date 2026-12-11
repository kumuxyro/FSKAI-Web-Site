import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Award, ShieldCheck, ArrowRight, Flame, Trophy, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ACADEMY_INFO, TRIBUTE_COPY } from '../../constants/academy';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

export const MasterSection: React.FC = () => {
  const { instructors, siteSettings } = useAdminCMS();
  const { getSlotImage } = useSiteMedia();
  const leadInstructor =
    instructors.find(
      (i) =>
        i.status !== 'draft' &&
        (i.name?.toLowerCase().includes('sunil') || i.role?.toLowerCase().includes('chief') || i.role?.toLowerCase().includes('president'))
    ) || instructors.find((i) => i.status !== 'draft');

  const masterName = leadInstructor?.name || ACADEMY_INFO.masterName;
  const masterRank = leadInstructor?.danRank || '5th Dan Black Belt';
  const masterRole = leadInstructor?.role || 'International President & Master';
  const defaultMasterPhoto =
    leadInstructor?.image ||
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000';
  const senseiPortrait = getSlotImage(
    'sensei_profile_portrait',
    defaultMasterPhoto,
    `${masterName} - President FSKAI`
  );
  const masterPhoto = senseiPortrait.url;
  const masterBio =
    leadInstructor?.teachingPhilosophy ||
    'Sensei Sunil Gavaskar has devoted over three decades to building physical power, mental composure, and championship pedigree across Asia and internationally. Under his vision, FSKAI has trained thousands of disciplined martial artists, certified international referees, and fielded national championship squads.';

  const stats = [
    { label: 'Years of Experience', value: '30+', icon: Clock },
    { label: 'Students Trained', value: '15,000+', icon: Users },
    { label: 'Championship Titles', value: '100+', icon: Trophy },
    { label: 'Black Belts Certified', value: '1,000+', icon: ShieldCheck },
  ];

  return (
    <Section variant="primary" id="master">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="International Leadership"
          title="MEET OUR MASTER"
          subtitle={`Founder, President & Chief Instructor of ${siteSettings?.associationName || 'Funakoshi Shotokan Karate Association International'}.`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-12">
          {/* Left Column: Large Portrait Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#2A2A2A] shadow-2xl group">
              <img
                src={masterPhoto}
                alt={senseiPortrait.alt}
                loading="lazy"
                className="w-full h-[580px] object-cover filter contrast-125 brightness-95 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <Badge variant="red" className="mb-2">{masterRank}</Badge>
                <h3 className="text-3xl sm:text-4xl font-display-sports font-black text-white uppercase tracking-tight">
                  {masterName}
                </h3>
                <p className="text-xs text-[#E50914] font-extrabold tracking-widest uppercase mt-1">
                  {masterRole}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Biography & Animated Statistics */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E50914] uppercase tracking-widest">
                <Flame className="w-4 h-4 fill-current animate-pulse" />
                <span>30+ Years of Unbroken Martial Legacy</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-display-sports font-black text-white uppercase leading-tight">
                A Visionary Leader in Shotokan Martial Arts
              </h3>

              <blockquote className="border-l-4 border-[#E50914] pl-5 py-2 italic text-lg text-white font-sans font-medium bg-[#111111] rounded-r-md">
                &ldquo;{TRIBUTE_COPY.quote}&rdquo;
              </blockquote>

              <p className="text-sm text-[#B3B3B3] leading-relaxed">
                {masterBio}
              </p>
            </div>

            {/* Animated Statistics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#2A2A2A]">
              {stats.map((stat, idx) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="bg-[#111111] border border-[#2A2A2A] p-4 rounded-xl text-left hover:border-[#E50914] transition-colors group"
                  >
                    <IconComponent className="w-5 h-5 text-[#E50914] mb-2 group-hover:scale-110 transition-transform" />
                    <span className="block text-2xl sm:text-3xl font-display-sports font-black text-white group-hover:text-[#E50914] transition-colors">
                      {stat.value}
                    </span>
                    <span className="text-[10px] sm:text-xs text-[#B3B3B3] font-sans font-bold uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-2">
              <Link to="/master">
                <Button variant="primary" size="lg" iconRight={<ArrowRight className="w-4 h-4" />}>
                  Explore Full Biography & Lineage
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};
