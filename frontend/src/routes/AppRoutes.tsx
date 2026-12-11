import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { HomePage } from '../pages/HomePage';
import { MasterBioPage } from '../pages/MasterBioPage';
import { PhilosophyPage } from '../pages/PhilosophyPage';
import { ProgramsPage } from '../pages/ProgramsPage';
import { AchievementsPage } from '../pages/AchievementsPage';
import { GalleryPage } from '../pages/GalleryPage';
import { LocationsPage } from '../pages/LocationsPage';
import { ContactPage } from '../pages/ContactPage';
import { EventsPage } from '../pages/EventsPage';
import { SuccessStoriesPage } from '../pages/SuccessStoriesPage';
import { FAQPage } from '../pages/FAQPage';
import { KarateKnowledgeHubPage } from '../pages/KarateKnowledgeHubPage';
import { NotFoundPage } from '../pages/NotFoundPage';

// Admin CMS Imports
import { AdminLayout } from '../components/admin/layout/AdminLayout';
import { AdminLoginPage } from '../pages/admin/AdminLoginPage';
import { AdminDashboardOverview } from '../pages/admin/AdminDashboardOverview';
import { AdminAnnouncementsPage } from '../pages/admin/AdminAnnouncementsPage';
import { AdminEventsPage } from '../pages/admin/AdminEventsPage';
import { AdminGalleryPage } from '../pages/admin/AdminGalleryPage';
import { AdminProgramsPage } from '../pages/admin/AdminProgramsPage';
import { AdminAchievementsPage } from '../pages/admin/AdminAchievementsPage';
import { AdminStoriesPage } from '../pages/admin/AdminStoriesPage';
import { AdminInstructorsPage } from '../pages/admin/AdminInstructorsPage';
import { AdminLocationsPage } from '../pages/admin/AdminLocationsPage';
import { AdminFAQsPage } from '../pages/admin/AdminFAQsPage';
import { AdminHeroBannersPage } from '../pages/admin/AdminHeroBannersPage';
import { AdminHomepageSectionsPage } from '../pages/admin/AdminHomepageSectionsPage';
import { AdminNavigationPage } from '../pages/admin/AdminNavigationPage';
import { AdminSEOPage } from '../pages/admin/AdminSEOPage';
import { AdminRolesPage } from '../pages/admin/AdminRolesPage';
import { AdminMembersPage } from '../pages/admin/AdminMembersPage';
import { AdminAdmissionsPage } from '../pages/admin/AdminAdmissionsPage';
import { AdminContactsPage } from '../pages/admin/AdminContactsPage';
import { AdminActivityLogsPage } from '../pages/admin/AdminActivityLogsPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Site Routes */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="master" element={<MasterBioPage />} />
        <Route path="academy" element={<PhilosophyPage />} />
        <Route path="about" element={<PhilosophyPage />} />
        <Route path="programs" element={<ProgramsPage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="tournaments" element={<EventsPage />} />
        <Route path="seminars" element={<EventsPage />} />
        <Route path="stories" element={<SuccessStoriesPage />} />
        <Route path="alumni" element={<SuccessStoriesPage />} />
        <Route path="success-stories" element={<SuccessStoriesPage />} />
        <Route path="achievements" element={<AchievementsPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="media" element={<GalleryPage />} />
        <Route path="locations" element={<LocationsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="join" element={<ContactPage />} />
        <Route path="faq" element={<FAQPage />} />
        <Route path="knowledge" element={<KarateKnowledgeHubPage />} />
        <Route path="knowledge-hub" element={<KarateKnowledgeHubPage />} />
        <Route path="library" element={<KarateKnowledgeHubPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Admin CMS Routes */}
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardOverview />} />
        <Route path="admissions" element={<AdminAdmissionsPage />} />
        <Route path="members" element={<AdminMembersPage />} />
        <Route path="contacts" element={<AdminContactsPage />} />
        <Route path="announcements" element={<AdminAnnouncementsPage />} />
        <Route path="events" element={<AdminEventsPage />} />
        <Route path="media" element={<AdminGalleryPage />} />
        <Route path="programs" element={<AdminProgramsPage />} />
        <Route path="achievements" element={<AdminAchievementsPage />} />
        <Route path="stories" element={<AdminStoriesPage />} />
        <Route path="instructors" element={<AdminInstructorsPage />} />
        <Route path="locations" element={<AdminLocationsPage />} />
        <Route path="faqs" element={<AdminFAQsPage />} />
        <Route path="hero-banners" element={<AdminHeroBannersPage />} />
        <Route path="homepage-sections" element={<AdminHomepageSectionsPage />} />
        <Route path="navigation" element={<AdminNavigationPage />} />
        <Route path="seo" element={<AdminSEOPage />} />
        <Route path="roles" element={<AdminRolesPage />} />
        <Route path="logs" element={<AdminActivityLogsPage />} />
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Route>
    </Routes>
  );
};
