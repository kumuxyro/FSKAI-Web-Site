import React, { useState, useEffect, useMemo } from 'react';
import { useNavigation } from '../../contexts/NavigationContext';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { ACADEMY_INFO, PROGRAMS_LIST, DOJO_LOCATIONS } from '../../constants/academy';
import {
  submitAdmissionApplicationApi,
  KarateExperienceLevel,
  SubmitAdmissionResponse,
} from '../../services/api';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  Loader2,
  AlertCircle,
  Copy,
  Check,
  Send,
  Printer,
} from 'lucide-react';
import { Button } from './Button';
import { Badge } from './Badge';
import { PrintableAdmissionReceipt } from '../join/PrintableAdmissionReceipt';

interface AdmissionFormState {
  studentFullName: string;
  dateOfBirth: string;
  gender: string;
  parentGuardianName: string;
  contactNumber: string;
  whatsappNumber: string;
  email: string;
  residentialAddress: string;
  city: string;
  karateExperience: KarateExperienceLevel;
  interestedProgram: string;
  preferredLocation: string;
  preferredSlot: string;
  additionalInfo: string;
  website: string; // hidden anti-spam honeypot
}

const EXPERIENCE_OPTIONS: KarateExperienceLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
const GENDER_OPTIONS = ['Male', 'Female', 'Other', 'Prefer not to say'];
const TRAINING_SLOT_OPTIONS = [
  'Morning Batch (06:30 AM - 08:00 AM)',
  'Afternoon Kids Batch (04:30 PM - 05:30 PM)',
  'Evening Cadet Batch (05:30 PM - 07:00 PM)',
  'Night Executive Batch (07:00 PM - 08:30 PM)',
  'Weekend Intensive Batch (Sat & Sun)',
];

