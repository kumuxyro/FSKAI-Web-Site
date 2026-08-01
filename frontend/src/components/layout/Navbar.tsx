import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useScrollDirection } from '../../hooks/useScrollDirection';
import { useNavigation } from '../../contexts/NavigationContext';
import { ACADEMY_INFO } from '../../constants/academy';
import { Menu, Zap } from 'lucide-react';
import { Button } from '../common/Button';
import { FskaiLogo } from '../common/FskaiLogo';

// Strict Desktop visible menu items
const PRIMARY_NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Programs', path: '/programs' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const { isAtTop, scrollDirection } = useScrollDirection();
  const { toggleMobileMenu, openTrialModal, isMobileMenuOpen } = useNavigation();
  const location = useLocation();

  // Hide header if scrolling down and past top
  const isHidden = scrollDirection === 'down' && !isAtTop;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isHidden ? '-translate-y-full' : 'translate-y-0'
      } ${
        isAtTop
          ? 'bg-gradient-to-b from-black/95 via-black/60 to-transparent py-3.5 sm:py-4 border-b border-transparent'
          : 'bg-[#050505]/95 backdrop-blur-2xl py-3 border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] rounded-md py-1 shrink-0"
          aria-label={`${ACADEMY_INFO.shortName} Home`}
        >
          {/* Uploaded FSKAI Shotokan Tiger Logo: 50-60px height on desktop, 40-45px height on mobile */}
          <FskaiLogo size="md" />
          <span className="font-display-sports font-black text-2xl sm:text-3xl tracking-widest text-[#FFFFFF] group-hover:text-[#E50914] transition-colors leading-none uppercase">
            FSKAI
          </span>
        </Link>

        {/* Desktop Navigation - Hidden on Mobile */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10" aria-label="Main Navigation">
          {PRIMARY_NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.path || (link.path === '/about' && location.pathname === '/academy');
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive: linkActive }) => {
                  const active = linkActive || isActive;
                  return `text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-200 relative py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] rounded-sm ${
                    active ? 'text-white font-bold' : 'text-[#B3B3B3] hover:text-white'
                  }`;
                }}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activePrimaryNavIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2.5px] bg-[#E50914] rounded-full shadow-[0_0_12px_rgba(229,9,20,0.9)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Actions & Top-Right Hamburger Toggle */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden sm:block">
            <Button
              variant="primary"
              size="sm"
              iconLeft={<Zap className="w-3.5 h-3.5 fill-current" />}
              onClick={() => openTrialModal()}
            >
              Join Association
            </Button>
          </div>

          {/* Top-Right Hamburger Button (Visible on ALL devices) */}
          <button
            onClick={toggleMobileMenu}
            className={`p-2.5 sm:p-2.5 rounded-lg border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] flex items-center justify-center group ${
              isMobileMenuOpen
                ? 'bg-[#E50914] text-white border-[#E50914] shadow-[0_0_15px_rgba(229,9,20,0.6)]'
                : 'text-white/90 hover:text-white bg-white/5 hover:bg-[#E50914]/20 border-white/10 hover:border-[#E50914]/50'
            }`}
            aria-label="Open full menu"
            aria-expanded={isMobileMenuOpen}
          >
            <Menu className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-105 transition-transform" />
          </button>
        </div>
      </div>
    </header>
  );
};
