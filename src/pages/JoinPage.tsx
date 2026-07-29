import React, { useState } from 'react';
import { PageLayout } from '../layouts/PageLayout';
import { JoinHero } from '../components/join/JoinHero';
import { MembershipCategories } from '../components/join/MembershipCategories';
import { AdmissionForm } from '../components/join/AdmissionForm';
import { TrialBooking } from '../components/join/TrialBooking';
import { AcademyInfo } from '../components/join/AcademyInfo';
import { AcademyLocationMap } from '../components/join/AcademyLocationMap';
import { WhyJoinFSKAI } from '../components/join/WhyJoinFSKAI';
import { JoinFAQ } from '../components/join/JoinFAQ';
import { BrochureDownload } from '../components/join/BrochureDownload';
import { JoinCTA } from '../components/join/JoinCTA';

export const JoinPage: React.FC = () => {
  const [selectedProgramId, setSelectedProgramId] = useState<string>('kids-program');

  const handleSelectCategory = (programId: string) => {
    setSelectedProgramId(programId);
    const formElem = document.getElementById('online-admission-form');
    if (formElem) {
      formElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <PageLayout
      title="JOIN FSKAI INTERNATIONAL"
      eyebrow="Official Membership & Admission Portal"
      subtitle="Begin your journey of discipline, confidence and excellence. Join an international Shotokan tradition recognized worldwide."
      badge="OFFICIAL ADMISSION"
      seoTitle="Join FSKAI International | Official Membership & Trial Class Portal"
    >
      {/* SECTION 1: HERO SECTION */}
      <JoinHero />

      {/* SECTION 2: MEMBERSHIP CATEGORIES */}
      <MembershipCategories onSelectCategory={handleSelectCategory} />

      {/* SECTION 3: ONLINE ADMISSION FORM */}
      <AdmissionForm initialProgramId={selectedProgramId} />

      {/* SECTION 4: TRIAL CLASS BOOKING */}
      <TrialBooking />

      {/* SECTION 5: ACADEMY INFORMATION */}
      <AcademyInfo />

      {/* SECTION 6: ACADEMY LOCATION MAP */}
      <AcademyLocationMap />

      {/* SECTION 7: WHY JOIN FSKAI */}
      <WhyJoinFSKAI />

      {/* SECTION 8: FREQUENTLY ASKED QUESTIONS */}
      <JoinFAQ />

      {/* SECTION 9: DOWNLOAD BROCHURE */}
      <BrochureDownload />

      {/* SECTION 10: FINAL CTA */}
      <JoinCTA />
    </PageLayout>
  );
};
