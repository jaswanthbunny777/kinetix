import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MOTION_EASE } from '../motion/config';
import { SafeImage, TiltCard3D } from './motion/MotionPrimitives';
import type { VehicleModel } from '../data/vehicles';

interface VehicleCardProps {
  vehicle: VehicleModel;
}

/**
 * Interactive 3D-tilted vehicle collection card where the studio image translates
 * independently inside its masked frame on scroll and zooms cleanly on hover.
 */
export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <TiltCard3D maxTilt={5}>
      <motion.article
        ref={cardRef}
        whileHover={prefersReduced ? undefined : { y: -6 }}
        transition={{ duration: 0.35, ease: MOTION_EASE.cinematic }}
        className="vehicle-collection-card group relative flex h-full flex-col overflow-hidden rounded-sm border border-[#292D33] bg-[#181B20] transition-colors duration-300 hover:border-[#3B82F6]/80"
      >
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
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#181B20] via-transparent to-transparent opacity-80"
            />
            <span className="absolute left-5 top-5 rounded-sm border border-[#292D33] bg-[#08090B]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8EAED] backdrop-blur-sm">
              {vehicle.badge}
            </span>
          </div>

          {/* Content */}
          <div className="relative flex flex-1 flex-col justify-between p-7">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#3B82F6] transition-transform duration-500 ease-out group-hover:scale-x-100"
            />

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3B82F6]">
                {vehicle.category}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-wide text-[#E8EAED]">
                {vehicle.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                {vehicle.shortDescription}
              </p>
            </div>

            <div className="mt-7">
              <div className="grid grid-cols-3 gap-3 border-y border-[#292D33] py-4">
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
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </div>
        </Link>
      </motion.article>
    </TiltCard3D>
  );
};
