import type { Variants, Transition } from 'framer-motion';

/**
 * Centralized Motion Configuration for KINETIX MOTORS.
 * Keeps timing, easing, distance, and viewport triggers unified across all pages.
 */
export const MOTION_EASE = {
  cinematic: [0.22, 1, 0.36, 1] as const,
  precision: [0.16, 1, 0.3, 1] as const,
  smooth: [0.4, 0, 0.2, 1] as const,
};

export const MOTION_DURATION = {
  fast: 0.28,
  base: 0.55,
  slow: 0.85,
  hero: 1.05,
} as const;

export const MOTION_STAGGER = {
  fast: 0.06,
  base: 0.1,
  slow: 0.14,
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.16,
} as const;

export const TRANSITION_CINEMATIC: Transition = {
  duration: MOTION_DURATION.slow,
  ease: MOTION_EASE.cinematic,
};

export const TRANSITION_PRECISION: Transition = {
  duration: MOTION_DURATION.base,
  ease: MOTION_EASE.precision,
};

export const pageTransitionVariants: Variants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: MOTION_EASE.cinematic,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.22,
      ease: MOTION_EASE.smooth,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (stagger = MOTION_STAGGER.base) => ({
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.05,
    },
  }),
};

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.base,
      ease: MOTION_EASE.cinematic,
    },
  },
};

export const textMaskVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 34,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.slow,
      ease: MOTION_EASE.precision,
    },
  },
};

export const imageRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.06,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: MOTION_DURATION.hero,
      ease: MOTION_EASE.cinematic,
    },
  },
};

export const lineDrawVariants: Variants = {
  hidden: {
    scaleX: 0,
    originX: 0,
  },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.75,
      ease: MOTION_EASE.precision,
    },
  },
};

export const modalBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.28, ease: MOTION_EASE.smooth },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.22, ease: MOTION_EASE.smooth },
  },
};

export const modalPanelVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    y: 12,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.36, ease: MOTION_EASE.cinematic },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 8,
    transition: { duration: 0.22, ease: MOTION_EASE.smooth },
  },
};
