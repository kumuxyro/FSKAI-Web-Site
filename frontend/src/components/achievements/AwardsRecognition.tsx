import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Award, ShieldCheck, Globe, Medal, Sparkles, Building2 } from 'lucide-react';

export const AwardsRecognition: React.FC = () => {
  const awards = [
    {
      id: 'a1',
      title: 'Lifetime Martial Arts Leadership Award',
      organization: 'Asian Karate Federation (AKF)',
      year: '2023',
      badge: 'AKF CONTINENTAL HONOR',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
      description:
        'Conferred upon Founder Sensei Sunil Gavaskar for over 30 years of selfless dedication, referee development, and propagating authentic Shotokan Karate.',
    },
    {
      id: 'a2',
      title: 'Best Managed Sports Federation Trophy',
      organization: 'Ministry of Youth Affairs & Sports',
      year: '2022',
      badge: 'GOVERNMENT RECOGNITION',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
      description:
        'Recognized for exceptional governance, transparent belt grading records, anti-doping compliance, and grassroots youth athlete development.',
    },
    {
      id: 'a3',
      title: 'Outstanding Technical Excellence Citation',
      organization: 'World Karate Federation (WKF) Panel',
      year: '2021',
      badge: 'WKF GLOBAL STANDARDS',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
      description:
        'Awarded to FSKAI Technical Committee for maintaining pristine kata standards and biomechanical safety in competition conditioning.',
    },
    {
      id: 'a4',
      title: 'International Referee Panel Accreditation',
      organization: 'Global WKF Referee Commission',
      year: '2024',
      badge: 'OFFICIAL CERTIFICATION',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
      description:
        '12 senior FSKAI black belt senseis awarded Class-A International Referee & Judge licenses for WKF World Championships.',
    },
  ];

  return (
    <Section variant="primary" id="awards-recognition" className="py-24">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Institutional Honors"
          title="AWARDS & RECOGNITION"
          subtitle="Official citations, institutional trophies, and international honors bestowed upon FSKAI by global sports bodies."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {awards.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card
                variant="glass"
                hoverEffect
                className="h-full p-8 flex flex-col justify-between group border border-[#2A2A2A] hover:border-[#E50914] transition-all relative overflow-hidden"
              >
                {/* Red Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#E50914] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5 relative aspect-square rounded-xl overflow-hidden border border-[#2A2A2A]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover filter contrast-125 brightness-85 group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                    <div className="absolute top-3 left-3">
                      <Badge variant="red">{item.year}</Badge>
                    </div>
                  </div>

                  <div className="sm:col-span-7 space-y-3">
                    <Badge variant="outline" className="text-[10px]">{item.badge}</Badge>

                    <h3 className="text-2xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-2 text-xs font-mono text-[#E50914] font-extrabold uppercase">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{item.organization}</span>
                    </div>

                    <p className="text-xs text-[#B3B3B3] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#2A2A2A] flex items-center justify-between text-[10px] font-mono text-[#B3B3B3]">
                  <span>OFFICIAL REGISTERED HONOR</span>
                  <Award className="w-4 h-4 text-[#E50914]" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
