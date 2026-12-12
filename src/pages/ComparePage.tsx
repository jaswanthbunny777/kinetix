import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Maximize2 } from 'lucide-react';
import { VEHICLES, type VehicleSlug } from '../data/vehicles';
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
import { useImageModal } from '../components/ImageModalProvider';

interface MetricRow {
  label: string;
  key: 'powerNumeric' | 'accelerationNumeric' | 'topSpeedNumeric' | 'rangeNumeric';
  maxValue: number;
  lowerIsBetter?: boolean;
  unit: string;
  decimals?: number;
  highlightSlug: VehicleSlug;
  highlightTag: string;
}

const METRIC_ROWS: MetricRow[] = [
  {
    label: 'Concept Power',
    key: 'powerNumeric',
    maxValue: 1200,
    unit: ' HP',
    highlightSlug: 'x1',
    highlightTag: 'Highest Output',
  },
  {
    label: '0–100 km/h Acceleration',
    key: 'accelerationNumeric',
    maxValue: 3.0,
    lowerIsBetter: true,
    unit: ' s',
    decimals: 1,
    highlightSlug: 'x1',
    highlightTag: 'Fastest Sprint',
  },
  {
    label: 'Top Speed',
    key: 'topSpeedNumeric',
    maxValue: 350,
    unit: ' km/h',
    highlightSlug: 'x1',
    highlightTag: 'Peak Velocity',
  },
  {
    label: 'Estimated Range',
    key: 'rangeNumeric',
    maxValue: 800,
    unit: ' km',
    highlightSlug: 'gt',
    highlightTag: 'Longest Endurance',
  },
];

