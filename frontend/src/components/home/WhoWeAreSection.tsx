import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Shield, Target, Globe, Award, CheckCircle2 } from 'lucide-react';

export const WhoWeAreSection: React.FC = () => {
  return (
    <Section variant="secondary" id="who-we-are" hasGrid>
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="International Organization"
          title="WHO WE ARE"
          subtitle="Funakoshi Shotokan Karate Association International (FSKAI) is a globally recognized martial arts body committed to high-performance Shotokan Karate, international refereeing, and character elevation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-12">
          {/* Left Column: Cinematic Split Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-xl overflow-hidden border border-[#2A2A2A] shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000"
                alt="FSKAI International Athletes Training"
                className="w-full h-[520px] object-cover filter contrast-125 brightness-90 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#111111]/90 backdrop-blur-md border border-[#2A2A2A] rounded-lg">
                <Badge variant="red" className="mb-2">Official Heritage</Badge>
                <h4 className="text-xl font-display-sports font-extrabold text-white uppercase">
                  WKF & Shotokan Standard
                </h4>
                <p className="text-xs text-[#B3B3B3] mt-1">
                  Established under authentic Japanese Shotokan lineage with modern high-performance sports science.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Mission, Vision, International Standards Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Card 1: Mission */}
            <Card variant="surface" redAccentBorder hoverEffect className="p-6 sm:p-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-lg bg-[#E50914] flex items-center justify-center text-white shrink-0 shadow-[0_0_20px_rgba(229,9,20,0.4)]">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-2xl font-display-sports font-black text-white uppercase tracking-wide">
                      OUR MISSION
                    </h3>
                    <Badge variant="outline">CORE GOAL</Badge>
                  </div>
                  <p className="text-sm text-[#B3B3B3] leading-relaxed">
                    To cultivate world-class martial artists through unyielding physical discipline, technical precision, and moral fortitude. We prepare athletes for both podium success and lifelong leadership.
                  </p>
                </div>
              </div>
            </Card>

            {/* Card 2: Vision */}
            <Card variant="surface" redAccentBorder hoverEffect className="p-6 sm:p-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-lg bg-[#181818] border border-[#2A2A2A] flex items-center justify-center text-[#E50914] shrink-0">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-2xl font-display-sports font-black text-white uppercase tracking-wide">
                      OUR VISION
                    </h3>
                    <Badge variant="red">GLOBAL FOOTPRINT</Badge>
                  </div>
                  <p className="text-sm text-[#B3B3B3] leading-relaxed">
                    To serve as the premier international standard for Shotokan Karate instruction, hosting continental championships, certifying master instructors, and fostering international athletic unity.
                  </p>
                </div>
              </div>
            </Card>

            {/* Card 3: International Standards */}
            <Card variant="surface" redAccentBorder hoverEffect className="p-6 sm:p-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-lg bg-[#181818] border border-[#2A2A2A] flex items-center justify-center text-[#E50914] shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-2xl font-display-sports font-black text-white uppercase tracking-wide">
                      INTERNATIONAL STANDARDS
                    </h3>
                    <Badge variant="outline">WKF COMPLIANT</Badge>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                    <div className="flex items-center gap-2 text-xs text-white">
                      <CheckCircle2 className="w-4 h-4 text-[#E50914]" />
                      <span>Certified Dan Ranks</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white">
                      <CheckCircle2 className="w-4 h-4 text-[#E50914]" />
                      <span>WKF Tournament Rules</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white">
                      <CheckCircle2 className="w-4 h-4 text-[#E50914]" />
                      <span>Biomechanical Conditioning</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white">
                      <CheckCircle2 className="w-4 h-4 text-[#E50914]" />
                      <span>Elite Referee Certification</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};
