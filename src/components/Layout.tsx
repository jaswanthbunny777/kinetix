import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { pageTransitionVariants } from '../motion/config';

interface LayoutProps {
  children: React.ReactNode;
}

/**
 * Animated main page container used inside the persistent Navbar/Footer shell.
 */
export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.main
      variants={prefersReduced ? undefined : pageTransitionVariants}
      initial={prefersReduced ? false : 'initial'}
      animate="animate"
      exit={prefersReduced ? undefined : 'exit'}
      className="flex-1"
    >
      {children}
    </motion.main>
  );
};
