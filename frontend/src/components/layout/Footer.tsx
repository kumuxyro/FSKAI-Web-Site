import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ACADEMY_INFO, NAV_LINKS, PROGRAMS_LIST, TRIBUTE_COPY } from '../../constants/academy';
import { MapPin, Phone, Mail, Clock, Instagram, Youtube, Facebook, Linkedin } from 'lucide-react';
import { Container } from '../common/Container';
import { FskaiLogo } from '../common/FskaiLogo';
import { useAdminCMS } from '../../contexts/AdminCMSContext';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { siteSettings } = useAdminCMS();

  return (
    <footer className="bg-[#050505] border-t border-[#2A2A2A] pt-16 pb-8 text-[#B3B3B3] relative overflow-hidden">
      {/* Background Subtle Red Gradient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#E50914]/5 rounded-full blur-3xl pointer-events-none" />

      <Container size="default">
        {/* Top Tribute Banner */}
        <div className="mb-16 bg-[#111111] border border-[#2A2A2A] rounded-lg p-6 sm:p-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-2 h-full bg-[#E50914]" />
          <div className="max-w-4xl mx-auto text-center sm:text-left flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <FskaiLogo size="lg" showGlow={true} />
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#E50914] font-extrabold">
                International Leadership & Tribute
              </span>
              <h3 className="text-xl sm:text-2xl font-display-sports font-black text-[#FFFFFF] mt-1 mb-2 uppercase tracking-wide">
                Dedicated to {siteSettings.chiefInstructor || 'Sensei Sunil Gavaskar'}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#B3B3B3]">
                {TRIBUTE_COPY.masterDedicationText}
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Multi-column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-[#2A2A2A]">
          {/* Column 1: Brand & Legacy */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <FskaiLogo size="sm" />
              <span className="font-display-sports font-black text-xl text-[#FFFFFF] uppercase tracking-wider">
                {ACADEMY_INFO.shortName}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#737373]">
              {siteSettings.associationName || 'Funakoshi Shotokan Karate Association International'}. High performance competitive martial arts standards, mental toughness, and physical mastery.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={siteSettings.instagramUrl || "https://instagram.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-md bg-[#181818] border border-[#2A2A2A] flex items-center justify-center text-[#B3B3B3] hover:text-[#FFFFFF] hover:border-[#E50914] hover:bg-[#E50914] transition-all cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteSettings.youtubeUrl || "https://youtube.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-md bg-[#181818] border border-[#2A2A2A] flex items-center justify-center text-[#B3B3B3] hover:text-[#FFFFFF] hover:border-[#E50914] hover:bg-[#E50914] transition-all cursor-pointer"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={siteSettings.facebookUrl || "https://facebook.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-md bg-[#181818] border border-[#2A2A2A] flex items-center justify-center text-[#B3B3B3] hover:text-[#FFFFFF] hover:border-[#E50914] hover:bg-[#E50914] transition-all cursor-pointer"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-md bg-[#181818] border border-[#2A2A2A] flex items-center justify-center text-[#B3B3B3] hover:text-[#FFFFFF] hover:border-[#E50914] hover:bg-[#E50914] transition-all cursor-pointer"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#FFFFFF] font-extrabold mb-4 border-l-2 border-[#E50914] pl-2.5">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-[#E50914] transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-[#E50914] font-bold text-xs">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Training Curricula */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#FFFFFF] font-extrabold mb-4 border-l-2 border-[#E50914] pl-2.5">
              Training Divisions
            </h4>
            <ul className="space-y-2.5 text-xs">
              {PROGRAMS_LIST.map((prog) => (
                <li key={prog.id} className="group">
                  <Link to="/programs" className="block hover:text-[#E50914] transition-colors">
                    <span className="text-[#FFFFFF] font-bold block group-hover:text-[#E50914]">
                      {prog.title}
                    </span>
                    <span className="text-[10px] text-[#737373]">{prog.schedule}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Dojo Location & Contact */}
          <div className="space-y-3 text-xs">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#FFFFFF] font-extrabold mb-4 border-l-2 border-[#E50914] pl-2.5">
              High Performance Center
            </h4>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
              <span>{siteSettings.mainAddress || `${ACADEMY_INFO.address}, ${ACADEMY_INFO.cityState}`}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#E50914] shrink-0" />
              <span>{siteSettings.contactPhone || ACADEMY_INFO.contactPhone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#E50914] shrink-0" />
              <span>{siteSettings.contactEmail || ACADEMY_INFO.contactEmail}</span>
            </div>
            <div className="flex items-start gap-2.5 pt-1">
              <Clock className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
              <div>
                <span className="block text-[#FFFFFF] font-bold">Training Hours</span>
                <span className="text-[11px] text-[#737373]">Mon - Sun: 6:00 AM - 9:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Admin Link */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#737373] gap-4">
          <p className="text-center sm:text-left">{siteSettings.copyrightText || `© ${currentYear} ${siteSettings.associationName || ACADEMY_INFO.fullName}. All Rights Reserved.`}</p>
          <Link
            to="/admin/dashboard"
            className="px-2.5 py-1.5 bg-[#141416] hover:bg-[#E50914] text-zinc-400 hover:text-white rounded border border-white/10 text-[10px] font-bold uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          >
            Admin CMS Portal
          </Link>
        </div>

        {/* Global Signature Footer */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="pt-6 mt-6 border-t border-[#1F1F1F] flex items-center justify-center text-xs sm:text-sm tracking-[0.25em] font-medium text-center uppercase"
        >
          <span className="text-[#E50914] font-medium">KUMAR</span>
          <span className="mx-2.5 text-[#52525B]">•</span>
          <span className="text-[#B3B3B3] font-medium">Beyond Code</span>
        </motion.div>
      </Container>
    </footer>
  );
};
