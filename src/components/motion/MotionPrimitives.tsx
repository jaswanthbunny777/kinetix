import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  animate,
} from 'framer-motion';
import {
  MOTION_EASE,
  MOTION_VIEWPORT,
  fadeUpVariants,
  lineDrawVariants,
  staggerContainerVariants,
  textMaskVariants,
} from '../../motion/config';

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration: 0.68,
        delay,
        ease: MOTION_EASE.cinematic,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

export const StaggerGroup: React.FC<StaggerGroupProps> = ({
  children,
  className = '',
  stagger = 0.09,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={staggerContainerVariants}
      custom={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={fadeUpVariants} className={className}>
      {children}
    </motion.div>
  );
};

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  delay?: number;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  children,
  className = '',
  as = 'div',
  delay = 0,
}) => {
  const prefersReduced = useReducedMotion();
  const Tag = motion[as];

  if (prefersReduced) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  return (
    <div className="overflow-hidden">
      <Tag
        variants={textMaskVariants}
        initial="hidden"
        whileInView="visible"
        viewport={MOTION_VIEWPORT}
        transition={{ delay }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
};

interface SplitTextRevealProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  mode?: 'words' | 'chars';
  delay?: number;
  immediate?: boolean;
}

/**
 * Word-by-word or character-by-character masked kinetic typography reveal.
 */
export const SplitTextReveal: React.FC<SplitTextRevealProps> = ({
  text,
  className = '',
  as = 'h2',
  mode = 'words',
  delay = 0,
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();
  const Tag = as;

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const tokens = mode === 'chars' ? text.split('') : text.split(' ');

  return (
    <Tag className={className} aria-label={text}>
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            initial={{ y: '108%', opacity: 0 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: MOTION_VIEWPORT,
                })}
            transition={{
              duration: mode === 'chars' ? 0.5 : 0.72,
              delay: delay + idx * (mode === 'chars' ? 0.022 : 0.065),
              ease: MOTION_EASE.precision,
            }}
            className="inline-block"
          >
            {token === ' ' ? '\u00A0' : token}
          </motion.span>
          {mode === 'words' && idx < tokens.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </Tag>
  );
};

interface ClipRevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/**
 * Clip-path aperture mask reveal paired with smooth optical zoom settling.
 */
export const ClipRevealImage: React.FC<ClipRevealImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={`overflow-hidden bg-[#111317] ${className}`}>
        <SafeImage
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration: 0.95, ease: MOTION_EASE.cinematic }}
      className={`overflow-hidden bg-[#111317] ${className}`}
    >
      <motion.div
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: 1.15, ease: MOTION_EASE.cinematic }}
        className="h-full w-full"
      >
        <SafeImage
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </motion.div>
    </motion.div>
  );
};

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Interactive 3D perspective tilt wrapper using Framer Motion springs.
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  maxTilt = 6,
}) => {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]),
    springConfig
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`h-full ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface AccentLineProps {
  className?: string;
}

export const AccentLine: React.FC<AccentLineProps> = ({ className = '' }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={`h-px bg-[#3B82F6] ${className}`} />;
  }

  return (
    <motion.div
      variants={lineDrawVariants}
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      className={`h-px bg-gradient-to-r from-[#3B82F6] via-[#3B82F6]/60 to-transparent ${className}`}
    />
  );
};

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  speed?: number;
  priority?: boolean;
}

export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  speed = 40,
  priority = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#111317] ${className}`}>
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="h-[116%] w-full -mt-[8%]"
      >
        <SafeImage
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
};

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  duration?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  className = '',
  duration = 1.2,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }
    if (!isInView) return;

    const controls = animate(0, value, {
      duration,
      ease: MOTION_EASE.precision,
      onUpdate: (latest) => setDisplayValue(latest),
    });

    return () => controls.stop();
  }, [isInView, value, duration, prefersReduced]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString('en-US');

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center border border-[#292D33] bg-[#111317] text-[#9CA3AF] ${className}`}
      >
        <div className="px-6 py-8 text-center">
          <div className="mx-auto mb-3 h-px w-12 bg-[#3B82F6]/60" />
          <p className="font-display text-xs uppercase tracking-ultra-wide text-[#E8EAED]">
            {fallbackLabel || 'KINETIX MOTORS'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
