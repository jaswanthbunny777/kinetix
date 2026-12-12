import React, { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowUpRight, Check, Maximize2, SlidersHorizontal } from 'lucide-react';
import { VEHICLES, getVehicleBySlug } from '../data/vehicles';
import {
  MOTION_EASE,
  MOTION_VIEWPORT,
  fadeUpVariants,
  staggerContainerVariants,
} from '../motion/config';
import {
  AccentLine,
  AnimatedCounter,
  SafeImage,
  SectionReveal,
  SplitTextReveal,
  TiltCard3D,
} from '../components/motion/MotionPrimitives';
import { ActionButton } from '../components/ActionButton';
import { VehicleGallery } from '../components/VehicleGallery';
import { useImageModal } from '../components/ImageModalProvider';

gsap.registerPlugin(ScrollTrigger);

export const VehicleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const vehicle = getVehicleBySlug(slug);
  const prefersReduced = useReducedMotion();
  const { openImage } = useImageModal();

  const heroRef = useRef<HTMLElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);

  const [selectedColorId, setSelectedColorId] = useState<string>(
    vehicle?.colors[0]?.id ?? ''
  );

  useEffect(() => {
    if (vehicle) {
      setSelectedColorId(vehicle.colors[0].id);
    }
  }, [vehicle]);

  useEffect(() => {
    if (prefersReduced || !heroRef.current || !heroMediaRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(heroMediaRef.current, {
        yPercent: 12,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReduced, slug]);

  if (!vehicle) {
    return <Navigate to="/vehicles/x1" replace />;
  }

  const activeColor =
    vehicle.colors.find((c) => c.id === selectedColorId) ?? vehicle.colors[0];

  const relatedVehicles = VEHICLES.filter((v) => v.slug !== vehicle.slug);

  return (
    <div className="bg-[#08090B] text-[#E8EAED]">
      {/* 1. CINEMATIC VEHICLE HERO WITH SCROLL PARALLAX */}
      <section
        ref={heroRef}
        className="relative flex min-h-[88vh] items-end overflow-hidden bg-[#08090B] pb-16 pt-28 sm:pb-20"
      >
        <div ref={heroMediaRef} className="pointer-events-none absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeColor.id}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, clipPath: 'inset(0% 0% 8% 0%)', scale: 1.05 }
              }
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.72, ease: MOTION_EASE.cinematic }}
              className="h-full w-full"
            >
              <SafeImage
                src={activeColor.image}
                alt={activeColor.alt}
                loading="eager"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/45 to-[#08090B]/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090B]/92 via-[#08090B]/40 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <Link
            to="/#vehicles"
            className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#9CA3AF] transition-colors hover:text-[#E8EAED]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#3B82F6]" />
            <span>Back to Collection</span>
          </Link>

          <div className="max-w-3xl">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: MOTION_EASE.precision }}
              className="font-mono text-xs uppercase tracking-[0.28em] text-[#3B82F6]"
            >
              {vehicle.category}
            </motion.p>

            <SplitTextReveal
              as="h1"
              immediate
              delay={0.08}
              text={vehicle.name}
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#E8EAED] sm:text-6xl lg:text-7xl"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: MOTION_EASE.cinematic }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#E8EAED]/85 sm:text-lg"
            >
              {vehicle.heroDescription}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: MOTION_EASE.cinematic }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <ActionButton
                to={`/contact?vehicle=${vehicle.slug}`}
                variant="primary"
              >
                Enquire About {vehicle.shortName}
              </ActionButton>
              <ActionButton to="/compare" variant="secondary">
                Compare Models
              </ActionButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE EXTERIOR COLOUR CONFIGURATOR */}
      <section className="border-t border-[#292D33]/80 bg-[#111317] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <SectionReveal>
                <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#3B82F6]">
                  Exterior Finish Selector
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#E8EAED] sm:text-4xl">
                  Sculpted In {activeColor.name}.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                  Select an atelier specification below to transition between
                  dedicated studio photographs of the {vehicle.name}.
                </p>
              </SectionReveal>

              <div
                role="radiogroup"
                aria-label={`${vehicle.name} exterior finish options`}
                className="space-y-3"
              >
                {vehicle.colors.map((color) => {
                  const selected = color.id === activeColor.id;
                  return (
                    <motion.button
                      key={color.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      whileHover={prefersReduced ? undefined : { x: 4 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                      onClick={() => setSelectedColorId(color.id)}
                      className={`group relative flex w-full items-center justify-between rounded-sm border p-4 text-left transition-colors ${
                        selected
                          ? 'border-[#3B82F6] bg-[#181B20]'
                          : 'border-[#292D33] bg-[#08090B]/60 hover:border-[#9CA3AF]/50'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#292D33]">
                          <span
                            className="h-6 w-6 rounded-full border border-white/15"
                            style={{ backgroundColor: color.swatchHex }}
                          />
                          {selected && (
                            <motion.span
                              layoutId={`active-swatch-${vehicle.slug}`}
                              className="absolute -inset-1 rounded-full border-2 border-[#3B82F6]"
                              transition={{
                                duration: 0.3,
                                ease: MOTION_EASE.precision,
                              }}
                            />
                          )}
                        </div>
                        <div>
                          <div className="font-display text-sm font-medium text-[#E8EAED]">
                            {color.name}
                          </div>
                          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9CA3AF]">
                            {color.finishType}
                          </div>
                        </div>
                      </div>

                      {selected && (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#3B82F6]/20 text-[#3B82F6]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { y: -10, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                onClick={() =>
                  openImage({
                    src: activeColor.image,
                    alt: activeColor.alt,
                    title: `${vehicle.name} — ${activeColor.name}`,
                    subtitle: activeColor.finishType,
                    caption: vehicle.heroDescription,
                  })
                }
                aria-label={`Enlarge ${vehicle.name} in ${activeColor.name}`}
                className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-sm border border-[#292D33] bg-[#08090B] text-left transition-all duration-300 hover:border-[#3B82F6] hover:shadow-[0_32px_70px_-14px_rgba(0,0,0,0.95),0_0_40px_-8px_rgba(59,130,246,0.35)]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`preview-${activeColor.id}`}
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : {
                            opacity: 0.25,
                            clipPath: 'inset(0% 0% 0% 12%)',
                            scale: 1.04,
                          }
                    }
                    animate={{
                      opacity: 1,
                      clipPath: 'inset(0% 0% 0% 0%)',
                      scale: 1,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: MOTION_EASE.cinematic }}
                    className="h-full w-full"
                  >
                    <SafeImage
                      src={activeColor.image}
                      alt={activeColor.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </motion.div>
                </AnimatePresence>

                <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-sm border border-[#292D33] bg-[#08090B]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8EAED] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3 text-[#3B82F6]" />
                  Expand
                </span>

                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-sm border border-[#292D33]/80 bg-[#08090B]/80 px-4 py-2.5 backdrop-blur-md">
                  <span className="font-display text-xs uppercase tracking-[0.18em] text-[#E8EAED]">
                    {activeColor.name}
                  </span>
                  <span className="font-mono text-[11px] text-[#3B82F6]">
                    {activeColor.finishType}
                  </span>
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONCEPT PERFORMANCE SPECIFICATIONS */}
      <section className="border-t border-[#292D33]/80 bg-[#08090B] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionReveal>
                <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#3B82F6]">
                  Concept Specifications
                </p>
              </SectionReveal>
              <SplitTextReveal
                as="h2"
                text="Engineered Numbers."
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#E8EAED] sm:text-5xl"
              />
              <AccentLine className="mt-5 w-28" />
            </div>

            <p className="font-mono text-xs text-[#9CA3AF]">
              Kinetix concept engineering targets
            </p>
          </div>

          <motion.div
            variants={prefersReduced ? undefined : staggerContainerVariants}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={MOTION_VIEWPORT}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                label: 'Peak Power',
                val: vehicle.specs.powerNumeric,
                suffix: ' HP',
                decimals: 0,
              },
              {
                label: '0–100 km/h',
                val: vehicle.specs.accelerationNumeric,
                suffix: ' s',
                decimals: 1,
              },
              {
                label: 'Top Speed',
                val: vehicle.specs.topSpeedNumeric,
                suffix: ' km/h',
                decimals: 0,
              },
              {
                label: 'Estimated Range',
                val: vehicle.specs.rangeNumeric,
                suffix: ' km',
                decimals: 0,
              },
            ].map((spec) => (
              <motion.div
                key={spec.label}
                variants={prefersReduced ? undefined : fadeUpVariants}
                whileHover={prefersReduced ? undefined : { y: -10, scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group rounded-sm border border-[#292D33] bg-[#181B20] p-7 transition-all duration-300 hover:border-[#3B82F6] hover:shadow-[0_26px_55px_-12px_rgba(0,0,0,0.95),0_0_32px_-8px_rgba(59,130,246,0.34)]"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9CA3AF] transition-colors group-hover:text-[#3B82F6]">
                  {spec.label}
                </div>
                <div className="mt-3 font-display text-4xl font-semibold text-[#E8EAED]">
                  <AnimatedCounter
                    value={spec.val}
                    decimals={spec.decimals}
                    suffix={spec.suffix}
                  />
                </div>
                <div className="mt-3 h-px w-10 bg-[#3B82F6] transition-all duration-300 group-hover:w-full" />
              </motion.div>
            ))}
          </motion.div>

          <SectionReveal delay={0.12}>
            <div className="mt-6 grid gap-5 rounded-sm border border-[#292D33] bg-[#111317] p-7 md:grid-cols-3">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9CA3AF]">
                  Drivetrain
                </div>
                <div className="mt-2 font-display text-base font-medium text-[#E8EAED]">
                  {vehicle.specs.drivetrain}
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9CA3AF]">
                  Energy System
                </div>
                <div className="mt-2 font-display text-base font-medium text-[#E8EAED]">
                  {vehicle.specs.architecture}
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9CA3AF]">
                  Chassis Structure
                </div>
                <div className="mt-2 font-display text-base font-medium text-[#E8EAED]">
                  {vehicle.specs.chassis}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 4. ENGINEERING HIGHLIGHTS */}
      <section className="border-t border-[#292D33]/80 bg-[#111317] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14">
            <SectionReveal>
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#3B82F6]">
                Technical Focus
              </p>
            </SectionReveal>
            <SplitTextReveal
              as="h2"
              text="Engineering Highlights."
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#E8EAED] sm:text-5xl"
            />
          </div>

          <motion.div
            variants={prefersReduced ? undefined : staggerContainerVariants}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={MOTION_VIEWPORT}
            className="grid gap-6 md:grid-cols-3"
          >
            {vehicle.highlights.map((item) => (
              <TiltCard3D key={item.code} maxTilt={5}>
                <motion.article
                  variants={prefersReduced ? undefined : fadeUpVariants}
                  whileHover={prefersReduced ? undefined : { y: -12, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className="flex h-full flex-col justify-between rounded-sm border border-[#292D33] bg-[#181B20] p-8 transition-all duration-300 hover:border-[#3B82F6] hover:shadow-[0_30px_65px_-12px_rgba(0,0,0,0.95),0_0_36px_-8px_rgba(59,130,246,0.34)]"
                >
                  <div>
                    <span className="font-mono text-xs tracking-[0.24em] text-[#3B82F6]">
                      {item.code}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#E8EAED]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-[#292D33] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E8EAED]/80">
                    {item.metric}
                  </div>
                </motion.article>
              </TiltCard3D>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. VEHICLE IMAGE GALLERY */}
      <section className="border-t border-[#292D33]/80 bg-[#08090B] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionReveal>
                <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#3B82F6]">
                  Visual Dossier
                </p>
              </SectionReveal>
              <SplitTextReveal
                as="h2"
                text="Studio Gallery."
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#E8EAED] sm:text-5xl"
              />
            </div>
            <p className="text-sm text-[#9CA3AF]">
              Click any studio frame to inspect in full-screen detail.
            </p>
          </div>

          <SectionReveal>
            <VehicleGallery items={vehicle.gallery} vehicleName={vehicle.name} />
          </SectionReveal>
        </div>
      </section>

      {/* 6. COMPARE & PRIVATE ENQUIRY CTA */}
      <section className="border-t border-[#292D33]/80 bg-[#111317] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionReveal>
            <div className="flex flex-col items-start justify-between gap-8 rounded-sm border border-[#292D33] bg-[#181B20] p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#3B82F6]">
                  Next Step
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold text-[#E8EAED] sm:text-4xl">
                  Configure Your Interest In {vehicle.name}.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                  Compare performance across the Kinetix lineup or submit a
                  private enquiry directly to our executive office.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <ActionButton
                  to={`/contact?vehicle=${vehicle.slug}`}
                  variant="primary"
                >
                  Request Enquiry
                </ActionButton>
                <ActionButton
                  to="/compare"
                  variant="secondary"
                  icon={<SlidersHorizontal className="h-4 w-4" />}
                >
                  Compare Models
                </ActionButton>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 7. RELATED VEHICLES NAVIGATION */}
      <section className="border-t border-[#292D33]/80 bg-[#08090B] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#9CA3AF]">
              Continue Exploring
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#E8EAED] sm:text-3xl">
              Other Kinetix Machines
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {relatedVehicles.map((rel) => (
              <TiltCard3D key={rel.slug} maxTilt={4.5}>
                <Link
                  to={`/vehicles/${rel.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#292D33] bg-[#181B20] transition-all duration-300 hover:-translate-y-2.5 hover:scale-[1.02] hover:border-[#3B82F6] hover:shadow-[0_28px_60px_-12px_rgba(0,0,0,0.95),0_0_36px_-8px_rgba(59,130,246,0.34)] sm:flex-row"
                >
                  <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#111317] sm:w-52">
                    <SafeImage
                      src={rel.heroImage}
                      alt={`${rel.name} — ${rel.category}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                        {rel.category}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-[#E8EAED]">
                        {rel.name}
                      </h3>
                      <p className="mt-2 text-xs text-[#9CA3AF]">
                        {rel.specs.power} · {rel.specs.accelerationShort} ·{' '}
                        {rel.specs.range}
                      </p>
                    </div>

                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8EAED] group-hover:text-[#3B82F6]">
                      <span>Explore {rel.shortName}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
