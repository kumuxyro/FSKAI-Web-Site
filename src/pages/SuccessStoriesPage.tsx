import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '../layouts/PageLayout';
import StoriesHero from '../components/stories/StoriesHero';
import FeaturedStudentJourney from '../components/stories/FeaturedStudentJourney';
import SuccessStoriesGrid from '../components/stories/SuccessStoriesGrid';
import TestimonialsSection from '../components/stories/TestimonialsSection';
import AlumniWall from '../components/stories/AlumniWall';
import InstructorSpotlight from '../components/stories/InstructorSpotlight';
import StudentMilestonesTimeline from '../components/stories/StudentMilestonesTimeline';
import CommunityImpactSection from '../components/stories/CommunityImpactSection';
import StoriesFAQ from '../components/stories/StoriesFAQ';
import StoriesCTA from '../components/stories/StoriesCTA';
import SubmitStoryModal from '../components/stories/SubmitStoryModal';

export const SuccessStoriesPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  const handleExploreClick = () => {
    const section = document.getElementById('stories-grid');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJoinClick = () => {
    navigate('/contact');
  };

  return (
    <PageLayout
      title="Student Success Stories & Alumni | FSKAI"
      description="Inspiring journeys, national medalists, black belt alumni, and parent testimonials from Funakoshi Shotokan Karate Association International led by Sensei Sunil Gavaskar."
    >
      {/* 1. Hero Section */}
      <StoriesHero
        onExploreClick={handleExploreClick}
        onSubmitStoryClick={() => setIsSubmitModalOpen(true)}
      />

      {/* 2. Featured Student Journey (Documentary Spotlight) */}
      <FeaturedStudentJourney />

      {/* 3. Success Stories Filterable Grid & Detail Modals */}
      <SuccessStoriesGrid />

      {/* 4. Testimonials Section (Student, Parent, Alumni, Video) */}
      <TestimonialsSection />

      {/* 5. Black Belt Alumni Wall */}
      <AlumniWall />

      {/* 6. Instructor Spotlight */}
      <InstructorSpotlight />

      {/* 7. Student Belt Progression Milestones Timeline */}
      <StudentMilestonesTimeline />

      {/* 8. Community Impact & 30-Year Statistics */}
      <CommunityImpactSection />

      {/* 9. FAQ Section */}
      <StoriesFAQ />

      {/* 10. Final Call to Action */}
      <StoriesCTA
        onJoinClick={handleJoinClick}
        onSubmitClick={() => setIsSubmitModalOpen(true)}
      />

      {/* Story Submission Modal */}
      <SubmitStoryModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
      />
    </PageLayout>
  );
};

export default SuccessStoriesPage;
