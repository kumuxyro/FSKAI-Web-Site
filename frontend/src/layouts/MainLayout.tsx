import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { MobileDrawer } from '../components/layout/MobileDrawer';
import { TrialModal } from '../components/common/TrialModal';
import { ScrollToTop } from '../components/common/ScrollToTop';
import { BackToTop } from '../components/common/BackToTop';
import { LoadingScreen } from '../components/common/LoadingScreen';

export const MainLayout: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (robotsMeta) {
      robotsMeta.content = 'index, follow';
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#FAFAFA] font-sans selection:bg-[#E50914] selection:text-white">
      {/* Initial Premium Loading Animation */}
      {isLoading && (
        <LoadingScreen onLoadingComplete={() => setIsLoading(false)} duration={1500} />
      )}

      <ScrollToTop />
      <Navbar />
      <MobileDrawer />
      <TrialModal />

      <div className="flex-grow pt-16">
        <Outlet />
      </div>

      <Footer />
      <BackToTop />
    </div>
  );
};
