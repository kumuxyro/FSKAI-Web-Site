import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Send, Calendar, MapPin, User, Mail, Phone, Award, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '../common/Button';

interface EventRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventTitle?: string;
  eventCategory?: string;
  eventDate?: string;
  eventFee?: string;
}

export const EventRegistrationModal: React.FC<EventRegistrationModalProps> = ({
  isOpen,
  onClose,
  eventTitle = 'FSKAI Official Event Registration',
  eventCategory = 'Competition / Seminar',
  eventDate = 'Upcoming Season 2026',
  eventFee = 'Standard Entry',
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dojoAffiliation: '',
    beltRank: 'White Belt (10th-9th Kyu)',
    competitionCategory: 'Both Kata & Kumite',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      dojoAffiliation: '',
      beltRank: 'White Belt (10th-9th Kyu)',
      competitionCategory: 'Both Kata & Kumite',
      notes: '',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetForm}
            className="fixed inset-0 bg-[#050505]/90 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 w-full max-w-2xl bg-[#111111] border border-[#2A2A2A] rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden my-8"
          >
            {/* Close Button */}
            <button
              onClick={resetForm}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#181818] text-[#B3B3B3] hover:text-white hover:bg-[#E50914] transition-all cursor-pointer z-20"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {isSubmitted ? (
              /* Success Confirmation View */
              <div className="text-center py-8 space-y-6">
                <div className="w-20 h-20 mx-auto rounded-full bg-[#E50914]/20 border border-[#E50914] flex items-center justify-center text-[#E50914] shadow-[0_0_30px_rgba(229,9,20,0.5)]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#E50914] font-black uppercase tracking-widest">
                    REGISTRATION PASS GENERATED
                  </span>
                  <h3 className="text-3xl font-display-sports font-black text-white uppercase">
                    APPLICATION RECEIVED
                  </h3>
                  <p className="text-xs text-[#B3B3B3] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. Your official entry pass request for <strong className="text-white">{eventTitle}</strong> has been transmitted to the FSKAI Tournament Board.
                  </p>
                </div>

                {/* Entry Receipt Summary Card */}
                <div className="p-4 rounded-2xl bg-[#181818] border border-[#2A2A2A] text-left text-xs font-mono space-y-2 max-w-md mx-auto">
                  <div className="flex justify-between border-b border-[#2A2A2A] pb-2">
                    <span className="text-[#B3B3B3]">Event:</span>
                    <span className="text-white font-bold text-right">{eventTitle}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#2A2A2A] pb-2">
                    <span className="text-[#B3B3B3]">Athlete Rank:</span>
                    <span className="text-[#E50914] font-bold">{formData.beltRank}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#B3B3B3]">Entry ID:</span>
                    <span className="text-white font-bold">FSKAI-2026-REG-{Math.floor(100000 + Math.random() * 900000)}</span>
                  </div>
                </div>

                <Button variant="primary" size="lg" onClick={resetForm} className="w-full sm:w-auto">
                  Close & Return to Calendar
                </Button>
              </div>
            ) : (
              /* Registration Form View */
              <div className="space-y-6">
                {/* Header Badge & Title */}
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E50914]/20 border border-[#E50914] text-[#E50914] text-[10px] font-mono font-black uppercase tracking-widest mb-2">
                    <Sparkles className="w-3 h-3" />
                    <span>OFFICIAL ATHLETE PASS REGISTRATION</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-display-sports font-black text-white uppercase leading-tight">
                    {eventTitle}
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#B3B3B3] mt-2">
                    <div className="flex items-center gap-1 text-[#E50914] font-bold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{eventDate}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1 text-white">
                      <Award className="w-3.5 h-3.5 text-[#E50914]" />
                      <span>{eventCategory}</span>
                    </div>
                    <span>•</span>
                    <span className="text-[#E50914] font-extrabold">{eventFee}</span>
                  </div>
                </div>

                {/* Form Elements */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-[11px] font-mono text-[#B3B3B3] uppercase font-bold mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B3B3B3]" />
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full bg-[#181818] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-10 pr-3 py-2.5 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-[11px] font-mono text-[#B3B3B3] uppercase font-bold mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B3B3B3]" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. rahul@example.com"
                          className="w-full bg-[#181818] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-10 pr-3 py-2.5 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-[11px] font-mono text-[#B3B3B3] uppercase font-bold mb-1">
                        Mobile Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B3B3B3]" />
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full bg-[#181818] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-10 pr-3 py-2.5 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Dojo Affiliation */}
                    <div>
                      <label className="block text-[11px] font-mono text-[#B3B3B3] uppercase font-bold mb-1">
                        Affiliated Dojo / City
                      </label>
                      <input
                        type="text"
                        value={formData.dojoAffiliation}
                        onChange={(e) => setFormData({ ...formData, dojoAffiliation: e.target.value })}
                        placeholder="e.g. FSKAI Main Dojo, Mumbai"
                        className="w-full bg-[#181818] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl px-3 py-2.5 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Belt Rank */}
                    <div>
                      <label className="block text-[11px] font-mono text-[#B3B3B3] uppercase font-bold mb-1">
                        Current Belt Rank *
                      </label>
                      <select
                        value={formData.beltRank}
                        onChange={(e) => setFormData({ ...formData, beltRank: e.target.value })}
                        className="w-full bg-[#181818] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl px-3 py-2.5 outline-none transition-all cursor-pointer font-mono"
                      >
                        <option value="White Belt (10th-9th Kyu)">White Belt (Novice)</option>
                        <option value="Yellow / Orange Belt (8th-7th Kyu)">Yellow / Orange Belt</option>
                        <option value="Green / Blue Belt (6th-4th Kyu)">Green / Blue Belt</option>
                        <option value="Brown Belt (3rd-1st Kyu)">Brown Belt (Senior Candidate)</option>
                        <option value="Black Belt 1st Dan Shodan">Black Belt 1st Dan (Shodan)</option>
                        <option value="Black Belt 2nd Dan+">Black Belt 2nd Dan or Higher</option>
                      </select>
                    </div>

                    {/* Category Selection */}
                    <div>
                      <label className="block text-[11px] font-mono text-[#B3B3B3] uppercase font-bold mb-1">
                        Event Discipline *
                      </label>
                      <select
                        value={formData.competitionCategory}
                        onChange={(e) => setFormData({ ...formData, competitionCategory: e.target.value })}
                        className="w-full bg-[#181818] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl px-3 py-2.5 outline-none transition-all cursor-pointer font-mono"
                      >
                        <option value="Both Kata & Kumite">Both Kata & Point Kumite</option>
                        <option value="Individual Kata Only">Individual Kata Only</option>
                        <option value="Point Kumite Sparring Only">Point Kumite Sparring Only</option>
                        <option value="Technical Seminar Only">Technical Seminar / Masterclass</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-[11px] font-mono text-[#B3B3B3] uppercase font-bold mb-1">
                      Additional Notes / Medical Disclosures
                    </label>
                    <textarea
                      rows={2}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Mention any age category specifics or special requirements..."
                      className="w-full bg-[#181818] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl p-3 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Action Button */}
                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="xl"
                      disabled={isSubmitting}
                      iconRight={isSubmitting ? undefined : <Send className="w-5 h-5" />}
                      className="w-full shadow-[0_0_25px_rgba(229,9,20,0.5)]"
                    >
                      {isSubmitting ? 'Transmitting Entry...' : 'Submit Official Entry Pass'}
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
