import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import {
  User,
  Calendar,
  Mail,
  Phone,
  MapPin,
  Users,
  Award,
  Clock,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  FileText,
  Printer,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { PrintableAdmissionReceipt } from './PrintableAdmissionReceipt';
import { submitAdmissionApplicationApi, AdmissionStatus } from '../../services/api';

const ADMISSION_PROGRAM_LABELS: Record<string, string> = {
  'kids-program': 'Kids Program (Ages 5-10)',
  'junior-program': 'Junior Program (Ages 11-16)',
  'adult-program': 'Adult Program (Ages 17+)',
  'womens-defence': "Women's Self Defence",
  'competition-team': 'Competition Team (Elite Squad)',
  'instructor-training': 'Instructor Training (Dan Level)',
};

export interface AdmissionFormData {
  fullName: string;
  dob: string;
  gender: string;
  email: string;
  phone: string;
  address: string;
  guardianName: string;
  program: string;
  experienceLevel: string;
  preferredTime: string;
  message: string;
}

interface AdmissionFormProps {
  initialProgramId?: string;
}

export const AdmissionForm: React.FC<AdmissionFormProps> = ({ initialProgramId }) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState('');
  const [submittedAt, setSubmittedAt] = useState('');
  const [submittedStatus, setSubmittedStatus] = useState<AdmissionStatus>('NEW');

  const [formData, setFormData] = useState<AdmissionFormData>({
    fullName: '',
    dob: '',
    gender: 'Male',
    email: '',
    phone: '',
    address: '',
    guardianName: '',
    program: initialProgramId || 'kids-program',
    experienceLevel: 'Complete Beginner (White Belt)',
    preferredTime: 'Evening (6:30 PM - 8:00 PM)',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof AdmissionFormData, string>>>({});

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<Record<keyof AdmissionFormData, string>> = {};

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required.';
      if (!formData.dob.trim()) newErrors.dob = 'Date of Birth is required.';
      if (!formData.email.trim() || !formData.email.includes('@'))
        newErrors.email = 'Valid email address is required.';
      if (!formData.phone.trim() || formData.phone.length < 8)
        newErrors.phone = 'Valid phone number is required.';
      if (!formData.address.trim()) newErrors.address = 'Residential Address is required.';
    } else if (step === 2) {
      if (!formData.program) newErrors.program = 'Please select a program.';
      if (!formData.experienceLevel) newErrors.experienceLevel = 'Please select experience level.';
    } else if (step === 3) {
      if (!formData.preferredTime) newErrors.preferredTime = 'Please select preferred training slot.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 3) {
        setCurrentStep((prev) => (prev + 1) as 1 | 2 | 3);
      }
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as 1 | 2 | 3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const programLabel = ADMISSION_PROGRAM_LABELS[formData.program] || formData.program;
      const response = await submitAdmissionApplicationApi({
        studentFullName: formData.fullName.trim(),
        dateOfBirth: formData.dob.trim(),
        gender: formData.gender,
        parentGuardianName: formData.guardianName.trim(),
        contactNumber: formData.phone.trim(),
        email: formData.email.trim().toLowerCase(),
        residentialAddress: formData.address.trim(),
        karateExperience: formData.experienceLevel,
        interestedProgram: programLabel,
        preferredSlot: formData.preferredTime,
        additionalInfo: formData.message.trim(),
      });

      if (response.success && response.applicationId) {
        setReferenceId(response.applicationId);
        setSubmittedAt(response.submittedAt || new Date().toISOString());
        setSubmittedStatus(response.status || 'NEW');
        setSubmitted(true);
      } else {
        setSubmitError('Unexpected server response. Please try again.');
      }
    } catch (err: any) {
      setSubmitError(
        err?.message || 'Unable to submit your admission application right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrintReceipt = () => {
    const cleanup = () => {
      document.body.classList.remove('fskai-printing-receipt');
      window.removeEventListener('afterprint', cleanup);
    };
    document.body.classList.add('fskai-printing-receipt');
    window.addEventListener('afterprint', cleanup);
    window.print();
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmitError(null);
    setReferenceId('');
    setSubmittedAt('');
    setSubmittedStatus('NEW');
    setCurrentStep(1);
    setFormData({
      fullName: '',
      dob: '',
      gender: 'Male',
      email: '',
      phone: '',
      address: '',
      guardianName: '',
      program: 'kids-program',
      experienceLevel: 'Complete Beginner (White Belt)',
      preferredTime: 'Evening (6:30 PM - 8:00 PM)',
      message: '',
    });
    setErrors({});
  };

  return (
    <Section variant="secondary" id="online-admission-form" hasGrid className="py-20">
      <div className="max-w-4xl mx-auto">
        <SectionTitle
          eyebrow="Official Student Enrollment"
          title="ONLINE ADMISSION FORM"
          subtitle="Complete the 3-step membership application to reserve your place in the upcoming academy term."
        />

        <Card variant="surface" redAccentBorder hoverEffect className="p-6 sm:p-10 border border-[#2A2A2A] relative">
          {/* Top Step Progress Bar */}
          {!submitted && (
            <div className="mb-10">
              <div className="flex items-center justify-between text-xs font-mono font-extrabold uppercase mb-4">
                <span className={currentStep >= 1 ? 'text-[#E50914]' : 'text-[#B3B3B3]'}>
                  1. Applicant Details
                </span>
                <span className={currentStep >= 2 ? 'text-[#E50914]' : 'text-[#B3B3B3]'}>
                  2. Program Selection
                </span>
                <span className={currentStep >= 3 ? 'text-[#E50914]' : 'text-[#B3B3B3]'}>
                  3. Schedule & Submit
                </span>
              </div>

              <div className="w-full h-2 bg-[#181818] rounded-full overflow-hidden flex">
                <div
                  className="h-full bg-[#E50914] transition-all duration-500 rounded-full"
                  style={{ width: `${(currentStep / 3) * 100}%` }}
                />
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success-screen"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="text-center py-8 space-y-6"
              >
                <div className="w-20 h-20 rounded-full bg-[#E50914]/10 border-2 border-[#E50914] text-[#E50914] flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(229,9,20,0.5)]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <Badge variant="red">APPLICATION RECEIVED</Badge>
                  <h3 className="text-3xl font-display-sports font-black text-white uppercase">
                    WELCOME TO FSKAI INTERNATIONAL
                  </h3>
                  <p className="text-sm text-[#B3B3B3] max-w-lg mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. Your membership enrollment application has been logged into our international admissions database.
                  </p>
                </div>

                {/* Reference ID Card */}
                <div className="max-w-md mx-auto p-6 bg-[#111111] border border-[#2A2A2A] rounded-xl text-left space-y-3 font-mono text-xs">
                  <div className="flex justify-between border-b border-[#2A2A2A] pb-2">
                    <span className="text-[#B3B3B3]">Application Ref:</span>
                    <span className="text-[#E50914] font-black">{referenceId}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#2A2A2A] pb-2">
                    <span className="text-[#B3B3B3]">Selected Program:</span>
                    <span className="text-white uppercase font-bold">
                      {ADMISSION_PROGRAM_LABELS[formData.program] || formData.program}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#2A2A2A] pb-2">
                    <span className="text-[#B3B3B3]">Preferred Slot:</span>
                    <span className="text-white font-bold">{formData.preferredTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#B3B3B3]">Status:</span>
                    <span className="text-emerald-400 font-extrabold uppercase">{submittedStatus}</span>
                  </div>
                </div>

                <p className="text-xs text-[#B3B3B3] max-w-md mx-auto">
                  Our admissions officer will contact you at <strong className="text-white">{formData.phone}</strong> or <strong className="text-white">{formData.email}</strong> within 24 hours to schedule your in-person orientation bow-in.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4 no-print">
                  <Button
                    variant="primary"
                    size="md"
                    iconLeft={<Printer className="w-4 h-4" />}
                    onClick={handlePrintReceipt}
                  >
                    Print Application Receipt
                  </Button>
                  <Button variant="dark" size="md" onClick={handleReset}>
                    Submit Another Application
                  </Button>
                </div>

                <PrintableAdmissionReceipt
                  source="page"
                  data={{
                    referenceId,
                    applicationDate: submittedAt,
                    fullName: formData.fullName,
                    dateOfBirth: formData.dob,
                    gender: formData.gender,
                    parentGuardianName: formData.guardianName,
                    contactNumber: formData.phone,
                    email: formData.email,
                    fullAddress: formData.address,
                    selectedProgram: ADMISSION_PROGRAM_LABELS[formData.program] || formData.program,
                    karateExperience: formData.experienceLevel,
                    preferredSlot: formData.preferredTime,
                    status: submittedStatus,
                    additionalInfo: formData.message,
                  }}
                />
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                {/* STEP 1: APPLICANT DETAILS */}
                {currentStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-[#2A2A2A] pb-3 mb-6">
                      <h3 className="text-xl font-display-sports font-black text-white uppercase flex items-center gap-2">
                        <User className="w-5 h-5 text-[#E50914]" />
                        Applicant Personal Information
                      </h3>
                      <p className="text-xs text-[#B3B3B3]">
                        Enter official applicant details as per government ID.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Full Name */}
                      <div>
                        <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                          Full Name <span className="text-[#E50914]">*</span>
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#B3B3B3]" />
                          <input
                            type="text"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            placeholder="e.g. Rahul Sharma"
                            className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-9 pr-4 py-3 outline-none transition-all placeholder-[#B3B3B3]/50"
                          />
                        </div>
                        {errors.fullName && (
                          <span className="text-[10px] text-[#E50914] font-mono mt-1 block">
                            {errors.fullName}
                          </span>
                        )}
                      </div>

                      {/* Date of Birth */}
                      <div>
                        <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                          Date of Birth <span className="text-[#E50914]">*</span>
                        </label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#B3B3B3]" />
                          <input
                            type="date"
                            value={formData.dob}
                            onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                            className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-9 pr-4 py-3 outline-none transition-all"
                          />
                        </div>
                        {errors.dob && (
                          <span className="text-[10px] text-[#E50914] font-mono mt-1 block">
                            {errors.dob}
                          </span>
                        )}
                      </div>

                      {/* Gender */}
                      <div>
                        <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                          Gender <span className="text-[#E50914]">*</span>
                        </label>
                        <select
                          value={formData.gender}
                          onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                          className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl px-4 py-3 outline-none transition-all"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                          Phone Number <span className="text-[#E50914]">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#B3B3B3]" />
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                            className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-9 pr-4 py-3 outline-none transition-all placeholder-[#B3B3B3]/50"
                          />
                        </div>
                        {errors.phone && (
                          <span className="text-[10px] text-[#E50914] font-mono mt-1 block">
                            {errors.phone}
                          </span>
                        )}
                      </div>

                      {/* Email Address */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                          Email Address <span className="text-[#E50914]">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#B3B3B3]" />
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="applicant@domain.com"
                            className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-9 pr-4 py-3 outline-none transition-all placeholder-[#B3B3B3]/50"
                          />
                        </div>
                        {errors.email && (
                          <span className="text-[10px] text-[#E50914] font-mono mt-1 block">
                            {errors.email}
                          </span>
                        )}
                      </div>

                      {/* Residential Address */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                          Residential Address <span className="text-[#E50914]">*</span>
                        </label>
                        <div className="relative">
                          <MapPin className="w-4 h-4 absolute left-3 top-3 text-[#B3B3B3]" />
                          <textarea
                            rows={2}
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            placeholder="House / Apartment, Street, Locality, City, Pincode"
                            className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-9 pr-4 py-2.5 outline-none transition-all placeholder-[#B3B3B3]/50"
                          />
                        </div>
                        {errors.address && (
                          <span className="text-[10px] text-[#E50914] font-mono mt-1 block">
                            {errors.address}
                          </span>
                        )}
                      </div>

                      {/* Guardian Name */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                          Parent / Guardian Name <span className="text-[#B3B3B3] font-normal">(Required if under 18)</span>
                        </label>
                        <div className="relative">
                          <Users className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#B3B3B3]" />
                          <input
                            type="text"
                            value={formData.guardianName}
                            onChange={(e) => setFormData({ ...formData, guardianName: e.target.value })}
                            placeholder="Parent or Legal Guardian Name"
                            className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-9 pr-4 py-3 outline-none transition-all placeholder-[#B3B3B3]/50"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: PROGRAM SELECTION & EXPERIENCE */}
                {currentStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-[#2A2A2A] pb-3 mb-6">
                      <h3 className="text-xl font-display-sports font-black text-white uppercase flex items-center gap-2">
                        <Award className="w-5 h-5 text-[#E50914]" />
                        Program Selection & Martial Arts Background
                      </h3>
                      <p className="text-xs text-[#B3B3B3]">
                        Choose your target program division and specify your current grade/belt.
                      </p>
                    </div>

                    <div className="space-y-6">
                      {/* Program Selection Radio Cards */}
                      <div>
                        <label className="block text-xs font-mono font-extrabold text-white uppercase mb-3">
                          Select Program <span className="text-[#E50914]">*</span>
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {[
                            { id: 'kids-program', label: 'Kids Program (Ages 5-10)' },
                            { id: 'junior-program', label: 'Junior Program (Ages 11-16)' },
                            { id: 'adult-program', label: 'Adult Program (Ages 17+)' },
                            { id: 'womens-defence', label: "Women's Self Defence" },
                            { id: 'competition-team', label: 'Competition Team (Elite Squad)' },
                            { id: 'instructor-training', label: 'Instructor Training (Dan Level)' },
                          ].map((prog) => (
                            <div
                              key={prog.id}
                              onClick={() => setFormData({ ...formData, program: prog.id })}
                              className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                                formData.program === prog.id
                                  ? 'bg-[#E50914]/15 border-[#E50914] text-white'
                                  : 'bg-[#111111] border-[#2A2A2A] text-[#B3B3B3] hover:border-[#E50914]/50 hover:text-white'
                              }`}
                            >
                              <span className="text-xs font-mono font-extrabold uppercase">{prog.label}</span>
                              <div
                                className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                  formData.program === prog.id
                                    ? 'border-[#E50914] bg-[#E50914]'
                                    : 'border-[#2A2A2A]'
                                }`}
                              >
                                {formData.program === prog.id && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Experience Level */}
                      <div>
                        <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                          Martial Arts Experience Level <span className="text-[#E50914]">*</span>
                        </label>
                        <select
                          value={formData.experienceLevel}
                          onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                          className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl px-4 py-3 outline-none transition-all"
                        >
                          <option value="Complete Beginner (White Belt)">Complete Beginner (No prior experience)</option>
                          <option value="White - Yellow Belt (Kyu 10-8)">White - Yellow Belt (Kyu 10-8)</option>
                          <option value="Green - Purple Belt (Kyu 7-4)">Green - Purple Belt (Kyu 7-4)</option>
                          <option value="Brown Belt (Kyu 3-1)">Brown Belt (Kyu 3-1)</option>
                          <option value="Black Belt 1st Dan & Above">Black Belt 1st Dan & Above (SKIF / WKF)</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: SCHEDULE & MESSAGE */}
                {currentStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-[#2A2A2A] pb-3 mb-6">
                      <h3 className="text-xl font-display-sports font-black text-white uppercase flex items-center gap-2">
                        <Clock className="w-5 h-5 text-[#E50914]" />
                        Preferred Training Schedule & Final Remarks
                      </h3>
                      <p className="text-xs text-[#B3B3B3]">
                        Indicate your preferred time slot and any health conditions or goals.
                      </p>
                    </div>

                    <div className="space-y-6">
                      {/* Preferred Training Time */}
                      <div>
                        <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                          Preferred Training Time Slot <span className="text-[#E50914]">*</span>
                        </label>
                        <select
                          value={formData.preferredTime}
                          onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                          className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl px-4 py-3 outline-none transition-all"
                        >
                          <option value="Morning Batch (06:30 AM - 08:00 AM)">Morning Batch (06:30 AM - 08:00 AM)</option>
                          <option value="Afternoon Kids Batch (04:30 PM - 05:30 PM)">Afternoon Kids Batch (04:30 PM - 05:30 PM)</option>
                          <option value="Evening Cadet Batch (05:30 PM - 07:00 PM)">Evening Cadet Batch (05:30 PM - 07:00 PM)</option>
                          <option value="Night Executive Batch (07:00 PM - 08:30 PM)">Night Executive Batch (07:00 PM - 08:30 PM)</option>
                          <option value="Weekend Intensive Batch (Sat & Sun)">Weekend Intensive Batch (Sat & Sun)</option>
                        </select>
                      </div>

                      {/* Additional Message */}
                      <div>
                        <label className="block text-xs font-mono font-extrabold text-white uppercase mb-2">
                          Message / Fitness Goals / Medical Notes <span className="text-[#B3B3B3] font-normal">(Optional)</span>
                        </label>
                        <div className="relative">
                          <MessageSquare className="w-4 h-4 absolute left-3 top-3 text-[#B3B3B3]" />
                          <textarea
                            rows={4}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            placeholder="Mention any specific goals (e.g. state competitions, weight loss, self-defense) or physical conditions..."
                            className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-9 pr-4 py-3 outline-none transition-all placeholder-[#B3B3B3]/50"
                          />
                        </div>
                      </div>

                      {/* Summary Review Box */}
                      <div className="p-4 bg-[#111111] border border-[#2A2A2A] rounded-xl text-xs space-y-1 font-mono">
                        <span className="text-[#E50914] font-extrabold uppercase block mb-1">Application Summary Review:</span>
                        <p className="text-[#B3B3B3]">Applicant: <span className="text-white font-bold">{formData.fullName || 'Not specified'}</span> ({formData.email})</p>
                        <p className="text-[#B3B3B3]">Program: <span className="text-white font-bold">{formData.program}</span> • Level: <span className="text-white font-bold">{formData.experienceLevel}</span></p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Server Error Banner */}
                {submitError && (
                  <div className="mt-6 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-300">
                    <AlertCircle className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Form Buttons */}
                <div className="mt-8 pt-6 border-t border-[#2A2A2A] flex items-center justify-between">
                  {currentStep > 1 ? (
                    <Button
                      type="button"
                      variant="dark"
                      size="md"
                      disabled={isSubmitting}
                      iconLeft={<ArrowLeft className="w-4 h-4" />}
                      onClick={handlePrev}
                    >
                      Previous Step
                    </Button>
                  ) : (
                    <div />
                  )}

                  {currentStep < 3 ? (
                    <Button
                      type="button"
                      variant="primary"
                      size="md"
                      iconRight={<ArrowRight className="w-4 h-4" />}
                      onClick={handleNext}
                    >
                      Continue
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={isSubmitting}
                      iconRight={
                        isSubmitting ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4" />
                        )
                      }
                      className="shadow-[0_0_25px_rgba(229,9,20,0.6)]"
                    >
                      {isSubmitting ? 'Submitting Application...' : 'Submit Official Admission'}
                    </Button>
                  )}
                </div>
              </form>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </Section>
  );
};
