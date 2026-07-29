import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { MobileDrawer } from '../components/layout/MobileDrawer';
import { TrialModal } from '../components/common/TrialModal';
import { ScrollToTop } from '../components/common/ScrollToTop';
import { BackToTop } from '../components/common/BackToTop';

export const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0B] text-[#FAFAFA] font-sans selection:bg-[#C5A059] selection:text-[#0A0A0B]">
      <ScrollToTop />
      <Navbar />
      <MobileDrawer />
      <TrialModal />

      <div className="flex-grow">
        <Outlet />
      </div>

      <Footer />
      <BackToTop />
    </div>
  );
};