export const TrialModal: React.FC = () => {
  const { isTrialModalOpen, closeTrialModal, selectedProgramForTrial } = useNavigation();
  const { programs: cmsPrograms, locations: cmsLocations } = useAdminCMS();

  const programOptions = useMemo(() => {
    const published = cmsPrograms
      .filter((p) => p.status !== 'draft' && p.status !== 'archived' && p.title)
      .map((p) => ({ id: p.id, title: p.title }));
    if (published.length > 0) return published;
    return PROGRAMS_LIST.map((p) => ({ id: p.id, title: p.title }));
  }, [cmsPrograms]);

  const locationOptions = useMemo(() => {
    const published = cmsLocations
      .filter((l) => l.status !== 'draft' && l.status !== 'archived' && l.name)
      .map((l) => l.name);
    if (published.length > 0) return published;
    return DOJO_LOCATIONS.map((l) => `${l.name} (${l.city})`);
  }, [cmsLocations]);

  const resolveDefaultProgram = (selectedId: string | null) => {
    if (selectedId) {
      const match = programOptions.find(
        (p) => p.id === selectedId || p.title.toLowerCase() === selectedId.toLowerCase()
      );
      if (match) return match.title;
    }
    return programOptions[0]?.title || 'Elite Adult Martial Performance';
  };

  const getInitialFormState = (selectedId: string | null): AdmissionFormState => ({
    studentFullName: '',
    dateOfBirth: '',
    gender: '',
    parentGuardianName: '',
    contactNumber: '',
    whatsappNumber: '',
    email: '',
    residentialAddress: '',
    city: '',
    karateExperience: 'Beginner',
    interestedProgram: resolveDefaultProgram(selectedId),
    preferredLocation: locationOptions[0] || 'FSKAI International High Performance Center',
    preferredSlot: '',
    additionalInfo: '',
    website: '',
  });

  const [formData, setFormData] = useState<AdmissionFormState>(() =>
    getInitialFormState(selectedProgramForTrial)
  );
  const [sameAsContact, setSameAsContact] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<SubmitAdmissionResponse | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  // Reset form defaults when modal opens or selected program changes
  useEffect(() => {
    if (isTrialModalOpen) {
      setFormData((prev) => ({
        ...prev,
        interestedProgram: resolveDefaultProgram(selectedProgramForTrial),
        preferredLocation:
          prev.preferredLocation ||
          locationOptions[0] ||
          'FSKAI International High Performance Center',
      }));
    }
  }, [isTrialModalOpen, selectedProgramForTrial, programOptions, locationOptions]);

  // Lock background scroll & close on ESC
  useEffect(() => {
    if (!isTrialModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isTrialModalOpen, isSubmitting]);

  if (!isTrialModalOpen) return null;

  const handleClose = () => {
    if (isSubmitting) return;
    setConfirmation(null);
    setFormError(null);
    setFieldErrors({});
    setSameAsContact(false);
    setCopiedId(false);
    setFormData(getInitialFormState(null));
    closeTrialModal();
  };

  const updateField = <K extends keyof AdmissionFormState>(
    field: K,
    value: AdmissionFormState[K]
  ) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'contactNumber' && sameAsContact) {
        next.whatsappNumber = String(value);
      }
      return next;
    });
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (formError) setFormError(null);
  };

  const handleSameAsContactChange = (checked: boolean) => {
    setSameAsContact(checked);
    if (checked) {
      setFormData((prev) => ({ ...prev, whatsappNumber: prev.contactNumber }));
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy.whatsappNumber;
        return copy;
      });
    }
  };

  const validateForm = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    const phoneDigits = (val: string) => val.replace(/\D/g, '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneCharsRegex = /^[+\d\s\-().]+$/;

    if (formData.studentFullName.trim().length < 2) {
      errors.studentFullName = 'Please enter the student full name.';
    }

    if (!formData.dateOfBirth) {
      errors.dateOfBirth = 'Date of birth is required.';
    } else {
      const dob = new Date(`${formData.dateOfBirth}T00:00:00`);
      const now = new Date();
      if (Number.isNaN(dob.getTime()) || dob > now || dob.getFullYear() < 1920) {
        errors.dateOfBirth = 'Please enter a valid date of birth.';
      }
    }

    if (!formData.gender) {
      errors.gender = 'Please select gender.';
    }

    const contactDigits = phoneDigits(formData.contactNumber.trim());
    if (
      contactDigits.length < 7 ||
      contactDigits.length > 15 ||
      !phoneCharsRegex.test(formData.contactNumber.trim())
    ) {
      errors.contactNumber = 'Enter a valid contact number (7–15 digits).';
    }

    const waDigits = phoneDigits(formData.whatsappNumber.trim());
    if (
      waDigits.length < 7 ||
      waDigits.length > 15 ||
      !phoneCharsRegex.test(formData.whatsappNumber.trim())
    ) {
      errors.whatsappNumber = 'Enter a valid WhatsApp number (7–15 digits).';
    }

    if (!emailRegex.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    if (formData.residentialAddress.trim().length < 5) {
      errors.residentialAddress = 'Please enter your full residential address.';
    }

    if (formData.city.trim().length < 2) {
      errors.city = 'City is required.';
    }

    if (!EXPERIENCE_OPTIONS.includes(formData.karateExperience)) {
      errors.karateExperience = 'Please select your experience level.';
    }

    if (!formData.interestedProgram.trim()) {
      errors.interestedProgram = 'Please choose an interested training program.';
    }

    if (!formData.preferredLocation.trim()) {
      errors.preferredLocation = 'Please choose a preferred training location.';
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return; // Prevent duplicate submissions

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setFormError('Please review and complete all required fields highlighted below.');
      return;
    }

    setIsSubmitting(true);
    setFormError(null);
    setFieldErrors({});

    try {
      const response = await submitAdmissionApplicationApi({
        studentFullName: formData.studentFullName.trim(),
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        parentGuardianName: formData.parentGuardianName.trim(),
        contactNumber: formData.contactNumber.trim(),
        whatsappNumber: formData.whatsappNumber.trim(),
        email: formData.email.trim().toLowerCase(),
        residentialAddress: formData.residentialAddress.trim(),
        city: formData.city.trim(),
        karateExperience: formData.karateExperience,
        interestedProgram: formData.interestedProgram.trim(),
        preferredLocation: formData.preferredLocation.trim(),
        preferredSlot: formData.preferredSlot.trim(),
        additionalInfo: formData.additionalInfo.trim(),
        website: formData.website,
      });

      // Only show confirmation after backend confirms record saved with Application ID
      if (response.success && response.applicationId) {
        setConfirmation(response);
      } else {
        setFormError('Unexpected server response. Please try again.');
      }
    } catch (err: any) {
      if (err?.fieldErrors && typeof err.fieldErrors === 'object') {
        setFieldErrors(err.fieldErrors);
      }
      setFormError(err?.message || 'Unable to submit application right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyApplicationId = async () => {
    if (!confirmation?.applicationId) return;
    try {
      await navigator.clipboard.writeText(confirmation.applicationId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2500);
    } catch {
      // Clipboard API unavailable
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

  const formattedFullAddress = (() => {
    const addr = formData.residentialAddress.trim();
    const city = formData.city.trim();
    if (!addr) return city;
    if (!city) return addr;
    return addr.toLowerCase().includes(city.toLowerCase()) ? addr : `${addr}, ${city}`;
  })();

  const inputClass = (field?: string) =>
    `w-full bg-[#151517] border ${
      field && fieldErrors[field]
        ? 'border-red-500 focus:border-red-400'
        : 'border-[#2A2A2A] focus:border-[#E50914]'
    } rounded-lg px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-zinc-500 focus:outline-none transition-colors`;

  const todayMaxDate = new Date().toISOString().split('T')[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/90 backdrop-blur-md animate-fadeIn overflow-y-auto"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="admission-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[92dvh] flex flex-col bg-[#0D0D0F] border border-[#2A2A2A] rounded-2xl shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Red Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#8B0000] via-[#E50914] to-[#8B0000] shrink-0" />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          disabled={isSubmitting}
          className="absolute top-4 right-4 z-10 text-[#B3B3B3] hover:text-white bg-white/5 hover:bg-[#E50914] p-2 rounded-lg transition-all cursor-pointer disabled:opacity-40"
          aria-label="Close admission form"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmation ? (
          /* PART 7: AUTOMATIC APPLICATION CONFIRMATION (only after backend save confirmed) */
          <div className="p-6 sm:p-10 text-center overflow-y-auto space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#E50914]/15 border border-[#E50914]/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9 text-[#E50914]" />
            </div>

            <div className="space-y-4 max-w-xl mx-auto">
              <h3
                id="admission-modal-title"
                className="text-2xl sm:text-3xl font-display-sports font-black text-white uppercase tracking-wide leading-tight"
              >
                YOUR APPLICATION HAS BEEN SUCCESSFULLY SUBMITTED!
              </h3>

              <div className="space-y-3 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                <p>
                  Thank you for your interest in joining Funakoshi Shotokan Karate Association
                  International (FSKAI).
                </p>
                <p>
                  Our team will carefully review your application and contact you as soon as
                  possible.
                </p>
                <p className="font-semibold text-white">
                  We look forward to welcoming you to FSKAI!
                </p>
              </div>
            </div>

            {/* Unique Application ID Box */}
            <div className="max-w-md mx-auto bg-[#141418] border border-[#E50914]/40 rounded-xl p-5 space-y-2 shadow-[0_0_30px_rgba(229,9,20,0.12)]">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#B3B3B3] font-extrabold">
                Official Application ID
              </p>
              <div className="flex items-center justify-center gap-3">
                <span className="font-mono text-xl sm:text-2xl font-black text-[#E50914] tracking-wider select-all">
                  {confirmation.applicationId}
                </span>
                <button
                  type="button"
                  onClick={handleCopyApplicationId}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
                  title="Copy Application ID"
                >
                  {copiedId ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="text-[11px] text-zinc-400">
                Please save this reference ID for future correspondence with FSKAI.
              </p>
            </div>

            {/* Honest notification status (only shown if a messaging service actually confirmed delivery) */}
            {(confirmation.notification?.emailSent || confirmation.notification?.whatsappSent) && (
              <div className="max-w-md mx-auto px-4 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300">
                Confirmation delivered via{' '}
                {[
                  confirmation.notification?.emailSent ? 'Email' : null,
                  confirmation.notification?.whatsappSent ? 'WhatsApp' : null,
                ]
                  .filter(Boolean)
                  .join(' and ')}
                .
              </div>
            )}

            <div className="pt-2 flex flex-col items-center gap-4 no-print">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  iconLeft={<Printer className="w-4 h-4" />}
                  onClick={handlePrintReceipt}
                >
                  Print Application Receipt
                </Button>
                <Button type="button" variant="dark" size="lg" onClick={handleClose}>
                  Return to FSKAI Website
                </Button>
              </div>
              <div className="inline-flex items-center gap-2 text-[11px] text-[#E50914] uppercase tracking-widest font-extrabold">
                <ShieldCheck className="w-4 h-4" /> Funakoshi Shotokan Karate Association International
              </div>
            </div>

            <PrintableAdmissionReceipt
              source="modal"
              data={{
                referenceId: confirmation.applicationId,
                applicationDate: confirmation.submittedAt,
                fullName: formData.studentFullName,
                dateOfBirth: formData.dateOfBirth,
                gender: formData.gender,
                parentGuardianName: formData.parentGuardianName,
                contactNumber: formData.contactNumber,
                whatsappNumber: formData.whatsappNumber,
                email: formData.email,
                fullAddress: formattedFullAddress,
                selectedProgram: formData.interestedProgram,
                karateExperience: formData.karateExperience,
                preferredLocation: formData.preferredLocation,
                preferredSlot: formData.preferredSlot,
                status: confirmation.status,
                additionalInfo: formData.additionalInfo,
              }}
            />
          </div>
        ) : (
          /* PART 4: NEW ADMISSION APPLICATION FORM */
          <>
            {/* Sticky Header */}
            <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-white/10 bg-[#0D0D0F] shrink-0 pr-14">
              <Badge variant="red" className="mb-2">
                Official Admission Form
              </Badge>
              <h3
                id="admission-modal-title"
                className="text-2xl sm:text-3xl font-display-sports font-black text-white uppercase tracking-tight"
              >
                Join FSKAI Association
              </h3>
              <p className="text-xs sm:text-sm text-[#B3B3B3] mt-1">
                Complete the student admission application below to begin your training under{' '}
                {ACADEMY_INFO.masterName}. Fields marked with{' '}
                <span className="text-[#E50914] font-bold">*</span> are mandatory.
              </p>
            </div>

            {/* Scrollable Form Body */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex-1 overflow-y-auto px-6 sm:px-8 py-5 space-y-5 custom-scrollbar"
            >
              {/* Hidden honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="fskai-website-field">Website</label>
                <input
                  id="fskai-website-field"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => updateField('website', e.target.value)}
                />
              </div>

              {formError && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-300">
                  <AlertCircle className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Section 1: Student Details */}
              <div className="space-y-3.5">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E50914] border-b border-white/10 pb-1.5">
                  1. Student Information
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-1.5 font-bold">
                      Student Full Name <span className="text-[#E50914]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.studentFullName}
                      onChange={(e) => updateField('studentFullName', e.target.value)}
                      placeholder="Enter student's full legal name"
                      className={inputClass('studentFullName')}
                    />
                    {fieldErrors.studentFullName && (
                      <p className="text-[11px] text-red-400 mt-1">{fieldErrors.studentFullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-1.5 font-bold">
                      Date of Birth <span className="text-[#E50914]">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      max={todayMaxDate}
                      value={formData.dateOfBirth}
                      onChange={(e) => updateField('dateOfBirth', e.target.value)}
                      className={inputClass('dateOfBirth')}
                    />
                    {fieldErrors.dateOfBirth && (
                      <p className="text-[11px] text-red-400 mt-1">{fieldErrors.dateOfBirth}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-1.5 font-bold">
                      Gender <span className="text-[#E50914]">*</span>
                    </label>
                    <select
                      required
                      value={formData.gender}
                      onChange={(e) => updateField('gender', e.target.value)}
                      className={inputClass('gender')}
                    >
                      <option value="" className="bg-[#151517]">
                        Select gender
                      </option>
                      {GENDER_OPTIONS.map((g) => (
                        <option key={g} value={g} className="bg-[#151517]">
                          {g}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.gender && (
                      <p className="text-[11px] text-red-400 mt-1">{fieldErrors.gender}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-1.5 font-bold">
                      Parent / Guardian Name{' '}
                      <span className="text-zinc-500 font-normal normal-case">(If applicable)</span>
                    </label>
                    <input
                      type="text"
                      value={formData.parentGuardianName}
                      onChange={(e) => updateField('parentGuardianName', e.target.value)}
                      placeholder="Required for minor applicants (under 18)"
                      className={inputClass('parentGuardianName')}
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Contact & Address */}
              <div className="space-y-3.5">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E50914] border-b border-white/10 pb-1.5">
                  2. Contact & Residential Details
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-1.5 font-bold">
                      Contact Number <span className="text-[#E50914]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.contactNumber}
                      onChange={(e) => updateField('contactNumber', e.target.value)}
                      placeholder="+91 98765 43210"
                      className={inputClass('contactNumber')}
                    />
                    {fieldErrors.contactNumber && (
                      <p className="text-[11px] text-red-400 mt-1">{fieldErrors.contactNumber}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] font-bold">
                        WhatsApp Number <span className="text-[#E50914]">*</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={sameAsContact}
                          onChange={(e) => handleSameAsContactChange(e.target.checked)}
                          className="accent-[#E50914] rounded"
                        />
                        Same as contact
                      </label>
                    </div>
                    <input
                      type="tel"
                      required
                      value={formData.whatsappNumber}
                      onChange={(e) => {
                        if (sameAsContact) setSameAsContact(false);
                        updateField('whatsappNumber', e.target.value);
                      }}
                      placeholder="+91 98765 43210"
                      className={inputClass('whatsappNumber')}
                    />
                    {fieldErrors.whatsappNumber && (
                      <p className="text-[11px] text-red-400 mt-1">{fieldErrors.whatsappNumber}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-1.5 font-bold">
                      Email Address <span className="text-[#E50914]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="applicant@email.com"
                      className={inputClass('email')}
                    />
                    {fieldErrors.email && (
                      <p className="text-[11px] text-red-400 mt-1">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-1.5 font-bold">
                      City <span className="text-[#E50914]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      placeholder="e.g. Mumbai / Chennai"
                      className={inputClass('city')}
                    />
                    {fieldErrors.city && (
                      <p className="text-[11px] text-red-400 mt-1">{fieldErrors.city}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-1.5 font-bold">
                      Full Residential Address <span className="text-[#E50914]">*</span>
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={formData.residentialAddress}
                      onChange={(e) => updateField('residentialAddress', e.target.value)}
                      placeholder="House / Flat No., Street, Area, Landmark, Postal Code"
                      className={`${inputClass('residentialAddress')} resize-none`}
                    />
                    {fieldErrors.residentialAddress && (
                      <p className="text-[11px] text-red-400 mt-1">
                        {fieldErrors.residentialAddress}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Section 3: Training Preferences */}
              <div className="space-y-3.5">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E50914] border-b border-white/10 pb-1.5">
                  3. Karate Experience & Training Preferences
                </p>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-2 font-bold">
                    Previous Karate Experience <span className="text-[#E50914]">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {EXPERIENCE_OPTIONS.map((level) => {
                      const active = formData.karateExperience === level;
                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() => updateField('karateExperience', level)}
                          className={`py-2.5 px-3 rounded-lg text-xs font-extrabold uppercase tracking-wider border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#E50914] text-white border-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.4)]'
                              : 'bg-[#151517] text-zinc-300 border-[#2A2A2A] hover:border-[#E50914]/60 hover:text-white'
                          }`}
                        >
                          {level}
                        </button>
                      );
                    })}
                  </div>
                  {fieldErrors.karateExperience && (
                    <p className="text-[11px] text-red-400 mt-1">{fieldErrors.karateExperience}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-1.5 font-bold">
                      Interested Training Program <span className="text-[#E50914]">*</span>
                    </label>
                    <select
                      required
                      value={formData.interestedProgram}
                      onChange={(e) => updateField('interestedProgram', e.target.value)}
                      className={inputClass('interestedProgram')}
                    >
                      {programOptions.map((prog) => (
                        <option key={prog.id} value={prog.title} className="bg-[#151517]">
                          {prog.title}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.interestedProgram && (
                      <p className="text-[11px] text-red-400 mt-1">
                        {fieldErrors.interestedProgram}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-1.5 font-bold">
                      Preferred Training Location <span className="text-[#E50914]">*</span>
                    </label>
                    <select
                      required
                      value={formData.preferredLocation}
                      onChange={(e) => updateField('preferredLocation', e.target.value)}
                      className={inputClass('preferredLocation')}
                    >
                      {locationOptions.map((loc) => (
                        <option key={loc} value={loc} className="bg-[#151517]">
                          {loc}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.preferredLocation && (
                      <p className="text-[11px] text-red-400 mt-1">
                        {fieldErrors.preferredLocation}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-1.5 font-bold">
                    Preferred Training Slot{' '}
                    <span className="text-zinc-500 font-normal normal-case">(Optional)</span>
                  </label>
                  <select
                    value={formData.preferredSlot}
                    onChange={(e) => updateField('preferredSlot', e.target.value)}
                    className={inputClass('preferredSlot')}
                  >
                    <option value="" className="bg-[#151517]">
                      Select preferred batch timing
                    </option>
                    {TRAINING_SLOT_OPTIONS.map((slot) => (
                      <option key={slot} value={slot} className="bg-[#151517]">
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#CCCCCC] mb-1.5 font-bold">
                    Additional Information{' '}
                    <span className="text-zinc-500 font-normal normal-case">(Optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={formData.additionalInfo}
                    onChange={(e) => updateField('additionalInfo', e.target.value)}
                    placeholder="Share previous belt rank, fitness goals, medical notes, or preferred training batch..."
                    className={`${inputClass('additionalInfo')} resize-none`}
                  />
                </div>
              </div>

              {/* Submit Footer */}
              <div className="pt-3 border-t border-white/10 space-y-3">
                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  size="lg"
                  disabled={isSubmitting}
                  iconLeft={
                    isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )
                  }
                >
                  {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
                </Button>

                <p className="text-[11px] text-center text-zinc-400 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#E50914]" />
                  Your personal details are submitted privately to FSKAI Administration.
                </p>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
