import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Calendar, MapPin, Trophy, Users, Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const EventHighlights: React.FC = () => {
  const eventTypes = [
    {
      id: 'eh1',
      type: 'STATE CHAMPIONSHIPS',
      title: 'Maharashtra & West Zone Karate Championship',
      count: '48 Divisions • 800+ Athletes',
      description: 'Grassroots competitive arena selecting top athletes for national squad training camps.',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 'eh2',
      type: 'NATIONAL CHAMPIONSHIPS',
      title: '30th All-India FSKAI National Shotokan Games',
      count: '28 States Represented',
      description: 'The premier national tournament featuring electronic scoring, kata bunkai, and team kumite.',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 'eh3',
      type: 'INTERNATIONAL CHAMPIONSHIPS',
      title: 'FSKAI Asian Open & WKF Referee Course',
      count: '15 Nations Participating',
      description: 'Continental meet uniting master instructors, national delegations, and international referees.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 'eh4',
      type: 'TECHNICAL SEMINARS',
      title: 'Master Class on Kata Bunkai & Biomechanics',
      count: 'Led by Sensei Sunil Gavaskar',
      description: 'Intense 3-day technical clinic refining kinetic chain power, stance alignment, and fight tactics.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    },
  ];

  return (
    <Section variant="secondary" id="event-highlights" hasGrid className="py-24">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Tournament Scope"
          title="EVENT HIGHLIGHTS"
          subtitle="A comprehensive ecosystem of sanctioned state, national, international, and technical master events."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {eventTypes.map((item, idx) => (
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
                    <Badge variant="red">{item.type}</Badge>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-xs font-mono text-[#E50914] font-extrabold uppercase">
                    {item.count}
                  </div>
                </div>

                <div className="p-8 flex flex-col justify-between flex-1 space-y-4">
                  <div>
                    <h3 className="text-2xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight mb-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#B3B3B3] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#2A2A2A] flex items-center justify-between">
                    <Link to="/gallery">
                      <Button variant="dark" size="sm" iconRight={<ArrowRight className="w-4 h-4 text-[#E50914]" />}>
                        View Media Gallery
                      </Button>
                    </Link>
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
