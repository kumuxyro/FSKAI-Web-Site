import React, { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigation } from '../../contexts/NavigationContext';
import { ACADEMY_INFO } from '../../constants/academy';
import { X, ChevronRight, Phone, Shield, Zap } from 'lucide-react';
import { Button } from '../common/Button';
import { FskaiLogo } from '../common/FskaiLogo';

// Exact 13 items specified by prompt for the sliding drawer
const DRAWER_MENU_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Sensei Sunil Gavaskar', path: '/master' },
  { label: 'About FSKAI', path: '/about' },
  { label: 'Association Standards', path: '/academy' },
  { label: 'Programs', path: '/programs' },
  { label: 'Belt Progression', path: '/knowledge' },
  { label: 'Championships', path: '/achievements' },
  { label: 'Media Center', path: '/gallery' },
  { label: 'Events & Tournaments', path: '/events' },
  { label: 'Knowledge Hub', path: '/knowledge' },
  { label: 'Success Stories & Alumni', path: '/stories' },
  { label: 'Join FSKAI', path: '/join' },
  { label: 'Contact', path: '/contact' },
];

export const MobileDrawer: React.FC = () => {
  const { isMobileMenuOpen, closeMobileMenu, openTrialModal } = useNavigation();
  const location = useLocation();

  // Close drawer on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        closeMobileMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen, closeMobileMenu]);

  // Lock body scroll when open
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
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Blur Glass Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />

          {/* Right Sliding Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative ml-auto w-full max-w-sm sm:max-w-md bg-[#08080A]/95 border-l border-white/10 h-full flex flex-col justify-between p-6 sm:p-8 overflow-hidden z-10 shadow-[0_0_80px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
          >
            {/* Header with Official Logo */}
            <div className="flex items-center justify-between pb-5 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3">
                <FskaiLogo size="sm" />
                <span className="font-display-sports font-black text-xl tracking-widest text-white uppercase leading-none">
                  {ACADEMY_INFO.shortName}
                </span>
              </div>

              {/* Close (✕) Button */}
              <button
                onClick={closeMobileMenu}
                className="p-2.5 text-white/70 hover:text-white bg-white/5 hover:bg-[#E50914] rounded-lg transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav Menu Items List */}
            <div className="my-4 flex-1 overflow-y-auto pr-1 space-y-1 custom-scrollbar">
              <nav className="space-y-1" aria-label="Expanded Navigation">
                {DRAWER_MENU_ITEMS.map((item, index) => {
                  const isActive = location.pathname === item.path;

                  return (
                    <motion.div
                      key={`${item.path}-${index}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.025 + 0.05, duration: 0.2 }}
                    >
                      <NavLink
                        to={item.path}
                        onClick={closeMobileMenu}
                        className={({ isActive: linkActive }) => {
                          const active = linkActive || isActive;
                          return `group flex items-center justify-between px-4 py-3 rounded-xl text-sm font-sans font-bold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                            active
                              ? 'bg-[#E50914] text-white font-extrabold shadow-[0_4px_20px_rgba(229,9,20,0.4)]'
                              : 'text-white/80 hover:text-white hover:bg-white/5 hover:translate-x-1'
                          }`;
                        }}
                      >
                        <span className="truncate">{item.label}</span>
                        <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                      </NavLink>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Footer Actions */}
            <div className="pt-5 border-t border-white/10 shrink-0 space-y-4">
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

              <div className="flex flex-col gap-2 pt-1 text-xs text-white/50 font-sans">
                <div className="flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
                  <span className="truncate">Dedicated to {ACADEMY_INFO.masterName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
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
