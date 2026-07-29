import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigation } from '../../contexts/NavigationContext';
import { NAV_LINKS, ACADEMY_INFO } from '../../constants/academy';
import { X, ChevronRight, Phone, Shield, Zap } from 'lucide-react';
import { Button } from '../common/Button';

export const MobileDrawer: React.FC = () => {
  const { isMobileMenuOpen, closeMobileMenu, openTrialModal } = useNavigation();

  // Handle ESC key press to close drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        closeMobileMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen, closeMobileMenu]);

  // Prevent scroll on body when drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative ml-auto w-full max-w-xs sm:max-w-sm bg-[#0A0A0C] border-l border-[#2A2A2A] h-full flex flex-col justify-between p-6 overflow-y-auto z-10 shadow-2xl"
          >
            {/* Header */}
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#2A2A2A]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#E50914] flex items-center justify-center text-white font-display-sports font-black text-lg shadow-[0_0_15px_rgba(229,9,20,0.5)]">
                    FS
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display-sports font-black text-lg tracking-wider text-[#FFFFFF] uppercase leading-none">
                      {ACADEMY_INFO.shortName}
                    </span>
                    <span className="text-[9px] uppercase tracking-widest text-[#E50914] font-bold">
                      {ACADEMY_INFO.masterName}
                    </span>
                  </div>
                </div>
                <button
                  onClick={closeMobileMenu}
                  className="p-2.5 text-[#B3B3B3] hover:text-[#FFFFFF] bg-[#141416] hover:bg-[#E50914] rounded-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav Items */}
              <nav className="mt-6 space-y-1.5" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `flex items-center justify-between min-h-[44px] px-3.5 py-2.5 rounded-lg text-xs font-sans font-extrabold tracking-wider uppercase transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                        isActive
                          ? 'bg-[#E50914] text-white font-black shadow-[0_4px_15px_rgba(229,9,20,0.4)]'
                          : 'text-[#B3B3B3] hover:text-[#FFFFFF] hover:bg-[#18181B]'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 opacity-60 shrink-0" />
                  </NavLink>
                ))}
              </nav>
            </div>

            {/* Footer Actions */}
            <div className="pt-6 mt-6 border-t border-[#2A2A2A] space-y-4">
              <Button
                variant="primary"
                fullWidth
                size="md"
                iconLeft={<Zap className="w-4 h-4 fill-current" />}
                onClick={() => {
                  closeMobileMenu();
                  openTrialModal();
                }}
              >
                Join Association
              </Button>

              <div className="flex flex-col gap-2 pt-1 text-xs text-[#B3B3B3]">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#E50914] shrink-0" />
                  <span className="truncate">Dedicated to {ACADEMY_INFO.masterName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#E50914] shrink-0" />
                  <span>{ACADEMY_INFO.contactPhone}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

