import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { VehicleGalleryItem } from '../data/vehicles';
import {
  MOTION_EASE,
  modalBackdropVariants,
  modalPanelVariants,
} from '../motion/config';
import { SafeImage } from './motion/MotionPrimitives';

interface VehicleGalleryProps {
  items: VehicleGalleryItem[];
  vehicleName: string;
}

const slideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 32 : -32,
    scale: 1.02,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.45, ease: MOTION_EASE.cinematic },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -24 : 24,
    transition: { duration: 0.25, ease: MOTION_EASE.smooth },
  }),
};

/**
 * Interactive vehicle gallery featuring directional stage transitions,
 * thumbnail selector, and full-screen keyboard-accessible lightbox modal.
 */
export const VehicleGallery: React.FC<VehicleGalleryProps> = ({
  items,
  vehicleName,
}) => {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setSlide([0, 1]);
    setLightboxOpen(false);
  }, [vehicleName]);

  const goPrev = useCallback(() => {
    setSlide(([prev]) => [(prev - 1 + items.length) % items.length, -1]);
  }, [items.length]);

  const goNext = useCallback(() => {
    setSlide(([prev]) => [(prev + 1) % items.length, 1]);
  }, [items.length]);

  const selectIndex = (idx: number) => {
    setSlide(([prev]) => [idx, idx >= prev ? 1 : -1]);
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, goPrev, goNext]);

  const activeItem = items[activeIndex] ?? items[0];

  return (
    <div className="space-y-4">
      {/* Main Display Frame */}
      <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#292D33] bg-[#111317]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeItem.id}
            custom={direction}
            variants={prefersReduced ? undefined : slideVariants}
            initial={prefersReduced ? false : 'enter'}
            animate="center"
            exit={prefersReduced ? undefined : 'exit'}
            className="h-full w-full"
          >
            <SafeImage
              src={activeItem.src}
              alt={activeItem.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Bottom Caption & Controls Overlay */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between bg-gradient-to-t from-[#08090B]/90 via-[#08090B]/40 to-transparent p-5 sm:p-7"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#3B82F6]">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </p>
            <p className="mt-1 font-display text-sm font-medium text-[#E8EAED] sm:text-base">
              {activeItem.caption}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Expand ${activeItem.caption} in lightbox`}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-sm border border-[#292D33] bg-[#08090B]/85 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E8EAED] backdrop-blur-sm transition-colors hover:border-[#3B82F6]"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[#3B82F6]" />
            <span className="hidden sm:inline">Expand</span>
          </button>
        </div>

        {/* Clickable Image Surface for Lightbox */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Open full view of ${activeItem.caption}`}
          className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-[#3B82F6]"
        />

        {/* Prev / Next Quick Controls */}
        <div className="absolute right-4 top-1/2 z-20 flex -translate-y-1/2 gap-2 sm:right-6">
          <motion.button
            type="button"
            whileTap={prefersReduced ? undefined : { scale: 0.94 }}
            onClick={goPrev}
            aria-label="Previous gallery image"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#292D33] bg-[#08090B]/80 text-[#E8EAED] backdrop-blur-sm transition-colors hover:border-[#3B82F6]"
          >
            <ChevronLeft className="h-4 w-4" />
          </motion.button>
          <motion.button
            type="button"
            whileTap={prefersReduced ? undefined : { scale: 0.94 }}
            onClick={goNext}
            aria-label="Next gallery image"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#292D33] bg-[#08090B]/80 text-[#E8EAED] backdrop-blur-sm transition-colors hover:border-[#3B82F6]"
          >
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <motion.button
              key={item.id}
              type="button"
              whileHover={prefersReduced ? undefined : { y: -6, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              onClick={() => selectIndex(idx)}
              aria-label={`Select gallery image ${idx + 1}: ${item.caption}`}
              aria-pressed={isActive}
              className={`group relative aspect-[16/10] overflow-hidden rounded-sm border transition-all duration-300 ${
                isActive
                  ? 'border-[#3B82F6] ring-1 ring-[#3B82F6]/40 shadow-[0_12px_28px_-6px_rgba(59,130,246,0.35)]'
                  : 'border-[#292D33] opacity-70 hover:opacity-100 hover:border-[#3B82F6] hover:shadow-[0_18px_36px_-8px_rgba(0,0,0,0.92),0_0_24px_-6px_rgba(59,130,246,0.3)]'
              }`}
            >
              <SafeImage
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </motion.button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${vehicleName} gallery lightbox`}
            variants={prefersReduced ? undefined : modalBackdropVariants}
            initial={prefersReduced ? false : 'hidden'}
            animate="visible"
            exit="exit"
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#08090B]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              variants={prefersReduced ? undefined : modalPanelVariants}
              initial={prefersReduced ? false : 'hidden'}
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-6xl flex-col overflow-hidden rounded-sm border border-[#292D33] bg-[#111317] shadow-[0_38px_90px_-15px_rgba(0,0,0,0.98),0_0_55px_-12px_rgba(59,130,246,0.34)]"
            >
              <div className="flex items-center justify-between border-b border-[#292D33] px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
                    {vehicleName}
                  </span>
                  <span className="text-[#292D33]">|</span>
                  <span className="text-xs text-[#9CA3AF] sm:text-sm">
                    {activeItem.caption}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close lightbox"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#292D33] bg-[#181B20] text-[#E8EAED] transition-colors hover:border-[#3B82F6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#08090B]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`lb-${activeItem.id}`}
                    custom={direction}
                    variants={prefersReduced ? undefined : slideVariants}
                    initial={prefersReduced ? false : 'enter'}
                    animate="center"
                    exit={prefersReduced ? undefined : 'exit'}
                    className="h-full w-full"
                  >
                    <SafeImage
                      src={activeItem.src}
                      alt={activeItem.alt}
                      className="h-full w-full object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-[#292D33] bg-[#08090B]/85 text-[#E8EAED] transition-colors hover:border-[#3B82F6]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-[#292D33] bg-[#08090B]/85 text-[#E8EAED] transition-colors hover:border-[#3B82F6]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-[#292D33] px-5 py-3 font-mono text-xs text-[#9CA3AF]">
                <span>
                  Image {activeIndex + 1} of {items.length}
                </span>
                <span className="hidden sm:inline">
                  Use Left / Right arrow keys or Esc to close
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
