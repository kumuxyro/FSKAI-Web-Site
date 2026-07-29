import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useScrollDirection } from '../../hooks/useScrollDirection';
import { useNavigation } from '../../contexts/NavigationContext';
import { NAV_LINKS, ACADEMY_INFO } from '../../constants/academy';
import { Menu, Zap } from 'lucide-react';
import { Button } from '../common/Button';

export const Navbar: React.FC = () => {
  const { isAtTop, scrollDirection } = useScrollDirection();
  const { toggleMobileMenu, openTrialModal } = useNavigation();
  const location = useLocation();

  // Hide header if scrolling down and past initial 100px, otherwise show
  const isHidden = scrollDirection === 'down' && !isAtTop;

  // Primary desktop nav items (first 7 links)
  const desktopNavLinks = NAV_LINKS.slice(0, 7);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isHidden ? '-translate-y-full' : 'translate-y-0'
      } ${
        isAtTop
          ? 'bg-transparent py-4 sm:py-5 border-b border-transparent'
          : 'bg-[#050505]/90 backdrop-blur-xl py-3 border-b border-[#2A2A2A] shadow-2xl'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] rounded-md p-1"
          aria-label={`${ACADEMY_INFO.shortName} Home`}
        >
          <div className="w-10 h-10 rounded-md bg-[#E50914] flex items-center justify-center text-white font-display-sports font-black text-xl tracking-wider shadow-[0_0_20px_rgba(229,9,20,0.5)] group-hover:scale-105 transition-transform duration-300">
            FS
          </div>
          <div className="flex flex-col">
            <span className="font-display-sports font-extrabold text-lg sm:text-2xl tracking-wider text-[#FFFFFF] group-hover:text-[#E50914] transition-colors leading-none uppercase">
              FSKAI
            </span>
            <span className="text-[10px] tracking-[0.2em] text-[#E50914] font-sans font-extrabold uppercase hidden sm:block">
              {ACADEMY_INFO.masterName}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-2 xl:gap-5" aria-label="Main Navigation">
          {desktopNavLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive: linkActive }) =>
                  `text-xs tracking-[0.14em] font-sans font-bold uppercase transition-colors relative py-2 px-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                    linkActive ? 'text-[#E50914] font-extrabold' : 'text-[#B3B3B3] hover:text-[#FFFFFF]'
                  }`
                }
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#E50914] rounded-full shadow-[0_0_10px_rgba(229,9,20,0.8)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Action Button & Mobile Toggle */}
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

          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2.5 text-[#FFFFFF] hover:text-[#E50914] bg-[#141416] hover:bg-[#1A1A1D] border border-[#2A2A2A] rounded-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
          >
            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

