import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Award, ShieldCheck, Flame, Globe, CheckCircle2 } from 'lucide-react';
import { ACADEMY_INFO } from '../../constants/academy';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

export const MasterBio: React.FC = () => {
  const { getSlotImage } = useSiteMedia();
  const bioMedia = getSlotImage(
    'sensei_biography_portrait',
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
    'Sensei Sunil Gavaskar Master Portrait'
  );
  const highlights = [
    { title: 'Founding President', desc: 'Established FSKAI to unite traditional Shotokan discipline with WKF elite sports competition.' },
    { title: '5th Dan Black Belt', desc: 'Certified master ranking recognized by international martial arts federations.' },
    { title: 'WKF Referee Accreditation', desc: 'Licensed international referee overseeing continental championships and grand prix finals.' },
    { title: 'Master Instructor', desc: 'Over 35 years of active coaching experience, producing over 1,000 Dan ranks worldwide.' },
  ];

  return (
    <Section variant="secondary" id="master-bio" hasGrid>
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Martial Documentary"
          title="THE BIOGRAPHY"
          subtitle="From early Japan Shotokan lineage to global sports leadership — the life story of Sensei Sunil Gavaskar."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-12">
          {/* Left Column: Large Portrait Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#2A2A2A] shadow-2xl group">
              <img
                src={bioMedia.url}
                alt={bioMedia.alt}
                loading="lazy"
                className="w-full h-[600px] object-cover filter contrast-125 brightness-90 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#111111]/90 backdrop-blur-md border border-[#2A2A2A] rounded-xl shadow-2xl">
                <Badge variant="red" className="mb-2">OFFICIAL PROFILE</Badge>
                <h3 className="text-2xl font-display-sports font-black text-white uppercase">
                  {ACADEMY_INFO.masterName}
                </h3>
                <p className="text-xs text-[#E50914] font-mono font-extrabold uppercase tracking-widest mt-0.5">
                  Chief Instructor & FSKAI Founder
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Professional Biography & Timeline Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E50914] uppercase tracking-widest bg-[#181818] px-3 py-1 rounded border border-[#2A2A2A]">
                <Flame className="w-4 h-4 fill-current animate-pulse" />
                <span>35+ Years of Dedicated Mastery</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-display-sports font-black text-white uppercase leading-tight">
                Architect of Modern Shotokan Champions
              </h3>

              <p className="text-base text-[#B3B3B3] leading-relaxed">
                Sensei Sunil Gavaskar began his martial journey over three decades ago under the strict guidance of traditional Japanese Shotokan masters. Driven by an uncompromising pursuit of physical precision, stance dynamics, and mental clarity, Sensei established himself as an elite competitor before transitioning into international instruction.
              </p>

              <p className="text-base text-[#B3B3B3] leading-relaxed">
                As Founder and International President of the Funakoshi Shotokan Karate Association International (FSKAI), Sensei Gavaskar has standardized high-performance Kumite tactics, authentic Kata bunkai, and certified referee training across Asia and international member federations.
              </p>
            </div>

            {/* Timeline Summary Points Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#2A2A2A]">
              {highlights.map((item, idx) => (
                <Card
                  key={item.title}
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="p-5 flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded bg-[#E50914] text-white flex items-center justify-center shrink-0 font-bold text-sm shadow-[0_0_15px_rgba(229,9,20,0.4)]">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-lg font-display-sports font-black text-white uppercase mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#B3B3B3] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};
