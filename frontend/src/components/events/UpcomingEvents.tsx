import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import {
  Calendar,
  MapPin,
  Clock,
  UserCheck,
  Send,
  Award,
  Sparkles,
  Users,
  Trophy,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { UpcomingEvent } from '../../constants/events';

interface UpcomingEventsProps {
  events: UpcomingEvent[];
  isLoadingSkeleton?: boolean;
  onSelectEvent: (event: UpcomingEvent) => void;
}

// Live Countdown Helper Hook
const useCountdown = (targetIso: string) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const targetDate = new Date(targetIso).getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetIso]);

  return timeLeft;
};

// Sub-component for individual Event Countdown Display
const CountdownBox: React.FC<{ targetIso: string }> = ({ targetIso }) => {
  const { days, hours, minutes, seconds } = useCountdown(targetIso);

  return (
    <div className="flex items-center gap-2 p-3 rounded-xl bg-[#080808] border border-[#2A2A2A] font-mono text-center">
      <div className="flex-1">
        <span className="text-lg font-display-sports font-black text-white block leading-none">
          {String(days).padStart(2, '0')}
        </span>
        <span className="text-[9px] text-[#B3B3B3] uppercase block mt-1">Days</span>
      </div>
      <span className="text-[#E50914] font-black text-sm">:</span>
      <div className="flex-1">
        <span className="text-lg font-display-sports font-black text-white block leading-none">
          {String(hours).padStart(2, '0')}
        </span>
        <span className="text-[9px] text-[#B3B3B3] uppercase block mt-1">Hrs</span>
      </div>
      <span className="text-[#E50914] font-black text-sm">:</span>
      <div className="flex-1">
        <span className="text-lg font-display-sports font-black text-white block leading-none">
          {String(minutes).padStart(2, '0')}
        </span>
        <span className="text-[9px] text-[#B3B3B3] uppercase block mt-1">Min</span>
      </div>
      <span className="text-[#E50914] font-black text-sm">:</span>
      <div className="flex-1">
        <span className="text-lg font-display-sports font-black text-white block leading-none text-[#E50914]">
          {String(seconds).padStart(2, '0')}
        </span>
        <span className="text-[9px] text-[#B3B3B3] uppercase block mt-1">Sec</span>
      </div>
    </div>
  );
};

export const UpcomingEvents: React.FC<UpcomingEventsProps> = ({
  events,
  isLoadingSkeleton = false,
  onSelectEvent,
}) => {
  return (
    <Section variant="primary" id="upcoming-events-section" className="py-20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Sanctioned Championships & Seminars"
          title="UPCOMING EVENTS"
          subtitle="Explore official international Shotokan competitions, master seminars, high-altitude training camps, and Dan rank examinations."
        />

        {/* Skeleton Loading State */}
        {isLoadingSkeleton ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
            {[1, 2, 3, 4].map((num) => (
              <div
                key={num}
                className="bg-[#111111] border border-[#2A2A2A] rounded-2xl p-6 space-y-4 animate-pulse"
              >
                <div className="w-full h-56 bg-[#1A1A1A] rounded-xl" />
                <div className="h-4 bg-[#202020] rounded w-1/3" />
                <div className="h-7 bg-[#252525] rounded w-3/4" />
                <div className="h-4 bg-[#1E1E1E] rounded w-1/2" />
                <div className="h-12 bg-[#1A1A1A] rounded-xl" />
              </div>
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="mt-12 p-12 text-center bg-[#111111] border border-[#2A2A2A] rounded-2xl space-y-4">
            <Sparkles className="w-8 h-8 text-[#E50914] mx-auto" />
            <h3 className="text-xl font-display-sports font-black text-white uppercase">
              NO EVENTS MATCHED YOUR FILTER
            </h3>
            <p className="text-xs text-[#B3B3B3] font-mono">
              Try clearing search terms or selecting &quot;All Categories&quot; to view all upcoming fixtures.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
            {events.map((evt, idx) => (
              <motion.div
                key={evt.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Card
                  variant="surface"
                  redAccentBorder={evt.isFeatured}
                  hoverEffect
                  className="h-full flex flex-col justify-between overflow-hidden border border-[#2A2A2A] group relative bg-[#111111]"
                >
                  {/* Top Image Banner */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#050505]">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover filter contrast-125 brightness-85 group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-center gap-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="red">{evt.level}</Badge>
                        <Badge variant="dark">{evt.category}</Badge>
                      </div>

                      <span className="px-3 py-1 rounded-full bg-[#E50914] text-white font-mono font-black text-[10px] uppercase shadow-lg animate-pulse">
                        {evt.registrationStatus}
                      </span>
                    </div>

                    {/* Spots Left Overlay Badge */}
                    <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#050505]/90 border border-[#2A2A2A] backdrop-blur-md text-xs font-mono text-white font-bold">
                      <Users className="w-3.5 h-3.5 text-[#E50914]" />
                      <span>{evt.spotsLeft} Spots Left</span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      {/* Date & Location Header */}
                      <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#E50914] font-extrabold mb-3">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          <span>{evt.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[#B3B3B3] font-normal">
                          <MapPin className="w-4 h-4 text-[#E50914]" />
                          <span>{evt.city}</span>
                        </div>
                      </div>

                      {/* Event Title */}
                      <h3 className="text-2xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight mb-3">
                        {evt.title}
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-[#B3B3B3] leading-relaxed mb-4">
                        {evt.description}
                      </p>

                      {/* Chief Instructor & Fee Meta */}
                      <div className="p-3 rounded-xl bg-[#181818] border border-[#2A2A2A] text-xs font-mono space-y-1.5 mb-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[#B3B3B3]">Chief Faculty:</span>
                          <span className="text-white font-bold">{evt.chiefInstructor}</span>
                        </div>
                        <div className="flex items-center justify-between border-t border-[#2A2A2A] pt-1.5">
                          <span className="text-[#B3B3B3]">Registration Fee:</span>
                          <span className="text-[#E50914] font-extrabold">{evt.fee}</span>
                        </div>
                      </div>

                      {/* Live Countdown Clock */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono text-[#B3B3B3] uppercase font-bold block">
                          EVENT COUNTDOWN:
                        </span>
                        <CountdownBox targetIso={evt.countdownTarget} />
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="pt-2">
                      <Button
                        variant="primary"
                        size="md"
                        iconRight={<ArrowRight className="w-4 h-4" />}
                        onClick={() => onSelectEvent(evt)}
                        className="w-full justify-between shadow-[0_0_20px_rgba(229,9,20,0.4)]"
                      >
                        Register For Event
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
};
