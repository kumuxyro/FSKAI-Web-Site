import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Calendar, MapPin, ArrowRight, Trophy, Flame, Shield, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutEvents: React.FC = () => {
  const eventCategories = [
    {
      id: 'e1',
      title: 'FSKAI National Karate Championship',
      category: 'TOURNAMENT',
      date: 'OCTOBER 24-26, 2026',
      location: 'National Indoor Stadium, Mumbai',
      description: 'Annual gathering of state champions competing across 48 Kumite & Kata divisions under WKF electronic scoring systems.',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 'e2',
      title: 'International Masters Technical Seminar',
      category: 'SEMINAR',
      date: 'DECEMBER 12-14, 2026',
      location: 'FSKAI High Performance Center',
      description: 'Masterclass on advanced Shotokan Kata Bunkai and biomechanical kinetic transfer led by Sensei Sunil Gavaskar.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 'e3',
      title: 'High-Altitude Cadet Conditioning Camp',
      category: 'CAMP',
      date: 'MAY 10-18, 2027',
      location: 'Sports Training Center, Manali',
      description: 'Intense 8-day athletic retreat focusing on VO2 max endurance, beach kata drills, mental fortitude, and team bonding.',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 'e4',
      title: 'Asian Shotokan Cup & Referee Course',
      category: 'INTERNATIONAL EVENT',
      date: 'AUGUST 05-09, 2027',
      location: 'International Arena, Dubai, UAE',
      description: 'Continental championship uniting member federations from 15 nations, alongside WKF referee accreditation exams.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    },
  ];

  return (
    <Section variant="primary" id="events">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Championship Calendar"
          title="EVENTS & CHAMPIONSHIPS"
          subtitle="Sanctioned tournaments, high-performance master clinics, referee courses, and summer athletic camps."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {eventCategories.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card
                variant="surface"
                redAccentBorder
                hoverEffect
                className="h-full flex flex-col justify-between overflow-hidden group border border-[#2A2A2A]"
              >
                <div className="relative aspect-video overflow-hidden border-b border-[#2A2A2A]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover filter contrast-125 brightness-85 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />

                  <div className="absolute top-4 left-4">
                    <Badge variant="red">{item.category}</Badge>
                  </div>
                </div>

                <div className="p-8 flex flex-col justify-between flex-1 space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#E50914] mb-2 font-extrabold uppercase">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                      <span className="flex items-center gap-1.5 text-[#B3B3B3]">
                        <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="text-2xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight mb-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#B3B3B3] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#2A2A2A] flex items-center justify-between">
                    <Link to="/achievements">
                      <Button variant="dark" size="sm" iconRight={<ArrowRight className="w-4 h-4 text-[#E50914]" />}>
                        Learn More
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Gallery Preview Button CTA */}
        <div className="text-center mt-12">
          <Link to="/gallery">
            <Button variant="primary" size="lg" iconRight={<ArrowRight className="w-4 h-4" />}>
              Explore Championship Media Gallery
            </Button>
          </Link>
        </div>
      </div>
    </Section>
  );
};
