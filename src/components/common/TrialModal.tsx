import React, { useState } from 'react';
import { useNavigation } from '../../contexts/NavigationContext';
import { ACADEMY_INFO, PROGRAMS_LIST } from '../../constants/academy';
import { X, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Button } from './Button';
import { Badge } from './Badge';

export const TrialModal: React.FC = () => {
  const { isTrialModalOpen, closeTrialModal, selectedProgramForTrial } = useNavigation();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    programId: selectedProgramForTrial || 'adult-excellence',
    ageGroup: 'Adults (17+)',
    message: '',
  });

  if (!isTrialModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      closeTrialModal();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-lg bg-[#101010] border border-[#2A2A2A] rounded-xl p-6 sm:p-8 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Red Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#E50914]" />

        {/* Close button */}
        <button
          onClick={closeTrialModal}
          className="absolute top-4 right-4 text-[#B3B3B3] hover:text-[#E50914] p-2 transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <CheckCircle2 className="w-16 h-16 text-[#E50914] mx-auto mb-4 animate-bounce" />
            <h3 className="text-3xl font-display-sports font-black text-[#FFFFFF] uppercase mb-2">
              Application Transmitted
            </h3>
            <p className="text-sm text-[#B3B3B3] max-w-sm mx-auto mb-6 leading-relaxed">
              Thank you for applying. FSKAI headquarters will contact you shortly to schedule your trial assessment under Sensei Sunil Gavaskar's senior panel.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-[#E50914] uppercase tracking-widest font-extrabold">
              <ShieldCheck className="w-4 h-4" /> FSKAI Official Standard
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <Badge variant="red" className="mb-2">Membership Application</Badge>
              <h3 className="text-3xl font-display-sports font-black text-[#FFFFFF] uppercase mt-1">
                Join FSKAI International
              </h3>
              <p className="text-xs sm:text-sm text-[#B3B3B3] mt-1">
                Begin your athletic training under {ACADEMY_INFO.masterName}.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#B3B3B3] mb-1 font-extrabold">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full bg-[#181818] border border-[#2A2A2A] rounded-md px-4 py-3 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#E50914]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#B3B3B3] mb-1 font-extrabold">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#181818] border border-[#2A2A2A] rounded-md px-4 py-3 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#E50914]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#B3B3B3] mb-1 font-extrabold">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="w-full bg-[#181818] border border-[#2A2A2A] rounded-md px-4 py-3 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#E50914]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#B3B3B3] mb-1 font-extrabold">
                  Interested Division
                </label>
                <select
                  value={formData.programId}
                  onChange={(e) => setFormData({ ...formData, programId: e.target.value })}
                  className="w-full bg-[#181818] border border-[#2A2A2A] rounded-md px-4 py-3 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#E50914]"
                >
                  {PROGRAMS_LIST.map((prog) => (
                    <option key={prog.id} value={prog.id} className="bg-[#181818] text-[#FFFFFF]">
                      {prog.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#B3B3B3] mb-1 font-extrabold">
                  Personal Note or Goals (Optional)
                </label>
                <textarea
                  rows={2}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your athletic goals..."
                  className="w-full bg-[#181818] border border-[#2A2A2A] rounded-md px-4 py-3 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#E50914] resize-none"
                />
              </div>

              <div className="pt-2">
                <Button type="submit" variant="primary" fullWidth size="lg">
                  Submit Membership Application
                </Button>
              </div>

              <p className="text-[11px] text-center text-[#B3B3B3]">
                Direct response from FSKAI regional headquarters.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
