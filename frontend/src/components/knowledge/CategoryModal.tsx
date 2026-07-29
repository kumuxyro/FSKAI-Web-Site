import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';
import { KnowledgeCategory } from '../../types/knowledge';
import { Button } from '../common/Button';

interface CategoryModalProps {
  category: KnowledgeCategory | null;
  onClose: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const CategoryModal: React.FC<CategoryModalProps> = ({
  category,
  onClose,
  onNavigateToSection
}) => {
  if (!category) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#050505]/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-[#0F0F12] border border-[#2A2A2A] rounded-2xl p-6 sm:p-8 shadow-2xl z-10 space-y-6 max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-[#1A1A1E] text-[#B3B3B3] hover:text-[#FFFFFF] hover:bg-[#E50914] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badge & Title */}
          <div className="space-y-2 pr-8">
            <span className="inline-block px-3 py-1 rounded-full bg-[#E50914]/20 border border-[#E50914]/40 text-[#E50914] text-xs font-sans font-extrabold uppercase tracking-widest">
              {category.badge}
            </span>
            <h2 className="font-display-sports font-black text-2xl sm:text-3xl text-[#FFFFFF] uppercase tracking-wide">
              {category.title}
            </h2>
            <p className="text-sm font-sans font-semibold text-[#E50914]">
              {category.subtitle}
            </p>
          </div>

          {/* Overview */}
          <div className="p-4 rounded-xl bg-[#141418] border border-[#2A2A2E] text-sm text-[#CCCCCC] leading-relaxed">
            {category.longContent || category.description}
          </div>

          {/* Key Takeaways */}
          {category.keyTakeaways && (
            <div className="space-y-3">
              <h3 className="text-xs font-sans font-extrabold text-[#FFFFFF] uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E50914]" />
                Key Knowledge Points
              </h3>
              <ul className="space-y-2">
                {category.keyTakeaways.map((point, index) => (
                  <li key={index} className="flex items-start gap-3 text-xs sm:text-sm text-[#B3B3B3]">
                    <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Footer Actions */}
          <div className="pt-4 border-t border-[#2A2A2E] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#808080] font-sans">
              FSKAI International Academic Archive
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Button
                variant="secondary"
                size="sm"
                onClick={onClose}
                className="w-1/2 sm:w-auto"
              >
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                iconRight={<ArrowRight className="w-4 h-4" />}
                onClick={() => {
                  onClose();
                  onNavigateToSection(category.id);
                }}
                className="w-1/2 sm:w-auto shadow-[0_0_15px_rgba(229,9,20,0.3)]"
              >
                Explore Deeply
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
