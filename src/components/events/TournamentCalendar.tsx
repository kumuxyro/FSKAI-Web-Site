import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Badge } from '../common/Badge';
import { Calendar, Clock, MapPin, Tag, ChevronRight, Award, Sparkles } from 'lucide-react';
import { CALENDAR_EVENTS, CalendarEvent } from '../../constants/events';

export const TournamentCalendar: React.FC<{
  onSelectCalendarEvent?: (event: CalendarEvent) => void;
}> = ({ onSelectCalendarEvent }) => {
  const [activeMonthFilter, setActiveMonthFilter] = useState<string>('ALL');

  const months = ['ALL', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const filteredEvents = CALENDAR_EVENTS.filter((evt) => {
    if (activeMonthFilter === 'ALL') return true;
    return evt.month === activeMonthFilter;
  });

  return (
    <Section variant="dark" id="tournament-calendar-section" className="py-20 border-t border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="2026 Official Fixture Grid"
          title="TOURNAMENT CALENDAR"
          subtitle="Monthly breakdown of all official national meets, regional clinics, Dan examinations, and international seminars."
        />

        {/* Month Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8 mb-12">
          {months.map((m) => (
            <button
              key={m}
              onClick={() => setActiveMonthFilter(m)}
              className={`px-5 py-2 rounded-xl text-xs font-mono font-extrabold uppercase transition-all cursor-pointer ${
                activeMonthFilter === m
                  ? 'bg-[#E50914] text-white shadow-[0_0_20px_rgba(229,9,20,0.5)] scale-105'
                  : 'bg-[#111111] text-[#B3B3B3] hover:text-white border border-[#2A2A2A] hover:border-[#E50914]'
              }`}
            >
              {m === 'ALL' ? 'Full Season 2026' : `${m} 2026`}
            </button>
          ))}
        </div>

        {/* Calendar Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-[#111111] border border-[#2A2A2A] rounded-2xl p-6 hover:border-[#E50914] transition-all duration-300 flex flex-col justify-between group shadow-xl relative overflow-hidden"
            >
              {/* Top Month/Day Badge Block */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#E50914]/15 border border-[#E50914]/40 flex flex-col items-center justify-center font-display-sports text-center p-1">
                    <span className="text-[10px] font-mono font-black text-[#E50914] uppercase leading-none">
                      {item.month}
                    </span>
                    <span className="text-xl font-black text-white leading-none mt-1">
                      {item.day}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-[#E50914] font-bold uppercase tracking-wider block">
                      {item.type}
                    </span>
                    <Badge variant="dark" size="sm" className="mt-1">
                      {item.badge}
                    </Badge>
                  </div>
                </div>

                <Sparkles className="w-4 h-4 text-[#E50914]/60 group-hover:text-[#E50914] transition-colors" />
              </div>

              {/* Title & Schedule */}
              <div className="space-y-3 mb-6">
                <h4 className="text-lg font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight">
                  {item.title}
                </h4>

                <div className="space-y-1.5 text-xs font-mono text-[#B3B3B3]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#E50914]" />
                    <span>{item.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() =>
                  onSelectCalendarEvent &&
                  onSelectCalendarEvent(item)
                }
                className="w-full py-2.5 px-4 rounded-xl bg-[#181818] border border-[#2A2A2A] text-white hover:bg-[#E50914] hover:border-[#E50914] text-xs font-mono font-bold transition-all flex items-center justify-between cursor-pointer group-hover:shadow-[0_0_15px_rgba(229,9,20,0.3)]"
              >
                <span>View Event Details</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
