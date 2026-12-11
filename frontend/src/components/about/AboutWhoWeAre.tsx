import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ShieldCheck, Target, Eye, Compass, Globe, Award } from 'lucide-react';
import { ACADEMY_INFO } from '../../constants/academy';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

export const AboutWhoWeAre: React.FC = () => {
  const { getSlotImage } = useSiteMedia();
  const featureMedia = getSlotImage(
    'about_who_we_are_photo',
    'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000',
    'FSKAI International Dojo Standards'
  );
  const [activeTab, setActiveTab] = useState<'mission' | 'vision' | 'purpose' | 'recognition'>('mission');

  const tabContents = {
    mission: {
      title: 'Our Global Mission',
      icon: Target,
      tag: 'ATHLETIC & MORAL PURPOSE',
      description:
        'To preserve, standardize, and propagate traditional Shotokan Karate-Do alongside World Karate Federation (WKF) sports competition standards. FSKAI empowers practitioners of all ages with unyielding mental discipline, physical resilience, self-defense mastery, and moral character.',
      points: [
        'Standardized international Dan belt grading curriculum.',
        'High-performance sports science conditioning & biomechanics.',
        'Ethical leadership & character education for youth and executives.',
        'Comprehensive instructor & international referee accreditation.',
      ],
    },
    vision: {
      title: 'Our Long-Term Vision',
      icon: Eye,
      tag: 'GLOBAL REACH & LEGACY',
      description:
        'To establish FSKAI as an internationally venerated martial arts institution recognized for athletic supremacy, ethical governance, and producing podium-winning athletes at World and Continental Karate Championships.',
      points: [
        'Expanding accredited FSKAI training hubs across 30+ member nations.',
        'Olympic & WKF pathway coaching for promising youth athletes.',
        'Pioneering non-profit community martial arts programs.',
        'Digital instruction portals and referee certification systems.',
      ],
    },
    purpose: {
      title: 'Our Core Purpose',
      icon: Compass,
      tag: 'WHY WE EXIST',
      description:
        'Karate is a lifelong discipline that transcends mere physical combat. FSKAI exists to forge balanced, confident, and respectful human beings who stand as pillars of strength and integrity in their families and societies.',
      points: [
        'Cultivating mental composure under real-world pressure.',
        'Instilling lifelong habits of health, flexibility, and focus.',
        'Building safe, supportive dojo environments for families.',
        'Honoring the legacy of Sensei Gichin Funakoshi.',
      ],
    },
    recognition: {
      title: 'International Recognition',
      icon: Globe,
      tag: 'ACCREDITED & CERTIFIED',
      description:
        'FSKAI diplomas, black belt certificates, and referee licenses are recognized across major Asian and global martial arts federations, backed by official Dan registries signed by Founder & President Sensei Sunil Gavaskar.',
      points: [
        'WKF & Asian Karate Federation compliant guidelines.',
        'Official Dan ranking registry with verified credentials.',
        'Sanctioned host for national & international championships.',
        'Affiliated with world-class sports science research panels.',
      ],
    },
  };

  const current = tabContents[activeTab];
  const IconComp = current.icon;

  return (
    <Section variant="secondary" id="who-we-are" hasGrid>
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Global Institution"
          title="WHO WE ARE"
          subtitle="An internationally accredited martial arts organization dedicated to athletic championship standards and traditional Shotokan honor."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-12">
          {/* Left Column: Large Image Placeholder with Badges */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#2A2A2A] shadow-2xl group">
              <img
                src={featureMedia.url}
                alt={featureMedia.alt}
                loading="lazy"
                className="w-full h-[580px] object-cover filter contrast-125 brightness-90 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#111111]/90 backdrop-blur-md border border-[#2A2A2A] rounded-xl shadow-2xl">
                <Badge variant="red" className="mb-2">OFFICIAL CHARTER</Badge>
                <h3 className="text-2xl font-display-sports font-black text-white uppercase">
                  FSKAI INTERNATIONAL
                </h3>
                <p className="text-xs text-[#E50914] font-mono font-extrabold uppercase tracking-widest mt-0.5">
                  Est. {ACADEMY_INFO.establishedYear} • Shotokan Federation
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Tabs & Detail View */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Tab Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#111111] p-1.5 rounded-xl border border-[#2A2A2A]">
              {(['mission', 'vision', 'purpose', 'recognition'] as const).map((tabKey) => {
                const isActive = activeTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    onClick={() => setActiveTab(tabKey)}
                    className={`py-3 px-3 rounded-lg text-xs font-mono font-extrabold uppercase tracking-wider transition-all cursor-pointer text-center ${
                      isActive
                        ? 'bg-[#E50914] text-white shadow-[0_0_15px_rgba(229,9,20,0.4)]'
                        : 'text-[#B3B3B3] hover:text-white hover:bg-[#181818]'
                    }`}
                  >
                    {tabKey}
                  </button>
                );
              })}
            </div>

            {/* Active Content Display Card */}
            <Card variant="surface" redAccentBorder hoverEffect className="p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#E50914]/20 border border-[#E50914]/40 flex items-center justify-center text-[#E50914]">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display-sports font-black text-white uppercase">
                      {current.title}
                    </h3>
                    <p className="text-[10px] font-mono text-[#E50914] uppercase tracking-widest font-extrabold">
                      {current.tag}
                    </p>
                  </div>
                </div>
                <Badge variant="outline">FSKAI STANDARD</Badge>
              </div>

              <p className="text-base text-[#B3B3B3] leading-relaxed">
                {current.description}
              </p>

              <div className="space-y-3 pt-2">
                {current.points.map((pt, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-white">
                    <div className="w-5 h-5 rounded-full bg-[#E50914]/20 text-[#E50914] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      ✓
                    </div>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};
