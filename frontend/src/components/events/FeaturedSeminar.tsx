import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import {
  Calendar,
  MapPin,
  Users,
  Award,
  CheckCircle2,
  Clock,
  Send,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import { FEATURED_SEMINAR } from '../../constants/events';

interface FeaturedSeminarProps {
  onReserveSeatClick: () => void;
}

export const FeaturedSeminar: React.FC<FeaturedSeminarProps> = ({ onReserveSeatClick }) => {
  return (
    <Section variant="primary" id="featured-seminar-section" className="py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#E50914]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Spotlight Card Wrapper */}
        <div className="bg-[#111111] border border-[#2A2A2A] rounded-3xl overflow-hidden shadow-2xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Image Banner & Master Badge */}
            <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-[600px]">
              <img
                src={FEATURED_SEMINAR.instructorImage}
                alt={FEATURED_SEMINAR.instructor}
                className="w-full h-full object-cover filter contrast-125 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#111111]" />

              {/* Top Banner Tag */}
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                <Badge variant="red" size="md">
                  CINEMATIC SPOTLIGHT SEMINAR
                </Badge>
                <div className="px-3 py-1 rounded-md bg-[#050505]/80 backdrop-blur-md border border-[#2A2A2A] text-white font-mono font-bold text-xs">
                  {FEATURED_SEMINAR.seatsRemaining} Seats Remaining
                </div>
              </div>

              {/* Master Instructor Name Box */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#050505]/90 border border-[#2A2A2A] backdrop-blur-md">
                <h4 className="text-xl font-display-sports font-black text-white uppercase">
                  {FEATURED_SEMINAR.instructor}
                </h4>
                <p className="text-xs font-mono text-[#E50914] font-bold mt-1">
                  {FEATURED_SEMINAR.instructorTitle}
                </p>
              </div>
            </div>

            {/* Right Column: Seminar Breakdown */}
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-8">
              <div>
                {/* Eyebrow */}
                <div className="flex items-center gap-2 text-xs font-mono text-[#E50914] font-extrabold uppercase tracking-widest mb-3">
                  <Sparkles className="w-4 h-4 text-[#E50914]" />
                  <span>INTERNATIONAL SHOTOKAN TECHNICAL MASTERCLASS</span>
                </div>

                {/* Title */}
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display-sports font-black text-white uppercase leading-none tracking-tight mb-4">
                  {FEATURED_SEMINAR.title}
                </h2>

                <p className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed mb-6">
                  {FEATURED_SEMINAR.description}
                </p>

                {/* Key Meta */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#181818] border border-[#2A2A2A] text-xs font-mono mb-6">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#E50914] shrink-0" />
                    <div>
                      <span className="text-[#B3B3B3] text-[10px] block uppercase">Dates</span>
                      <span className="text-white font-bold">{FEATURED_SEMINAR.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-[#E50914] shrink-0" />
                    <div>
                      <span className="text-[#B3B3B3] text-[10px] block uppercase">Venue</span>
                      <span className="text-white font-bold">{FEATURED_SEMINAR.venue}</span>
                    </div>
                  </div>
                </div>

                {/* Key Topics Covered */}
                <div className="space-y-3 mb-8">
                  <h4 className="text-xs font-mono text-white font-extrabold uppercase tracking-wider flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#E50914]" />
                    <span>Key Intensive Topics Covered:</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {FEATURED_SEMINAR.keyTopics.map((topic, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#B3B3B3]">
                        <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Schedule Agenda Teaser */}
                <div className="border-t border-[#2A2A2A] pt-6 space-y-3">
                  <h4 className="text-xs font-mono text-[#E50914] font-extrabold uppercase tracking-wider flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#E50914]" />
                    <span>Condensed 3-Day Schedule Agenda:</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono">
                    {FEATURED_SEMINAR.schedule.map((item, idx) => (
                      <div key={idx} className="p-2 rounded-lg bg-[#080808] border border-[#2A2A2A]">
                        <span className="text-[#E50914] font-bold block">{item.time}</span>
                        <span className="text-white">{item.topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-[#2A2A2A] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs font-mono text-[#B3B3B3]">
                  <span>Registration Includes: </span>
                  <span className="text-white font-bold">Official SKIF Technical Diploma & Pass</span>
                </div>

                <Button
                  variant="primary"
                  size="xl"
                  iconRight={<Send className="w-5 h-5" />}
                  onClick={onReserveSeatClick}
                  className="w-full sm:w-auto shadow-[0_0_30px_rgba(229,9,20,0.5)]"
                >
                  Reserve Seminar Seat
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