export const ComparePage: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [highlightMode, setHighlightMode] = useState<'all' | 'leaders'>('all');
  const [focusedModel, setFocusedModel] = useState<VehicleSlug | null>(null);
  const { openImage } = useImageModal();

  const getBarWidthPercent = (row: MetricRow, rawVal: number): number => {
    if (row.lowerIsBetter) {
      const ratio = Math.max(0.35, (3.6 - rawVal) / (3.6 - 2.0));
      return Math.min(100, Math.round(ratio * 100));
    }
    return Math.min(100, Math.round((rawVal / row.maxValue) * 100));
  };

  return (
    <div className="bg-[#08090B] pt-28 pb-24 text-[#E8EAED]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#9CA3AF] transition-colors hover:text-[#E8EAED]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#3B82F6]" />
              <span>Return Home</span>
            </Link>

            <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#3B82F6]">
              Model Matrix
            </p>
            <SplitTextReveal
              as="h1"
              immediate
              text="Compare The Lineup."
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#E8EAED] sm:text-6xl"
            />
            <AccentLine className="mt-6 w-32" />
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="max-w-sm text-sm text-[#9CA3AF] md:text-right">
              Select a model to isolate its telemetry or highlight category
              leaders across the Kinetix electric portfolio.
            </p>
            <div
              role="group"
              aria-label="Specification comparison highlight filter"
              className="inline-flex rounded-sm border border-[#292D33] bg-[#111317] p-1"
            >
              {(['all', 'leaders'] as const).map((mode) => {
                const active = highlightMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setHighlightMode(mode);
                      setFocusedModel(null);
                    }}
                    className={`relative rounded-sm px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      active ? 'text-[#E8EAED]' : 'text-[#9CA3AF] hover:text-[#E8EAED]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="compare-filter-pill"
                        className="absolute inset-0 rounded-sm bg-[#3B82F6]"
                        transition={{ duration: 0.25, ease: MOTION_EASE.precision }}
                      />
                    )}
                    <span className="relative z-10">
                      {mode === 'all' ? 'All Specs' : 'Highlight Leaders'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3D-Tilted Interactive Model Selector Cards */}
        <motion.div
          variants={prefersReduced ? undefined : staggerContainerVariants}
          initial={prefersReduced ? false : 'hidden'}
          animate="visible"
          className="grid gap-6 md:grid-cols-3"
        >
          {VEHICLES.map((vehicle) => {
            const isFocused = focusedModel === vehicle.slug;
            return (
              <TiltCard3D key={vehicle.slug} maxTilt={5.5}>
                <motion.div
                  variants={prefersReduced ? undefined : fadeUpVariants}
                  whileHover={prefersReduced ? undefined : { y: -12, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  onClick={() =>
                    setFocusedModel((prev) =>
                      prev === vehicle.slug ? null : vehicle.slug
                    )
                  }
                  className={`group relative cursor-pointer overflow-hidden rounded-sm border transition-all duration-300 ${
                    isFocused
                      ? 'border-[#3B82F6] bg-[#181B20] shadow-[0_30px_65px_-12px_rgba(0,0,0,0.95),0_0_38px_-8px_rgba(59,130,246,0.4)]'
                      : 'border-[#292D33] bg-[#181B20] hover:border-[#3B82F6] hover:shadow-[0_30px_65px_-12px_rgba(0,0,0,0.95),0_0_36px_-8px_rgba(59,130,246,0.34)]'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111317]">
                    <SafeImage
                      src={vehicle.heroImage}
                      alt={`${vehicle.name} — ${vehicle.category}`}
                      loading="eager"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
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
                      className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#292D33] bg-[#08090B]/85 text-[#E8EAED] opacity-0 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#3B82F6] hover:text-[#3B82F6] group-hover:opacity-100"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3B82F6]">
                        {vehicle.category}
                      </p>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF]">
                        {isFocused ? 'Focused' : 'Click to Focus'}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <h2 className="font-display text-2xl font-semibold text-[#E8EAED]">
                        {vehicle.name}
                      </h2>
                      <Link
                        to={`/vehicles/${vehicle.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${vehicle.name} page`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#292D33] text-[#9CA3AF] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                      {vehicle.shortDescription}
                    </p>
                  </div>
                </motion.div>
              </TiltCard3D>
            );
          })}
        </motion.div>

        {/* Desktop Comparison Table */}
        <SectionReveal delay={0.1} className="mt-10 hidden md:block">
          <div className="overflow-hidden rounded-sm border border-[#292D33] bg-[#111317]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#292D33] bg-[#181B20]">
                  <th className="w-1/4 px-6 py-5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#9CA3AF]">
                    Concept Metric
                  </th>
                  {VEHICLES.map((v) => (
                    <th
                      key={v.slug}
                      className={`w-1/4 px-6 py-5 font-display text-base font-semibold tracking-wider transition-opacity ${
                        focusedModel && focusedModel !== v.slug
                          ? 'opacity-40'
                          : 'text-[#E8EAED]'
                      }`}
                    >
                      {v.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#292D33]/80">
                {METRIC_ROWS.map((row) => (
                  <tr
                    key={row.key}
                    className="transition-colors hover:bg-[#181B20]/40"
                  >
                    <td className="px-6 py-6 align-top">
                      <div className="font-display text-sm font-medium text-[#E8EAED]">
                        {row.label}
                      </div>
                      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                        Concept Target
                      </div>
                    </td>
                    {VEHICLES.map((v) => {
                      const val = v.specs[row.key];
                      const isLeader = v.slug === row.highlightSlug;
                      const dimmed =
                        (highlightMode === 'leaders' && !isLeader) ||
                        (focusedModel !== null && focusedModel !== v.slug);
                      const barPercent = getBarWidthPercent(row, val);

                      return (
                        <td
                          key={v.slug}
                          className={`px-6 py-6 align-top transition-opacity duration-300 ${
                            dimmed ? 'opacity-35' : 'opacity-100'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-2xl font-semibold text-[#E8EAED]">
                              <AnimatedCounter
                                value={val}
                                decimals={row.decimals ?? 0}
                                suffix={row.unit}
                              />
                            </span>
                            {isLeader && (
                              <span className="inline-flex items-center gap-1 rounded-sm border border-[#3B82F6]/40 bg-[#3B82F6]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#3B82F6]">
                                <CheckCircle2 className="h-3 w-3" />
                                {row.highlightTag}
                              </span>
                            )}
                          </div>

                          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#292D33]">
                            <motion.div
                              initial={
                                prefersReduced
                                  ? { width: `${barPercent}%` }
                                  : { width: 0 }
                              }
                              whileInView={{ width: `${barPercent}%` }}
                              viewport={MOTION_VIEWPORT}
                              transition={{
                                duration: 0.9,
                                ease: MOTION_EASE.precision,
                              }}
                              className={`h-full ${
                                isLeader || focusedModel === v.slug
                                  ? 'bg-[#3B82F6]'
                                  : 'bg-[#9CA3AF]/60'
                              }`}
                            />
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}

                {[
                  { label: 'Drivetrain', field: 'drivetrain' as const },
                  { label: 'Energy Architecture', field: 'architecture' as const },
                  { label: 'Chassis', field: 'chassis' as const },
                ].map((specRow) => (
                  <tr
                    key={specRow.field}
                    className="transition-colors hover:bg-[#181B20]/40"
                  >
                    <td className="px-6 py-5 font-display text-sm font-medium text-[#E8EAED]">
                      {specRow.label}
                    </td>
                    {VEHICLES.map((v) => (
                      <td
                        key={v.slug}
                        className={`px-6 py-5 text-sm text-[#9CA3AF] transition-opacity ${
                          focusedModel && focusedModel !== v.slug
                            ? 'opacity-35'
                            : 'opacity-100'
                        }`}
                      >
                        {v.specs[specRow.field]}
                      </td>
                    ))}
                  </tr>
                ))}

                <tr className="bg-[#181B20]/60">
                  <td className="px-6 py-6 font-mono text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
                    Explore Details
                  </td>
                  {VEHICLES.map((v) => (
                    <td key={v.slug} className="px-6 py-6">
                      <Link
                        to={`/vehicles/${v.slug}`}
                        className="inline-flex items-center gap-2 rounded-sm border border-[#292D33] bg-[#08090B] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8EAED] transition-colors hover:border-[#3B82F6]"
                      >
                        <span>View {v.shortName}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#3B82F6]" />
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </SectionReveal>

        {/* Mobile Responsive Comparison Cards */}
        <div className="mt-10 space-y-6 md:hidden">
          {METRIC_ROWS.map((row) => (
            <div
              key={row.key}
              className="rounded-sm border border-[#292D33] bg-[#111317] p-5"
            >
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-[#E8EAED]">
                {row.label}
              </h3>
              <div className="mt-4 space-y-4">
                {VEHICLES.map((v) => {
                  const val = v.specs[row.key];
                  const isLeader = v.slug === row.highlightSlug;
                  const barPercent = getBarWidthPercent(row, val);

                  return (
                    <div key={v.slug} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono uppercase tracking-[0.16em] text-[#9CA3AF]">
                          {v.name}
                        </span>
                        <div className="flex items-center gap-2">
                          {isLeader && (
                            <span className="font-mono text-[10px] uppercase text-[#3B82F6]">
                              {row.highlightTag}
                            </span>
                          )}
                          <span className="font-display text-base font-semibold text-[#E8EAED]">
                            <AnimatedCounter
                              value={val}
                              decimals={row.decimals ?? 0}
                              suffix={row.unit}
                            />
                          </span>
                        </div>
                      </div>
                      <div className="h-1 w-full overflow-hidden rounded-full bg-[#292D33]">
                        <div
                          style={{ width: `${barPercent}%` }}
                          className={`h-full ${
                            isLeader ? 'bg-[#3B82F6]' : 'bg-[#9CA3AF]/60'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="space-y-4">
            {VEHICLES.map((v) => (
              <div
                key={v.slug}
                className="space-y-3 rounded-sm border border-[#292D33] bg-[#181B20] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-semibold text-[#E8EAED]">
                    {v.name}
                  </span>
                  <Link
                    to={`/vehicles/${v.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#3B82F6]"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="space-y-2 border-t border-[#292D33] pt-3 text-xs text-[#9CA3AF]">
                  <p>
                    <strong className="text-[#E8EAED]">Drivetrain:</strong>{' '}
                    {v.specs.drivetrain}
                  </p>
                  <p>
                    <strong className="text-[#E8EAED]">Energy:</strong>{' '}
                    {v.specs.architecture}
                  </p>
                  <p>
                    <strong className="text-[#E8EAED]">Chassis:</strong>{' '}
                    {v.specs.chassis}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-[#292D33] pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#9CA3AF]">
            * Kinetix concept engineering figures across all models.
          </p>
          <ActionButton to="/contact" variant="primary">
            Request A Private Enquiry
          </ActionButton>
        </div>
      </div>
    </div>
  );
};
