import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '../motion/config';
import { BRAND_IMAGES } from '../data/vehicles';

interface LoadingScreenProps {
  isVisible: boolean;
  onComplete: () => void;
}

const BRAND_TITLE = 'KINETIX MOTORS';

/**
 * Multi-stage cinematic luxury automotive brand introduction:
 * 1. Crest stroke draw
 * 2. Electric-blue laser sweep
 * 3. Character-by-character wordmark reveal
 * 4. Tagline entrance & hypercar silhouette slit-mask illumination
 * 5. Split-curtain reveal into the live 3D hero
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  isVisible,
  onComplete,
}) => {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isVisible) return;

    const minDisplayMs = prefersReduced ? 180 : 1450;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      onComplete();
    };

    const timer = window.setTimeout(finish, minDisplayMs);
    return () => window.clearTimeout(timer);
  }, [isVisible, onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="kinetix-cinematic-intro"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0, transition: { duration: 0.25 } }
              : {
                  clipPath: 'inset(0% 0% 100% 0%)',
                  transition: { duration: 0.72, ease: MOTION_EASE.cinematic },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#08090B] px-6"
          aria-label="Loading Kinetix Motors"
          role="status"
        >
          {/* Vehicle Silhouette Masked Backdrop */}
          {!prefersReduced && (
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(48% 0% 48% 0%)', scale: 1.08 }}
              animate={{
                opacity: 0.42,
                clipPath: 'inset(12% 0% 12% 0%)',
                scale: 1,
              }}
              transition={{ duration: 1.05, delay: 0.35, ease: MOTION_EASE.cinematic }}
              className="pointer-events-none absolute inset-0"
            >
              <img
                src={BRAND_IMAGES.brandIntro}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/60 to-[#08090B]" />
            </motion.div>
          )}

          {/* Electric-Blue Laser Light Sweep */}
          {!prefersReduced && (
            <motion.div
              initial={{ x: '-110%', opacity: 0 }}
              animate={{ x: '110%', opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.95, delay: 0.18, ease: MOTION_EASE.precision }}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 h-[2px] w-2/3 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent blur-[1px]"
            />
          )}

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Animated SVG Geometric Crest */}
            <svg
              width="54"
              height="38"
              viewBox="0 0 36 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="mb-6"
            >
              <motion.path
                d="M2 22L11.5 4H16.5L7 22H2Z"
                stroke="#E8EAED"
                strokeWidth="1.2"
                fill="rgba(232,234,237,0.9)"
                initial={
                  prefersReduced
                    ? { pathLength: 1, fillOpacity: 1 }
                    : { pathLength: 0, fillOpacity: 0 }
                }
                animate={{ pathLength: 1, fillOpacity: 1 }}
                transition={{ duration: 0.55, ease: MOTION_EASE.precision }}
              />
              <motion.path
                d="M13 14.5L23.5 4H30L18.2 15.2L29.5 22H23.2L13 14.5Z"
                stroke="#E8EAED"
                strokeWidth="1.2"
                fill="rgba(232,234,237,0.9)"
                initial={
                  prefersReduced
                    ? { pathLength: 1, fillOpacity: 1 }
                    : { pathLength: 0, fillOpacity: 0 }
                }
                animate={{ pathLength: 1, fillOpacity: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: MOTION_EASE.precision }}
              />
              <motion.path
                d="M28.5 4H34L30.5 7.5H25L28.5 4Z"
                fill="#3B82F6"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: 0.35, ease: MOTION_EASE.precision }}
              />
            </svg>

            {/* Character-by-character Brand Wordmark */}
            <div
              className="flex flex-wrap justify-center overflow-hidden font-display text-xl font-semibold uppercase tracking-[0.28em] text-[#E8EAED] sm:text-3xl"
              aria-label={BRAND_TITLE}
            >
              {BRAND_TITLE.split('').map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReduced ? 0 : 0.22 + idx * 0.025,
                    ease: MOTION_EASE.precision,
                  }}
                  className={char === ' ' ? 'w-3 sm:w-4' : 'inline-block'}
                >
                  {char}
                </motion.span>
              ))}
            </div>

            {/* Tagline Reveal */}
            <div className="mt-3 overflow-hidden">
              <motion.p
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReduced ? 0 : 0.65,
                  ease: MOTION_EASE.cinematic,
                }}
                className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9CA3AF] sm:text-xs"
              >
                Where Performance Meets Precision.
              </motion.p>
            </div>

            {/* Expanding Precision Bar */}
            <div className="mt-8 h-[1.5px] w-56 overflow-hidden bg-[#292D33]">
              <motion.div
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReduced ? 0.12 : 1.15,
                  delay: 0.1,
                  ease: MOTION_EASE.precision,
                }}
                className="h-full w-full bg-gradient-to-r from-[#3B82F6] via-[#E8EAED] to-[#3B82F6]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
