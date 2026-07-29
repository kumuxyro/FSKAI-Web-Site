import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HeartHandshake,
  Eye,
  Users,
  Sparkles,
  Clock,
  Award,
  ChevronDown,
  CheckCircle2,
  ShieldAlert
} from 'lucide-react';
import { ETIQUETTE_CARDS } from '../../data/knowledgeData';
import { EtiquetteCard } from '../../types/knowledge';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';

export const DojoEtiquette: React.FC = () => {
  const [expandedCardId, setExpandedCardId] = useState<string | null>(ETIQUETTE_CARDS[0].id);

  const toggleExpand = (id: string) => {
    setExpandedCardId((prev) => (prev === id ? null : id));
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartHandshake': return <HeartHandshake className="w-5 h-5 text-[#E50914]" />;
      case 'Eye': return <Eye className="w-5 h-5 text-[#E50914]" />;
      case 'Users': return <Users className="w-5 h-5 text-[#E50914]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#E50914]" />;
      case 'Clock': return <Clock className="w-5 h-5 text-[#E50914]" />;
      case 'Award': return <Award className="w-5 h-5 text-[#E50914]" />;
      default: return <HeartHandshake className="w-5 h-5 text-[#E50914]" />;
    }
  };

  return (
    <Section id="etiquette" variant="primary">
      <SectionTitle
        eyebrow="Sacred Dojo Rules"
        title="Dojo Etiquette (Reiho)"
        subtitle="In Karate-Do, respect is not optional. Reiho builds mutual trust, safety, and humility across every FSKAI training center."
        badge="Reiho Protocols"
      />

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ETIQUETTE_CARDS.map((card, index) => {
          const isExpanded = expandedCardId === card.id;

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`bg-[#141416] border rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between ${
                isExpanded
                  ? 'border-[#E50914] shadow-[0_0_25px_rgba(229,9,20,0.25)] bg-[#19191D]'
                  : 'border-[#2A2A2A] hover:border-[#E50914]/50'
              }`}
            >
              <div className="space-y-4">
                {/* Header: Icon & Japanese Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#1F1F24] border border-[#2A2A2A] flex items-center justify-center">
                    {getIcon(card.iconName)}
                  </div>
                  <span className="text-xs font-sans font-black text-[#E50914] bg-[#E50914]/10 border border-[#E50914]/30 px-3 py-1 rounded-full uppercase tracking-wider">
                    {card.japaneseTitle}
                  </span>
                </div>

                {/* Title & Short Description */}
                <div>
                  <h3 className="font-display-sports font-extrabold text-xl text-[#FFFFFF] uppercase tracking-wide">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#B3B3B3] font-sans leading-relaxed mt-2">
                    {card.shortDesc}
                  </p>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-3 pt-3 border-t border-[#2A2A2E] overflow-hidden"
                    >
                      <div className="text-[11px] font-sans font-extrabold uppercase tracking-widest text-[#E50914] flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mandatory Dojo Conduct</span>
                      </div>
                      <ul className="space-y-2">
                        {card.detailedRules.map((rule, rIdx) => (
                          <li key={rIdx} className="text-xs text-[#CCCCCC] font-sans flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] shrink-0 mt-1.5" />
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="p-3 rounded-lg bg-[#0D0D0E] border border-[#2A2A2E] text-[11px] text-[#A0A0A0] italic">
                        <strong className="text-[#FFFFFF] not-italic">Significance: </strong>
                        {card.dojoSignificance}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Toggle Accordion Button */}
              <button
                onClick={() => toggleExpand(card.id)}
                className="mt-6 pt-3 border-t border-[#2A2A2A] w-full flex items-center justify-between text-xs font-sans font-bold uppercase tracking-wider text-[#B3B3B3] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <span>{isExpanded ? 'Hide Protocol Rules' : 'View Protocol Rules'}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#E50914] transition-transform duration-300 ${
                    isExpanded ? 'rotate-180' : 'rotate-0'
                  }`}
                />
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Summary Banner */}
      <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#141416] via-[#1A1A1E] to-[#141416] border border-[#E50914]/30 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#E50914] flex items-center justify-center text-white shrink-0 shadow-[0_0_20px_rgba(229,9,20,0.5)]">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display-sports font-black text-lg text-[#FFFFFF] uppercase tracking-wide">
              Universal FSKAI Dojo Oath
            </h4>
            <p className="text-xs sm:text-sm text-[#B3B3B3] font-sans mt-0.5">
              "We train to harden our body, fortify our spirit, and honor our Sensei. We shall not use karate for unjust violence."
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};
