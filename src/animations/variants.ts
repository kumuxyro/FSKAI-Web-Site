import { Variants } from 'motion/react';

// Custom Easing Curves
export const EASING_APPLE = [0.16, 1, 0.3, 1] as const;
export const EASING_SMOOTH = [0.25, 0.1, 0.25, 1.0] as const;

// Fade In Transition
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: EASING_APPLE },
  },
};

// Fade In Up Transition
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASING_APPLE },
  },
};

// Fade In Down Transition
export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASING_APPLE },
  },
};

// Scale / Zoom Entrance
export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: EASING_APPLE },
  },
};

// Stagger Container
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

// Slide In Left
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASING_APPLE },
  },
};

// Slide In Right
export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASING_APPLE },
  },
};

// Drawer Slide Variants
export const mobileDrawerVariants: Variants = {
  closed: {
    x: '100%',
    transition: { duration: 0.35, ease: [0.32, 0, 0.67, 0] },
  },
  open: {
    x: '0%',
    transition: { duration: 0.45, ease: EASING_APPLE },
  },
};

// Backdrop Fade
export const backdropVariants: Variants = {
  closed: { opacity: 0, pointerEvents: 'none' as const },
  open: { opacity: 1, pointerEvents: 'auto' as const, transition: { duration: 0.3 } },
};
