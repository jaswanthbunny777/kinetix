import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { MOTION_EASE } from '../motion/config';
import { BrandMark } from './BrandMark';

export interface ModalImagePayload {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  caption?: string;
}

interface ImageModalContextValue {
  openImage: (payload: ModalImagePayload) => void;
  closeImage: () => void;
}

const ImageModalContext = createContext<ImageModalContextValue>({
  openImage: () => {},
  closeImage: () => {},
});

export const useImageModal = () => useContext(ImageModalContext);

/**
 * Instagram-post-inspired centered studio lightbox viewer for expanding any
 * editorial or vehicle photograph on click.
 */
export const ImageModalProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [activeImage, setActiveImage] = useState<ModalImagePayload | null>(null);
  const prefersReduced = useReducedMotion();

  const openImage = useCallback((payload: ModalImagePayload) => {
    setActiveImage(payload);
  }, []);

  const closeImage = useCallback(() => {
    setActiveImage(null);
  }, []);

  useEffect(() => {
    if (!activeImage) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeImage();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeImage, closeImage]);

  return (
    <ImageModalContext.Provider value={{ openImage, closeImage }}>
      {children}

      <AnimatePresence>
        {activeImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.title || 'Enlarged studio image'}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE.smooth }}
            onClick={closeImage}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#08090B]/92 p-4 backdrop-blur-lg sm:p-8"
          >
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.84, y: 24 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, y: 14 }
              }
              transition={
                prefersReduced
                  ? { duration: 0.15 }
                  : { type: 'spring', stiffness: 310, damping: 26, mass: 0.7 }
              }
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-[#292D33] bg-[#111317] shadow-[0_36px_90px_-15px_rgba(0,0,0,0.98),0_0_55px_-12px_rgba(59,130,246,0.32)]"
            >
              {/* Electric-blue top accent hairline */}
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent"
              />

              {/* Post Header */}
              <div className="flex items-center justify-between border-b border-[#292D33] px-5 py-3.5 sm:px-6">
                <div className="flex items-center gap-3.5">
                  <BrandMark compact />
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#E8EAED] sm:text-sm">
                      {activeImage.title || 'KINETIX MOTORS'}
                    </p>
                    {activeImage.subtitle && (
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#3B82F6]">
                        {activeImage.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={prefersReduced ? undefined : { scale: 1.08, rotate: 90 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                  transition={{ duration: 0.2 }}
                  onClick={closeImage}
                  aria-label="Close enlarged view"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#292D33] bg-[#181B20] text-[#E8EAED] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              {/* Enlarged Image Stage */}
              <div className="flex items-center justify-center bg-[#08090B] p-2 sm:p-4">
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="max-h-[70vh] w-auto max-w-full rounded-sm object-contain"
                />
              </div>

              {/* Post Caption Bar */}
              <div className="flex flex-col gap-2 border-t border-[#292D33] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <p className="text-xs leading-relaxed text-[#E8EAED]/90 sm:text-sm">
                  {activeImage.caption || activeImage.alt}
                </p>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF]">
                  Esc or Click Outside
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ImageModalContext.Provider>
  );
};
