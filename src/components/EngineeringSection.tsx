import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Wind, Zap, Cpu, Maximize2 } from 'lucide-react';
import { MOTION_EASE } from '../motion/config';
import {
  AccentLine,
  SafeImage,
  SplitTextReveal,
  TiltCard3D,
} from './motion/MotionPrimitives';
import { useImageModal } from './ImageModalProvider';
import x1AeroDetail from '../assets/images/x1-aero-detail.jpg';
import brandIntroImg from '../assets/images/brand-intro.jpg';
import x1Interior from '../assets/images/x1-interior.jpg';

gsap.registerPlugin(ScrollTrigger);

const ENGINEERING_PILLARS = [
  {
    index: '01',
    title: 'Aerodynamics',
    description:
      'Every surface is shaped to reduce resistance and maximise stability.',
    metric: 'Active Venturi Channels',
    telemetry: 'Cd 0.19 · Adaptive Ground Effect',
    image: x1AeroDetail,
    imageAlt: 'Kinetix active carbon diffuser and aerodynamic channels',
    icon: Wind,
  },
  {
    index: '02',
    title: 'Electric Performance',
    description:
      'Instant electric power engineered for extraordinary responsiveness.',
    metric: 'Quad-Motor Torque Vectoring',
    telemetry: '900V Architecture · 1ms Response',
    image: brandIntroImg,
    imageAlt: 'Sculpted dark silhouette of the Kinetix electric hypercar',
    icon: Zap,
  },
  {
    index: '03',
    title: 'Intelligent Engineering',
    description:
      'Advanced technology working in harmony with precision-built performance.',
    metric: 'Carbon Monocoque Architecture',
    telemetry: 'Predictive Chassis Kinematics',
    image: x1Interior,
    imageAlt: 'Kinetix forged carbon cockpit and minimalist telemetry display',
    icon: Cpu,
  },
];

export const EngineeringSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const progressRailRef = useRef<HTMLDivElement>(null);
  const stageCardsRef = useRef<HTMLDivElement>(null);
  const { openImage } = useImageModal();

  useEffect(() => {
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (sectionRef.current && progressRailRef.current) {
        gsap.fromTo(
          progressRailRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: stageCardsRef.current,
              start: 'top 75%',
              end: 'bottom 55%',
              scrub: true,
            },
          }
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>('.eng-pillar-card');
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0.35, x: 24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 78%',
              end: 'bottom 45%',
              onEnter: () => setActiveStage(idx),
              onEnterBack: () => setActiveStage(idx),
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const activePillar = ENGINEERING_PILLARS[activeStage];

  return (
    <section
      id="engineering"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#292D33]/70 bg-[#111317] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.28em] text-[#3B82F6]">
            Engineering Philosophy
          </p>
          <SplitTextReveal
            as="h2"
            text="Precision Is Our Performance."
            className="font-display text-3xl font-semibold tracking-tight text-[#E8EAED] sm:text-5xl"
          />
          <AccentLine className="mt-6 w-36" />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Stage Visual — Clickable to enlarge + pop-up hover */}
          <div className="lg:col-span-6">
            <motion.button
              type="button"
              whileHover={prefersReduced ? undefined : { y: -10, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              onClick={() =>
                openImage({
                  src: activePillar.image,
                  alt: activePillar.imageAlt,
                  title: `Stage ${activePillar.index} — ${activePillar.title}`,
                  subtitle: activePillar.telemetry,
                  caption: activePillar.description,
                })
              }
              aria-label={`Enlarge ${activePillar.title} studio visual`}
              className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-sm border border-[#292D33] bg-[#08090B] text-left transition-all duration-300 hover:border-[#3B82F6] hover:shadow-[0_32px_68px_-14px_rgba(0,0,0,0.95),0_0_40px_-8px_rgba(59,130,246,0.35)]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.index}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 1.04 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: MOTION_EASE.cinematic }}
                  className="h-full w-full"
                >
                  <SafeImage
                    src={activePillar.image}
                    alt={activePillar.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/90 via-transparent to-[#08090B]/40"
              />

              {/* Telemetry HUD Top Overlay */}
              <div className="pointer-events-none absolute inset-x-5 top-5 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9CA3AF]">
                  Kinetix Engineering Lab
                </span>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#292D33] bg-[#08090B]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8EAED] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3 text-[#3B82F6]" />
                    Expand
                  </span>
                  <span className="rounded-sm border border-[#3B82F6]/40 bg-[#08090B]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#3B82F6]">
                    Stage {activePillar.index}
                  </span>
                </div>
              </div>

              {/* Bottom Stage Readout */}
              <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between border-t border-[#292D33]/80 pt-3">
                <span className="font-display text-xs font-medium uppercase tracking-[0.18em] text-[#E8EAED]">
                  {activePillar.title}
                </span>
                <span className="font-mono text-[11px] text-[#9CA3AF]">
                  {activePillar.telemetry}
                </span>
              </div>
            </motion.button>
          </div>

          {/* Connected Scroll-Animated Pillar Timeline */}
          <div ref={stageCardsRef} className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-4 top-6 hidden w-px bg-[#292D33] sm:block"
            >
              <div
                ref={progressRailRef}
                className="h-full w-full origin-top bg-gradient-to-b from-[#3B82F6] via-[#3B82F6] to-[#E8EAED]"
              />
            </div>

            <div className="space-y-5 sm:pl-11">
              {ENGINEERING_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isActive = idx === activeStage;

                return (
                  <TiltCard3D key={pillar.index} maxTilt={4.5}>
                    <motion.article
                      onClick={() => setActiveStage(idx)}
                      onMouseEnter={() => setActiveStage(idx)}
                      whileHover={
                        prefersReduced
                          ? undefined
                          : { y: -8, x: 6, scale: 1.025 }
                      }
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className={`eng-pillar-card group relative cursor-pointer overflow-hidden rounded-sm border p-7 transition-all duration-300 ${
                        isActive
                          ? 'border-[#3B82F6] bg-[#181B20] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.92),0_0_32px_-8px_rgba(59,130,246,0.32)]'
                          : 'border-[#292D33] bg-[#181B20]/70 hover:border-[#3B82F6] hover:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.9),0_0_28px_-8px_rgba(59,130,246,0.25)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`hidden sm:block absolute -left-[34px] top-9 h-3 w-3 rounded-full border transition-colors ${
                          isActive
                            ? 'border-[#3B82F6] bg-[#3B82F6] shadow-[0_0_12px_rgba(59,130,246,0.8)]'
                            : 'border-[#292D33] bg-[#08090B]'
                        }`}
                      />

                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs tracking-[0.25em] text-[#3B82F6]">
                              {pillar.index}
                            </span>
                            <h3 className="font-display text-xl font-semibold tracking-wide text-[#E8EAED]">
                              {pillar.title}
                            </h3>
                          </div>
                          <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                            {pillar.description}
                          </p>
                          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E8EAED]/80">
                            {pillar.metric}
                          </p>
                        </div>

                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border transition-all duration-300 ${
                            isActive
                              ? 'border-[#3B82F6]/60 bg-[#3B82F6]/15 text-[#3B82F6] shadow-[0_0_18px_rgba(59,130,246,0.3)]'
                              : 'border-[#292D33] bg-[#111317] text-[#E8EAED]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                    </motion.article>
                  </TiltCard3D>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
