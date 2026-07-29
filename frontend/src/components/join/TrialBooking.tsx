import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Calendar, Clock, CheckCircle2, Sparkles, User, ShieldAlert, Award, ChevronLeft, ChevronRight } from 'lucide-react';

export const TrialBooking: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState('Cadet Foundation (Ages 5-10)');
  const [selectedDate, setSelectedDate] = useState('2026-08-05');
  const [selectedTime, setSelectedTime] = useState('05:00 PM');
  const [trialNotes, setTrialNotes] = useState('');
  const [booked, setBooked] = useState(false);

  // Generate 7 days for the interactive calendar row
  const today = new Date(2026, 7, 1); // August 1, 2026
  const nextSevenDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 2);
    const iso = d.toISOString().split('T')[0];
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    const dayNum = d.getDate();
    const monthName = d.toLocaleDateString('en-US', { month: 'short' });
    return { iso, dayName, dayNum, monthName };
  });

  const handleBookTrial = (e: React.FormEvent) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <Section variant="primary" id="trial-class-booking" className="py-20">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          eyebrow="Experience FSKAI Standards First-Hand"
          title="TRIAL CLASS BOOKING"
          subtitle="Reserve a complimentary 60-minute trial session under certified black belt instructors before enrolling."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 items-start">
          {/* Form Side */}
          <div className="lg:col-span-7">
            <Card variant="surface" redAccentBorder hoverEffect className="p-6 sm:p-8 border border-[#2A2A2A]">
              {booked ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#E50914]/10 border-2 border-[#E50914] text-[#E50914] flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(229,9,20,0.5)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <Badge variant="red">TRIAL PASS CONFIRMED</Badge>
                  <h3 className="text-2xl font-display-sports font-black text-white uppercase">
                    COMPLIMENTARY PASS RESERVED
                  </h3>
                  <p className="text-xs text-[#B3B3B3] max-w-sm mx-auto leading-relaxed">
                    Your trial pass for <strong className="text-white">{selectedProgram}</strong> on <strong className="text-white">{selectedDate}</strong> at <strong className="text-white">{selectedTime}</strong> is set!
                  </p>
                  <div className="p-4 bg-[#111111] border border-[#2A2A2A] rounded-xl text-left text-xs font-mono space-y-1">
                    <span className="text-[#E50914] font-extrabold uppercase block mb-1">Pass Instructions:</span>
                    <p className="text-[#B3B3B3]">• Please arrive 15 minutes prior to session start.</p>
                    <p className="text-[#B3B3B3]">• Wear comfortable athletic clothing (track pants & t-shirt).</p>
                    <p className="text-[#B3B3B3]">• Present your phone number at reception counter.</p>
                  </div>
                  <Button variant="dark" size="sm" onClick={() => setBooked(false)}>
                    Book Another Trial Pass
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleBookTrial} className="space-y-6">
                  <div>
                    <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                      Select Program <span className="text-[#E50914]">*</span>
                    </label>
                    <select
                      value={selectedProgram}
                      onChange={(e) => setSelectedProgram(e.target.value)}
                      className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl px-4 py-3 outline-none transition-all"
                    >
                      <option value="Cadet Foundation (Ages 5-10)">Cadet Foundation (Ages 5-10)</option>
                      <option value="Junior Division (Ages 11-16)">Junior Division (Ages 11-16)</option>
                      <option value="Adult Executive Batch (17+)">Adult Executive Batch (17+)</option>
                      <option value="Women's Self Defence">Women&apos;s Self Defence</option>
                      <option value="Senior Competition Squad">Senior Competition Squad</option>
                    </select>
                  </div>

                  {/* Date Selector Row */}
                  <div>
                    <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                      Select Preferred Date <span className="text-[#E50914]">*</span>
                    </label>

                    <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                      {nextSevenDays.map((day) => {
                        const isSelected = selectedDate === day.iso;
                        return (
                          <button
                            key={day.iso}
                            type="button"
                            onClick={() => setSelectedDate(day.iso)}
                            className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#E50914] border-[#E50914] text-white shadow-[0_0_15px_rgba(229,9,20,0.5)]'
                                : 'bg-[#111111] border-[#2A2A2A] text-[#B3B3B3] hover:border-[#E50914] hover:text-white'
                            }`}
                          >
                            <span className="text-[10px] font-mono block uppercase">{day.dayName}</span>
                            <span className="text-lg font-display-sports font-black block">{day.dayNum}</span>
                            <span className="text-[9px] font-mono block opacity-80">{day.monthName}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slot Picker */}
                  <div>
                    <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                      Select Time Slot <span className="text-[#E50914]">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {['06:30 AM', '05:00 PM', '06:30 PM'].map((slot) => {
                        const isSelected = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`py-2.5 px-3 rounded-xl border text-xs font-mono font-extrabold uppercase transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#E50914] border-[#E50914] text-white'
                                : 'bg-[#111111] border-[#2A2A2A] text-[#B3B3B3] hover:border-[#E50914] hover:text-white'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Special Notes */}
                  <div>
                    <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                      Special Requests / Notes <span className="text-[#B3B3B3] font-normal">(Optional)</span>
                    </label>
                    <textarea
                      rows={2}
                      value={trialNotes}
                      onChange={(e) => setTrialNotes(e.target.value)}
                      placeholder="e.g. Bringing two kids, white belt background..."
                      className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl p-3 outline-none transition-all placeholder-[#B3B3B3]/50"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    iconRight={<Calendar className="w-4 h-4" />}
                    className="w-full justify-center shadow-[0_0_25px_rgba(229,9,20,0.5)]"
                  >
                    Confirm Trial Booking
                  </Button>
                </form>
              )}
            </Card>
          </div>

          {/* Calendar & Pass Info Preview Side */}
          <div className="lg:col-span-5 space-y-6">
            <Card variant="surface" redAccentBorder hoverEffect className="p-6 bg-[#111111] border border-[#2A2A2A]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#E50914]/10 border border-[#E50914] text-[#E50914] flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-display-sports font-black text-white uppercase">
                    WHAT IS INCLUDED IN YOUR TRIAL?
                  </h4>
                  <span className="text-[10px] font-mono text-[#E50914] font-bold uppercase">
                    100% COMPLIMENTARY SESSION
                  </span>
                </div>
              </div>

              <ul className="space-y-3 text-xs text-[#B3B3B3] font-sans">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                  <span>Full 60-minute practical group workout session.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                  <span>Direct physical posture evaluation by Sensei instructors.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                  <span>Dojo etiquette & Shotokan karate introduction.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                  <span>Comprehensive program fee guide & prospectus handout.</span>
                </li>
              </ul>
            </Card>

            <div className="p-6 bg-[#050505] border border-[#2A2A2A] rounded-2xl flex items-center gap-4">
              <ShieldAlert className="w-8 h-8 text-[#E50914] shrink-0" />
              <p className="text-xs text-[#B3B3B3] leading-relaxed">
                <strong className="text-white block">NO COMMITMENT REQUIRED</strong>
                Trial passes carry zero obligation to enroll. Experience our training standard before making any decision.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
