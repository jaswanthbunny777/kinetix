import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Maximize2, SlidersHorizontal, Sparkles } from 'lucide-react';
import { BRAND_IMAGES, VEHICLES, getVehicleBySlug } from '../data/vehicles';
import { MOTION_EASE, MOTION_VIEWPORT } from '../motion/config';
import {
  AccentLine,
  AnimatedCounter,
  SafeImage,
  SectionReveal,
  SplitTextReveal,
} from '../components/motion/MotionPrimitives';
import { ActionButton } from '../components/ActionButton';
import { EngineeringSection } from '../components/EngineeringSection';
import { VehicleCard } from '../components/VehicleCard';
import {
  HeroScrollSequence,
  type HeroScrollSequenceHandle,
} from '../components/HeroScrollSequence';
import { useSmoothScroll } from '../components/motion/SmoothScrollProvider';
import { useImageModal } from '../components/ImageModalProvider';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const location = useLocation();
  const { scrollTo } = useSmoothScroll();
  const { openImage } = useImageModal();

  const [showAeroVectors, setShowAeroVectors] = useState(false);

  // Refs for GSAP ScrollTrigger Sequences
  const heroTrackRef = useRef<HTMLDivElement>(null);
  const heroSequenceRef = useRef<HeroScrollSequenceHandle>(null);

  const manifestoSectionRef = useRef<HTMLElement>(null);
  const manifestoImgWrapRef = useRef<HTMLDivElement>(null);
  const manifestoImgRef = useRef<HTMLDivElement>(null);
  const manifestoLineRef = useRef<HTMLDivElement>(null);

  const featuredSectionRef = useRef<HTMLElement>(null);
  const featuredStageRef = useRef<HTMLDivElement>(null);
  const featuredWatermarkRef = useRef<HTMLDivElement>(null);

  const collectionGridRef = useRef<HTMLDivElement>(null);

  const experienceRef = useRef<HTMLElement>(null);
  const experienceFrameRef = useRef<HTMLDivElement>(null);
  const experienceLaserRef = useRef<HTMLDivElement>(null);

  const flagship = getVehicleBySlug('x1') ?? VEHICLES[0];

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        scrollTo(el, { offset: -20 });
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [location.hash, scrollTo]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // A. LOCKED HERO SCROLL-CONTROLLED IMAGE SEQUENCE (001 empty studio -> 149 full hypercar)
      if (heroTrackRef.current) {
        ScrollTrigger.create({
          trigger: heroTrackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            heroSequenceRef.current?.renderProgress(self.progress);
          },
          onRefresh: (self) => {
            heroSequenceRef.current?.renderProgress(self.progress);
          },
        });
      }

      if (prefersReduced) return;

      // B. BRAND MANIFESTO (Desktop pinned storytelling + responsive scrubbed fallback)
      if (
        manifestoSectionRef.current &&
        manifestoImgWrapRef.current &&
        manifestoImgRef.current
      ) {
        mm.add('(min-width: 1024px)', () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: manifestoSectionRef.current,
              start: 'top top',
              end: '+=85%',
              pin: true,
              scrub: 0.9,
              anticipatePin: 1,
            },
          });

          tl.fromTo(
            manifestoImgWrapRef.current,
            { clipPath: 'inset(18% 8% 18% 8%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.out' },
            0
          )
            .fromTo(
              manifestoImgRef.current,
              { scale: 1.2 },
              { scale: 1.0, ease: 'power2.out' },
              0
            )
            .fromTo(
              manifestoLineRef.current,
              { scaleX: 0 },
              { scaleX: 1, ease: 'power2.out' },
              0.1
            )
            .fromTo(
              '.manifesto-label',
              { y: 20, opacity: 0.25 },
              { y: 0, opacity: 1, stagger: 0.12, ease: 'power2.out' },
              0.15
            );
        });

        mm.add('(max-width: 1023px)', () => {
          gsap.fromTo(
            manifestoImgWrapRef.current,
            { clipPath: 'inset(12% 0% 12% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'power2.out',
              scrollTrigger: {
                trigger: manifestoSectionRef.current,
                start: 'top 80%',
                end: 'center center',
                scrub: true,
              },
            }
          );
        });
      }

      // C. FEATURED VEHICLE KINETIX X1 (Lateral watermark + aperture expand)
      if (featuredSectionRef.current && featuredStageRef.current) {
        gsap.fromTo(
          featuredStageRef.current,
          { clipPath: 'inset(6% 8% 6% 8%)', scale: 0.96 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: featuredSectionRef.current,
              start: 'top 82%',
              end: 'center center',
              scrub: 0.8,
            },
          }
        );

        if (featuredWatermarkRef.current) {
          gsap.fromTo(
            featuredWatermarkRef.current,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: featuredSectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }

      // E. VEHICLE COLLECTION (Staggered perspective reveal)
      if (collectionGridRef.current) {
        gsap.fromTo(
          '.vehicle-collection-card',
          { y: 54, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.14,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: collectionGridRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // F. CINEMATIC BRAND EXPERIENCE (Cinema-scope reveal + electric laser beam)
      if (experienceRef.current && experienceFrameRef.current) {
        gsap.fromTo(
          experienceFrameRef.current,
          { clipPath: 'inset(18% 12% 18% 12%)', scale: 1.1 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: experienceRef.current,
              start: 'top 85%',
              end: 'center center',
              scrub: true,
            },
          }
        );

        if (experienceLaserRef.current) {
          gsap.fromTo(
            experienceLaserRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: experienceRef.current,
                start: 'top 65%',
                end: 'center center',
                scrub: true,
              },
            }
          );
        }
      }
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 520);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
      ctx.revert();
    };
  }, [prefersReduced]);

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) scrollTo(el, { offset: -20 });
  };

  return (
    <div className="bg-[#08090B] text-[#E8EAED]">
      {/* 1. CINEMATIC SCROLL-CONTROLLED HERO (Sticky lock until all 149 frames complete) */}
      <div ref={heroTrackRef} className="relative h-[340vh] w-full bg-[#08090B]">
        <section className="sticky top-0 flex h-screen min-h-[600px] w-full items-center overflow-hidden bg-[#08090B] py-24 sm:py-28">
          {/* Scroll-Controlled HTML Canvas Image Sequence */}
          <div className="absolute inset-0 z-0">
            <HeroScrollSequence ref={heroSequenceRef} />
          </div>

          {/* Readability Overlays keeping Headline, Copy, and CTAs Crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#08090B]/92 via-[#08090B]/48 to-transparent sm:w-3/5"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-[#08090B] to-transparent"
          />

          {/* Hero Main Content */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
            <div className="max-w-2xl">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.15, ease: MOTION_EASE.precision }}
                className="mb-5 inline-flex items-center gap-3"
              >
                <span className="h-px w-8 bg-[#3B82F6]" />
                <span className="font-mono text-xs font-medium uppercase tracking-[0.34em] text-[#E8EAED]">
                  KINETIX MOTORS
                </span>
              </motion.div>

              <SplitTextReveal
                as="h1"
                mode="words"
                immediate
                delay={0.22}
                text="Where Performance Meets Precision."
                className="font-display text-4xl font-semibold leading-[1.03] tracking-tight text-[#E8EAED] sm:text-6xl lg:text-7xl"
              />

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.52, ease: MOTION_EASE.cinematic }}
                className="mt-6 max-w-lg text-base leading-relaxed text-[#9CA3AF] sm:text-lg"
              >
                Redefining electric performance through precision engineering,
                aerodynamic design, and uncompromising innovation.
              </motion.p>

              {/* Sequential Magnetic CTA Buttons */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.68, ease: MOTION_EASE.cinematic }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <ActionButton
                  variant="primary"
                  onClick={() => handleScrollToSection('vehicles')}
                >
                  Explore Vehicles
                </ActionButton>
                <ActionButton
                  variant="secondary"
                  onClick={() => handleScrollToSection('engineering')}
                >
                  Discover Our Engineering
                </ActionButton>
              </motion.div>
            </div>
          </div>
        </section>
      </div>

      {/* 2. BRAND MANIFESTO — PINNED / SCRUBBED STORYTELLING */}
      <section
        id="brand-intro"
        ref={manifestoSectionRef}
        className="relative flex min-h-screen items-center overflow-hidden border-t border-[#292D33]/70 bg-[#08090B] py-20 lg:py-24"
      >
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 space-y-6">
              <p className="manifesto-label font-mono text-xs uppercase tracking-[0.28em] text-[#3B82F6]">
                Brand Manifesto
              </p>

              <SplitTextReveal
                as="h2"
                text="Beyond the Limits of Motion."
                className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#E8EAED] sm:text-5xl"
              />

              <div
                ref={manifestoLineRef}
                className="h-[1.5px] w-36 origin-left bg-gradient-to-r from-[#3B82F6] to-transparent"
              />

              <p className="manifesto-label text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
                At Kinetix Motors, performance is not simply measured in numbers.
                It is engineered through precision, innovation, and an obsession
                with every detail.
              </p>

              <div className="manifesto-label grid grid-cols-2 gap-6 border-t border-[#292D33] pt-6">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9CA3AF]">
                    01 // Architecture
                  </div>
                  <div className="mt-1.5 font-display text-sm font-medium text-[#E8EAED]">
                    Autoclaved Monocoque
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9CA3AF]">
                    02 // Aerodynamics
                  </div>
                  <div className="mt-1.5 font-display text-sm font-medium text-[#E8EAED]">
                    Form Follows Airflow
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                ref={manifestoImgWrapRef}
                onClick={() =>
                  openImage({
                    src: BRAND_IMAGES.brandIntro,
                    alt: 'Sculpted dark silhouette of a Kinetix electric hypercar emerging from shadow',
                    title: 'Kinetix Design Studio',
                    subtitle: '01 // Silhouette Study',
                    caption:
                      'At Kinetix Motors, performance is engineered through precision, innovation, and an obsession with every detail.',
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openImage({
                      src: BRAND_IMAGES.brandIntro,
                      alt: 'Sculpted dark silhouette of a Kinetix electric hypercar emerging from shadow',
                      title: 'Kinetix Design Studio',
                      subtitle: '01 // Silhouette Study',
                      caption:
                        'At Kinetix Motors, performance is engineered through precision, innovation, and an obsession with every detail.',
                    });
                  }
                }}
                aria-label="Enlarge Kinetix Design Studio silhouette image"
                className="group relative cursor-zoom-in overflow-hidden rounded-sm border border-[#292D33] bg-[#111317] transition-all duration-300 hover:-translate-y-2.5 hover:scale-[1.015] hover:border-[#3B82F6] hover:shadow-[0_34px_75px_-14px_rgba(0,0,0,0.96),0_0_42px_-8px_rgba(59,130,246,0.34)]"
              >
                <div ref={manifestoImgRef} className="aspect-[16/10] w-full overflow-hidden">
                  <SafeImage
                    src={BRAND_IMAGES.brandIntro}
                    alt="Sculpted dark silhouette of a Kinetix electric hypercar emerging from shadow"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="pointer-events-none absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-sm border border-[#292D33] bg-[#08090B]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8EAED] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3 text-[#3B82F6]" />
                  Expand
                </span>
                <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between border-t border-[#292D33]/80 pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9CA3AF]">
                    Kinetix Design Studio
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#3B82F6]">
                    01 // Silhouette Study
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED VEHICLE — KINETIX X1 */}
      <section
        ref={featuredSectionRef}
        className="relative overflow-hidden border-t border-[#292D33]/70 bg-[#111317] py-24 sm:py-32"
      >
        <div
          ref={featuredWatermarkRef}
          aria-hidden="true"
          className="pointer-events-none select-none whitespace-nowrap font-display text-[15vw] font-bold leading-none tracking-tighter text-[#181B20]/90"
        >
          KINETIX X1 // 1,200 HP
        </div>

        <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-6 sm:-mt-16 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionReveal>
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#3B82F6]">
                  Featured Flagship
                </p>
              </SectionReveal>
              <SplitTextReveal
                as="h2"
                text={flagship.name}
                className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#E8EAED] sm:text-6xl"
              />
            </div>

            <div className="flex flex-col items-start gap-4 md:items-end">
              <p className="max-w-md text-sm leading-relaxed text-[#9CA3AF] sm:text-base md:text-right">
                {flagship.shortDescription}
              </p>

              <button
                type="button"
                onClick={() => setShowAeroVectors((v) => !v)}
                className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  showAeroVectors
                    ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-[#E8EAED]'
                    : 'border-[#292D33] bg-[#181B20] text-[#9CA3AF] hover:border-[#3B82F6] hover:text-[#E8EAED]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#3B82F6]" />
                <span>
                  {showAeroVectors
                    ? 'Hide Telemetry Overlay'
                    : 'Inspect Aero Telemetry'}
                </span>
              </button>
            </div>
          </div>

          <div
            ref={featuredStageRef}
            onClick={() =>
              openImage({
                src: flagship.heroImage,
                alt: 'Kinetix X1 flagship electric hypercar in Obsidian Carbon',
                title: flagship.name,
                subtitle: flagship.category,
                caption: flagship.shortDescription,
              })
            }
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openImage({
                  src: flagship.heroImage,
                  alt: 'Kinetix X1 flagship electric hypercar in Obsidian Carbon',
                  title: flagship.name,
                  subtitle: flagship.category,
                  caption: flagship.shortDescription,
                });
              }
            }}
            aria-label="Enlarge Kinetix X1 flagship photograph"
            className="group relative cursor-zoom-in overflow-hidden rounded-sm border border-[#292D33] bg-[#08090B] transition-all duration-300 hover:-translate-y-2 hover:border-[#3B82F6] hover:shadow-[0_36px_80px_-14px_rgba(0,0,0,0.96),0_0_44px_-8px_rgba(59,130,246,0.36)]"
          >
            <div className="aspect-[16/9] w-full overflow-hidden">
              <SafeImage
                src={flagship.heroImage}
                alt="Kinetix X1 flagship electric hypercar in Obsidian Carbon"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
              />
            </div>

            <span className="pointer-events-none absolute right-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-sm border border-[#292D33] bg-[#08090B]/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E8EAED] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5 text-[#3B82F6]" />
              Click To Enlarge
            </span>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B] via-transparent to-transparent opacity-80"
            />

            <AnimatePresence>
              {showAeroVectors && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="pointer-events-none absolute inset-0 bg-[#08090B]/40"
                >
                  <svg
                    viewBox="0 0 1200 675"
                    className="h-full w-full"
                    fill="none"
                  >
                    <motion.path
                      d="M90 420 C 310 340, 520 230, 1080 285"
                      stroke="#3B82F6"
                      strokeWidth="2"
                      strokeDasharray="10 8"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, ease: MOTION_EASE.precision }}
                    />
                    <motion.path
                      d="M120 470 C 340 410, 610 340, 1110 365"
                      stroke="#E8EAED"
                      strokeOpacity="0.6"
                      strokeWidth="1.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: 1.0,
                        delay: 0.12,
                        ease: MOTION_EASE.precision,
                      }}
                    />
                    <circle cx="420" cy="450" r="6" fill="#3B82F6" />
                    <circle cx="810" cy="435" r="6" fill="#3B82F6" />
                  </svg>
                  <div className="absolute bottom-6 left-6 rounded-sm border border-[#3B82F6]/50 bg-[#08090B]/90 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E8EAED]">
                    Quad-Motor Torque Vectoring · Active Venturi Underbody Flow
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
            {[
              {
                label: 'Concept Power',
                val: flagship.specs.powerNumeric,
                suffix: ' HP',
                decimals: 0,
              },
              {
                label: '0–100 km/h',
                val: flagship.specs.accelerationNumeric,
                suffix: ' s',
                decimals: 1,
              },
              {
                label: 'Top Speed',
                val: flagship.specs.topSpeedNumeric,
                suffix: ' km/h',
                decimals: 0,
              },
              {
                label: 'Est. Range',
                val: flagship.specs.rangeNumeric,
                suffix: ' km',
                decimals: 0,
              },
            ].map((spec) => (
              <motion.div
                key={spec.label}
                whileHover={prefersReduced ? undefined : { y: -10, scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group rounded-sm border border-[#292D33] bg-[#181B20] p-6 transition-all duration-300 hover:border-[#3B82F6] hover:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.95),0_0_30px_-8px_rgba(59,130,246,0.32)]"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9CA3AF] transition-colors group-hover:text-[#3B82F6]">
                  {spec.label}
                </div>
                <div className="mt-2 font-display text-2xl font-semibold text-[#E8EAED] sm:text-3xl">
                  <AnimatedCounter
                    value={spec.val}
                    decimals={spec.decimals}
                    suffix={spec.suffix}
                  />
                </div>
                <div className="mt-3 h-px w-8 bg-[#3B82F6]/60 transition-all duration-300 group-hover:w-full group-hover:bg-[#3B82F6]" />
              </motion.div>
            ))}

            <div className="col-span-2 flex items-center justify-center rounded-sm border border-[#292D33] bg-[#181B20] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#3B82F6] hover:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.95),0_0_30px_-8px_rgba(59,130,246,0.32)] lg:col-span-1">
              <ActionButton to="/vehicles/x1" variant="primary" className="w-full">
                Explore X1
              </ActionButton>
            </div>
          </div>

          <p className="mt-4 font-mono text-[11px] text-[#9CA3AF]/80">
            * Kinetix X1 concept engineering figures.
          </p>
        </div>
      </section>

      {/* 4. ENGINEERING EXCELLENCE */}
      <EngineeringSection />

      {/* 5. VEHICLE COLLECTION */}
      <section
        id="vehicles"
        className="relative border-t border-[#292D33]/70 bg-[#08090B] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <SectionReveal>
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#3B82F6]">
                  The Lineup
                </p>
              </SectionReveal>
              <SplitTextReveal
                as="h2"
                text="Meet The Machines."
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#E8EAED] sm:text-5xl"
              />
              <AccentLine className="mt-6 w-32" />
            </div>

            <SectionReveal delay={0.12}>
              <Link
                to="/compare"
                className="group inline-flex items-center gap-2.5 rounded-sm border border-[#292D33] bg-[#111317] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8EAED] transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.03] hover:border-[#3B82F6] hover:shadow-[0_18px_38px_-8px_rgba(0,0,0,0.92),0_0_26px_-6px_rgba(59,130,246,0.35)]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#3B82F6]" />
                <span>Compare All Models</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </SectionReveal>
          </div>

          <div
            ref={collectionGridRef}
            className="grid gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {VEHICLES.map((vehicle) => (
              <VehicleCard key={vehicle.slug} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. CINEMATIC BRAND EXPERIENCE — APERTURE SCRUB */}
      <section
        ref={experienceRef}
        className="relative flex min-h-[78vh] items-center overflow-hidden border-t border-[#292D33]/70 bg-[#08090B] py-24 sm:py-36"
      >
        <div
          ref={experienceFrameRef}
          className="pointer-events-none absolute inset-0"
        >
          <SafeImage
            src={BRAND_IMAGES.experience}
            alt="Kinetix active carbon diffuser and electric blue aerodynamic light bar"
            loading="lazy"
            className="h-full w-full object-cover opacity-60"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08090B] via-[#08090B]/55 to-[#08090B]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-10">
          <SectionReveal>
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-[#3B82F6]">
              Kinetix Future Vision
            </p>
          </SectionReveal>

          <SplitTextReveal
            as="h2"
            text="Driven By What Comes Next."
            className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#E8EAED] sm:text-6xl lg:text-7xl"
          />

          <div
            ref={experienceLaserRef}
            className="mx-auto mt-8 h-[1.5px] w-44 origin-center bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent"
          />

          <SectionReveal delay={0.15}>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              Every contour is sculpted for silent velocity. Zero combustion,
              zero hesitation — pure electric composure calibrated for the
              decade ahead.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* 7. PRIVATE EXPERIENCE / ENQUIRY CTA */}
      <section className="relative border-t border-[#292D33]/70 bg-[#111317] py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={MOTION_VIEWPORT}
            transition={{ duration: 0.7, ease: MOTION_EASE.cinematic }}
            className="relative overflow-hidden rounded-sm border border-[#292D33] bg-[#181B20] px-8 py-14 text-center sm:px-16 sm:py-20"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent"
            />

            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#3B82F6]">
              Private Consultation
            </p>
            <SplitTextReveal
              as="h2"
              text="Experience Kinetix."
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#E8EAED] sm:text-5xl"
            />
            <p className="mx-auto mt-4 max-w-xl text-base text-[#9CA3AF] sm:text-lg">
              Discover a new perspective on electric performance.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <ActionButton to="/contact" variant="primary">
                Request A Private Enquiry
              </ActionButton>
              <ActionButton to="/compare" variant="secondary">
                Compare Models
              </ActionButton>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
