import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MOTION_EASE } from '../motion/config';

interface ActionButtonProps {
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

/**
 * Interactive Kinetix Motors CTA with magnetic pointer tracking on desktop,
 * animated electric-blue fill sweep, animated border highlight, and press feedback.
 */
export const ActionButton: React.FC<ActionButtonProps> = ({
  to,
  onClick,
  type = 'button',
  variant = 'primary',
  children,
  className = '',
  disabled = false,
  icon,
}) => {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 280, damping: 20, mass: 0.4 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || disabled || e.pointerType === 'touch') return;
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    rawX.set(Math.max(-8, Math.min(8, offsetX)));
    rawY.set(Math.max(-6, Math.min(6, offsetY)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-sm px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-[#3B82F6] disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-[#3B82F6] text-[#E8EAED] border border-[#3B82F6] hover:border-[#60A5FA]',
    secondary:
      'bg-[#111317]/85 text-[#E8EAED] border border-[#292D33] hover:border-[#3B82F6]',
    ghost:
      'bg-transparent text-[#E8EAED] border border-[#292D33]/80 hover:border-[#E8EAED]/70',
  }[variant];

  const innerContent = (
    <>
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 ${
            variant === 'primary'
              ? 'bg-[#2563EB]'
              : 'bg-[#3B82F6]/15'
          }`}
        />
      )}
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5">
        {icon ?? <ArrowRight className="h-4 w-4" />}
      </span>
      {!prefersReduced && variant !== 'primary' && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#3B82F6] transition-transform duration-300 group-hover:scale-x-100"
        />
      )}
    </>
  );

  if (to) {
    return (
      <motion.div
        ref={wrapperRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={prefersReduced ? undefined : { x, y }}
        whileTap={prefersReduced ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.18, ease: MOTION_EASE.precision }}
        className="inline-block"
      >
        <Link to={to} className={`${baseStyles} ${variantStyles} ${className}`}>
          {innerContent}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={prefersReduced ? undefined : { x, y }}
      whileTap={prefersReduced || disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18, ease: MOTION_EASE.precision }}
      className="inline-block"
    >
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        {innerContent}
      </button>
    </motion.div>
  );
};
