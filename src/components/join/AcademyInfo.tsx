import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldAlert,
  MessageCircle,
  Instagram,
  Youtube,
  Facebook,
  Twitter,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { ACADEMY_INFO } from '../../constants/academy';

export const AcademyInfo: React.FC = () => {
  const contactCards = [
    {
      id: 'address',
      title: 'INTERNATIONAL HEADQUARTERS',
      value: `${ACADEMY_INFO.address}, ${ACADEMY_INFO.cityState}`,
      subtitle: 'Official Dojo & High Performance Training Facility',
      icon: MapPin,
      badge: 'MAIN CAMPUS',
    },
    {
      id: 'phone',
      title: 'ASSOCIATION HOTLINE',
      value: ACADEMY_INFO.contactPhone,
      subtitle: '+91 22 8765 4321 (Dojo Reception Desk)',
      icon: Phone,
      badge: 'PHONE ENQUIRIES',
    },
    {
      id: 'email',
      title: 'OFFICIAL EMAIL ARCHIVE',
      value: ACADEMY_INFO.contactEmail,
      subtitle: 'admissions@fskai-karate.com (International Desk)',
      icon: Mail,
      badge: 'EMAIL SUPPORT',
    },
    {
      id: 'hours',
      title: 'OPERATIONAL TIMINGS',
      value: 'Mon - Sat: 06:00 AM - 09:00 PM',
      subtitle: 'Sunday: Special Seminars & Black Belt Dan Grading (08:00 AM - 01:00 PM)',
      icon: Clock,
      badge: 'DOJO SCHEDULE',
    },
    {
      id: 'emergency',
      title: 'EMERGENCY MARTIAL DUTY',
      value: '+91 98765 00000',
      subtitle: '24/7 Sanctioned Event & Tournament Support Officer',
      icon: ShieldAlert,
      badge: '24/7 HOTLINE',
    },
    {
      id: 'whatsapp',
      title: 'WHATSAPP QUICK HELP',
      value: '+91 98765 43210',
      subtitle: 'Instant trial pass confirmation & fee structure download',
      icon: MessageCircle,
      badge: 'INSTANT CHAT',
    },
  ];

  const socialPlatforms = [
    { name: 'Instagram', handle: '@fskai_official', icon: Instagram, href: 'https://instagram.com' },
    { name: 'YouTube', handle: 'FSKAI Karate Channel', icon: Youtube, href: 'https://youtube.com' },
    { name: 'Facebook', handle: 'Funakoshi Shotokan FSKAI', icon: Facebook, href: 'https://facebook.com' },
    { name: 'Twitter / X', handle: '@fskai_karate', icon: Twitter, href: 'https://twitter.com' },
  ];

  return (
    <Section variant="secondary" id="academy-info-section" hasGrid className="py-20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Direct Association Desk"
          title="ACADEMY INFORMATION"
          subtitle="Reach out to official association representatives, inquire about club affiliation, or visit headquarters."
        />

        {/* 6 Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {contactCards.map((card, idx) => {
            const IconComp = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Card
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="p-8 h-full flex flex-col justify-between border border-[#2A2A2A] relative group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#181818] border border-[#2A2A2A] group-hover:bg-[#E50914] group-hover:text-white flex items-center justify-center text-[#E50914] transition-all duration-300 shadow-[0_0_20px_rgba(229,9,20,0.3)]">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <Badge variant="red">{card.badge}</Badge>
                    </div>

                    <h3 className="text-sm font-mono font-extrabold text-[#E50914] uppercase tracking-wider mb-2">
                      {card.title}
                    </h3>

                    <p className="text-lg font-display-sports font-black text-white leading-snug group-hover:text-[#E50914] transition-colors mb-2">
                      {card.value}
                    </p>

                    <p className="text-xs text-[#B3B3B3] leading-relaxed">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#2A2A2A] flex items-center justify-between text-[10px] font-mono text-[#B3B3B3]">
                    <span>FSKAI OFFICIAL CONTACT</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Social Media Row */}
        <div className="mt-16 bg-[#111111] border border-[#2A2A2A] rounded-2xl p-8 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-[#2A2A2A] pb-6">
            <div>
              <span className="text-xs font-mono font-extrabold text-[#E50914] uppercase tracking-wider block mb-1">
                CONNECTED NETWORK
              </span>
              <h3 className="text-2xl font-display-sports font-black text-white uppercase">
                OFFICIAL SOCIAL MEDIA PORTALS
              </h3>
            </div>
            <span className="text-xs font-mono text-[#B3B3B3]">
              Follow @fskai_official for daily tournament highlights & live streams
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {socialPlatforms.map((soc) => {
              const IconComp = soc.icon;
              return (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-[#181818] border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#202020] transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#111111] border border-[#2A2A2A] group-hover:border-[#E50914] flex items-center justify-center text-[#E50914]">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-extrabold text-white block">
                        {soc.name}
                      </span>
                      <span className="text-[10px] font-mono text-[#B3B3B3]">
                        {soc.handle}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#B3B3B3] group-hover:text-[#E50914] transition-colors" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
};
