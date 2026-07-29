import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Globe, Award, Shield, Heart, Trophy, Users } from 'lucide-react';

export const WhyFSKAISection: React.FC = () => {
  const features = [
    {
      title: 'International Recognition',
      desc: 'Diplomas and black belt certifications recognized by continental karate federations and international martial arts organizations worldwide.',
      icon: Globe,
      badge: 'GLOBAL RANK',
    },
    {
      title: 'Certified Training',
      desc: 'Rigorous coaching led by WKF-credentialed instructors, certified referees, and master senseis trained directly under Sensei Sunil Gavaskar.',
      icon: Award,
      badge: 'WKF CREDENTIAL',
    },
    {
      title: 'Shotokan Excellence',
      desc: 'Preserving authentic Shotokan Karate-Do fundamentals — explosive kime, precise stance biomechanics, and realistic kata bunkai.',
      icon: Shield,
      badge: 'TRADITIONAL LINEAGE',
    },
    {
      title: 'Character Development',
      desc: 'Building mental fortitude, focus, respect, and emotional composure that translates directly into scholastic, professional, and personal life.',
      icon: Heart,
      badge: 'MENTAL TOUGHNESS',
    },
    {
      title: 'Tournament Preparation',
      desc: 'Dedicated high-performance squads preparing athletes for state, national, and international WKF point kumite and kata competitions.',
      icon: Trophy,
      badge: 'CHAMPIONSHIP SQUAD',
    },
    {
      title: 'Executive Leadership',
      desc: 'Fostering junior leadership, refereeing pathways, and dojo administration skills for senior athletes and black belt candidates.',
      icon: Users,
      badge: 'LEADERSHIP PATH',
    },
  ];

  return (
    <Section variant="secondary" id="why-fskai" hasGrid>
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="The FSKAI Advantage"
          title="WHY CHOOSE FSKAI"
          subtitle="Engineered for athletes, martial artists, and families who demand world-class standards, safety, and proven competitive excellence."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {features.map((feat, idx) => {
            const IconComp = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="h-full p-8 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-lg bg-[#181818] border border-[#2A2A2A] group-hover:bg-[#E50914] group-hover:text-white flex items-center justify-center text-[#E50914] transition-all duration-300 shadow-[0_0_15px_rgba(229,9,20,0.2)]">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <Badge variant="outline">{feat.badge}</Badge>
                    </div>

                    <h3 className="text-2xl font-display-sports font-black text-white uppercase mb-3 tracking-wide group-hover:text-[#E50914] transition-colors">
                      {feat.title}
                    </h3>

                    <p className="text-sm text-[#B3B3B3] leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
