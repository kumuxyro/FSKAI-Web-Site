import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Calendar, Users, ArrowRight, ShieldCheck, Sparkles, Trophy, Award } from 'lucide-react';

export interface MembershipCategoryItem {
  id: string;
  title: string;
  categoryTag: string;
  ageGroup: string;
  trainingDays: string;
  description: string;
  image: string;
  badgeText: string;
}

interface MembershipCategoriesProps {
  onSelectCategory: (programId: string) => void;
}

export const MembershipCategories: React.FC<MembershipCategoriesProps> = ({ onSelectCategory }) => {
  const categories: MembershipCategoryItem[] = [
    {
      id: 'kids-program',
      title: 'Kids Program',
      categoryTag: 'Cadet Foundation',
      ageGroup: 'Ages 5 - 10 Years',
      trainingDays: 'Mon / Wed / Fri • 4:30 PM',
      description:
        'Building core focus, physical agility, self-discipline, and anti-bullying confidence in a positive, high-energy environment.',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
      badgeText: 'FOUNDATION',
    },
    {
      id: 'junior-program',
      title: 'Junior Program',
      categoryTag: 'Youth Development',
      ageGroup: 'Ages 11 - 16 Years',
      trainingDays: 'Tue / Thu / Sat • 5:30 PM',
      description:
        'Advanced Shotokan kata techniques, point kumite sparring, reaction drills, and youth leadership development.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
      badgeText: 'CADET ATHLETE',
    },
    {
      id: 'adult-program',
      title: 'Adult Program',
      categoryTag: 'Executive & Fitness',
      ageGroup: 'Ages 17+ Years',
      trainingDays: 'Mon / Wed / Fri • 7:00 PM',
      description:
        'High-intensity physical fitness, stress relief, traditional Shotokan bunkai combat, and belt progression.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
      badgeText: 'SENIOR DIVISION',
    },
    {
      id: 'womens-defence',
      title: "Women's Self Defence",
      categoryTag: 'Empowerment & Safety',
      ageGroup: 'All Ages (12+ Years)',
      trainingDays: 'Tue / Thu • 9:00 AM & 6:00 PM',
      description:
        'Specialized biomechanical strike defense, situational tactical awareness, escape physics, and confidence training.',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
      badgeText: 'DEFENCE & SAFETY',
    },
    {
      id: 'competition-team',
      title: 'Competition Team',
      categoryTag: 'Elite Tournament Squad',
      ageGroup: 'State & National Qualifiers',
      trainingDays: 'Daily High-Performance • 6:00 AM',
      description:
        'WKF rules competition preparation, electronic point sparring, mental fortitude, and championship conditioning.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
      badgeText: 'CHAMPIONSHIP SQUAD',
    },
    {
      id: 'instructor-training',
      title: 'Instructor Training',
      categoryTag: 'Sensei Certification',
      ageGroup: 'Black Belt 1st Dan & Above',
      trainingDays: 'Weekend Intensive Seminars',
      description:
        'Pedagogical methodology, tournament judging, safety biomechanics, and official FSKAI dojo branch accreditation.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
      badgeText: 'MASTER PATH',
    },
  ];

  return (
    <Section variant="primary" id="membership-categories" className="py-20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Structured Training Pathways"
          title="MEMBERSHIP CATEGORIES"
          subtitle="Select the specialized program tailored to your age, experience level, and martial arts aspirations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {categories.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Card
                variant="surface"
                redAccentBorder
                hoverEffect
                className="h-full flex flex-col justify-between overflow-hidden group border border-[#2A2A2A] relative"
              >
                {/* Card Header Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#050505]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover filter contrast-125 brightness-85 group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />

                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge variant="red">{item.badgeText}</Badge>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 bg-[#111111] flex-1 flex flex-col justify-between space-y-5 border-t border-[#2A2A2A]">
                  <div>
                    <span className="text-[10px] font-mono font-extrabold text-[#E50914] uppercase tracking-widest block mb-1">
                      {item.categoryTag}
                    </span>
                    <h3 className="text-2xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight mb-3">
                      {item.title}
                    </h3>

                    <p className="text-xs text-[#B3B3B3] leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Meta Placeholders */}
                    <div className="space-y-2 pt-3 border-t border-[#2A2A2A] text-xs font-mono">
                      <div className="flex items-center gap-2 text-white font-extrabold">
                        <Users className="w-3.5 h-3.5 text-[#E50914]" />
                        <span>Age Group:</span>
                        <span className="text-[#B3B3B3] font-normal">{item.ageGroup}</span>
                      </div>
                      <div className="flex items-center gap-2 text-white font-extrabold">
                        <Calendar className="w-3.5 h-3.5 text-[#E50914]" />
                        <span>Schedule:</span>
                        <span className="text-[#B3B3B3] font-normal">{item.trainingDays}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Action */}
                  <div className="pt-2">
                    <Button
                      variant="dark"
                      size="sm"
                      iconRight={<ArrowRight className="w-4 h-4 text-[#E50914]" />}
                      onClick={() => onSelectCategory(item.id)}
                      className="w-full justify-between"
                    >
                      Learn More & Apply
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
