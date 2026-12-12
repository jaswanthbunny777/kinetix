import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { SafeImage, TiltCard3D } from './motion/MotionPrimitives';
import { useImageModal } from './ImageModalProvider';
import type { VehicleModel } from '../data/vehicles';

interface VehicleCardProps {
  vehicle: VehicleModel;
}

/**
 * High-elevation 3D-tilted vehicle collection card with dramatic pop-up lift,
 * layered electric-blue & obsidian shadow glow, metallic sheen sweep, and expand action.
 */
export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const { openImage } = useImageModal();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <TiltCard3D maxTilt={6.5}>
      <motion.article
        ref={cardRef}
        whileHover={prefersReduced ? undefined : { y: -14, scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
        className="vehicle-collection-card group relative flex h-full flex-col overflow-hidden rounded-sm border border-[#292D33] bg-[#181B20] transition-all duration-300 hover:border-[#3B82F6] hover:shadow-[0_34px_70px_-14px_rgba(0,0,0,0.96),0_0_42px_-8px_rgba(59,130,246,0.38)]"
      >
        {/* Metallic diagonal sheen sweep on hover */}
        {!prefersReduced && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-full z-20 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#E8EAED]/8 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[350%]"
          />
        )}

        <Link
          to={`/vehicles/${vehicle.slug}`}
          className="flex flex-1 flex-col focus-visible:outline-[#3B82F6]"
        >
          {/* Independent Parallax Image Frame */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111317]">
            <motion.div
              style={prefersReduced ? undefined : { y: imageY }}
              className="h-[116%] w-full -mt-[8%]"
            >
              <SafeImage
                src={vehicle.heroImage}
                alt={`${vehicle.name} — ${vehicle.category}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </motion.div>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#181B20] via-transparent to-transparent opacity-80"
            />
            <span className="absolute left-5 top-5 rounded-sm border border-[#292D33] bg-[#08090B]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8EAED] backdrop-blur-sm transition-colors group-hover:border-[#3B82F6]/60">
              {vehicle.badge}
            </span>

            {/* Quick Enlarge Button */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openImage({
                  src: vehicle.heroImage,
                  alt: `${vehicle.name} — ${vehicle.category}`,
                  title: vehicle.name,
                  subtitle: vehicle.category,
                  caption: vehicle.shortDescription,
                });
              }}
              aria-label={`Enlarge ${vehicle.name} image`}
              className="absolute right-4 top-4 z-30 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#292D33] bg-[#08090B]/85 text-[#E8EAED] opacity-0 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#3B82F6] hover:text-[#3B82F6] group-hover:opacity-100"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Content */}
          <div className="relative flex flex-1 flex-col justify-between p-7">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-[#3B82F6] transition-transform duration-500 ease-out group-hover:scale-x-100"
            />

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3B82F6]">
                {vehicle.category}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-wide text-[#E8EAED] transition-colors group-hover:text-white">
                {vehicle.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                {vehicle.shortDescription}
              </p>
            </div>

            <div className="mt-7">
              <div className="grid grid-cols-3 gap-3 border-y border-[#292D33] py-4 transition-colors group-hover:border-[#3B82F6]/30">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF]">
                    Power
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-[#E8EAED]">
                    {vehicle.specs.power}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF]">
                    0–100 km/h
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-[#E8EAED]">
                    {vehicle.specs.accelerationShort}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF]">
                    Range
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-[#E8EAED]">
                    {vehicle.specs.range}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-[#E8EAED] transition-colors group-hover:text-[#3B82F6]">
                <span>Explore Vehicle</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>
          </div>
        </Link>
      </motion.article>
    </TiltCard3D>
  );
};
