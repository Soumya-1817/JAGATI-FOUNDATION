import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from 'framer-motion';
import { EXPO_OUT } from './motionConfig';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-saffron via-emerald to-ocean origin-left z-50 pointer-events-none"
    />
  );
};

/**
 * Interactive cursor-tracking geometric backdrop for Hero and all subpage banners.
 * Responds smoothly to mouse position with layered parallax shapes and radial spotlight.
 */
export const InteractiveCursorCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const px = useMotionValue(400);
  const py = useMotionValue(180);

  const springX = useSpring(rawX, { stiffness: 90, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 90, damping: 20 });
  const spotX = useSpring(px, { stiffness: 160, damping: 26 });
  const spotY = useSpring(py, { stiffness: 160, damping: 26 });

  const shiftX1 = useTransform(springX, [0, 1], [-28, 28]);
  const shiftY1 = useTransform(springY, [0, 1], [-22, 22]);
  const shiftX2 = useTransform(springX, [0, 1], [24, -24]);
  const shiftY2 = useTransform(springY, [0, 1], [18, -18]);
  const rot1 = useTransform(springX, [0, 1], [-8, 8]);
  const rot2 = useTransform(springY, [0, 1], [40, 50]);

  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${spotX}px ${spotY}px, rgba(224, 100, 25, 0.11), rgba(11, 79, 122, 0.08) 45%, transparent 75%)`;

  useEffect(() => {
    const el = containerRef.current?.parentElement;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      px.set(x);
      py.set(y);
      rawX.set(Math.max(0, Math.min(1, x / Math.max(rect.width, 1))));
      rawY.set(Math.max(0, Math.min(1, y / Math.max(rect.height, 1))));
    };

    el.addEventListener('mousemove', handleMove, { passive: true });
    return () => el.removeEventListener('mousemove', handleMove);
  }, [px, py, rawX, rawY]);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Live cursor radial aura */}
      <motion.div
        style={{ background: spotlight }}
        className="absolute inset-0 transition-opacity duration-300"
      />

      {/* Parallax diamond constellation (top-right) */}
      <motion.div
        style={{ x: shiftX1, y: shiftY1, rotate: rot2 }}
        className="absolute -top-16 right-[6%] h-64 w-64 border border-ocean/20"
      >
        <div className="absolute inset-6 border border-emerald/20" />
        <span className="absolute -top-1 -left-1 h-2 w-2 bg-saffron/70" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-ocean/70" />
      </motion.div>

      {/* Counter-parallax architectural frame (lower-center/right) */}
      <motion.div
        style={{ x: shiftX2, y: shiftY2, rotate: rot1 }}
        className="hidden md:block absolute bottom-6 right-[28%] h-28 w-28 border border-saffron/30"
      >
        <div className="absolute inset-3 border border-ocean/20" />
        <span className="absolute top-1/2 -left-1.5 h-3 w-3 -translate-y-1/2 border border-emerald/50 bg-white" />
      </motion.div>

      {/* Subtle horizontal vector guide reacting to Y */}
      <motion.div
        style={{ y: shiftY2 }}
        className="hidden lg:block absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ocean/15 to-transparent"
      />
    </div>
  );
};

interface ClipRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  direction?: 'up' | 'left';
}

export const ClipReveal: React.FC<ClipRevealProps> = ({
  children,
  delay = 0,
  duration = 0.48,
  className = '',
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  const initialClip =
    direction === 'up' ? 'inset(100% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)';

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{
          clipPath: initialClip,
          y: direction === 'up' ? 14 : 0,
          x: direction === 'left' ? -14 : 0,
          opacity: 0.01,
        }}
        animate={
          inView
            ? {
                clipPath: 'inset(0% 0% 0% 0%)',
                y: 0,
                x: 0,
                opacity: 1,
              }
            : undefined
        }
        transition={{
          duration,
          delay,
          ease: EXPO_OUT,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface ArchitecturalRuleProps {
  className?: string;
  delay?: number;
  dark?: boolean;
}

export const ArchitecturalRule: React.FC<ArchitecturalRuleProps> = ({
  className = '',
  delay = 0,
  dark = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className={`w-full overflow-hidden ${className}`}>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : undefined}
        transition={{ duration: 0.85, delay, ease: EXPO_OUT }}
        className={`h-px w-full origin-left ${
          dark ? 'bg-white/15' : 'bg-rule'
        }`}
      />
    </div>
  );
};

interface SharpFrameProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  interactive?: boolean;
}

/**
 * Architectural sharp-edged card with a slight pop-up lift, local spotlight sheen,
 * and responsive corner brackets (no tilt skew on text cards).
 */
export const SharpFrame: React.FC<SharpFrameProps> = ({
  children,
  className = '',
  dark = false,
  interactive = true,
  ...rest
}) => {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);

  const sheen = useMotionTemplate`radial-gradient(340px circle at ${mx}px ${my}px, ${
    dark ? 'rgba(224, 100, 25, 0.16)' : 'rgba(11, 79, 122, 0.085)'
  }, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mx.set(-300);
    my.set(-300);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={interactive ? { y: -5, scale: 1.008 } : undefined}
      transition={{ duration: 0.22, ease: EXPO_OUT }}
      className={`relative border ${
        dark
          ? 'border-white/15 bg-obsidian-soft text-canvas'
          : 'border-rule bg-surface text-ink'
      } ${
        interactive
          ? dark
            ? 'group transition-all duration-300 hover:border-saffron/70 hover:shadow-md'
            : 'group transition-all duration-300 hover:border-ocean hover:shadow-md'
          : ''
      } ${className}`}
      {...rest}
    >
      {interactive && (
        <motion.div
          aria-hidden
          style={{ background: sheen }}
          className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}
      {/* Sharp architectural corner crosshair ticks */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -top-px -left-px z-10 h-2.5 w-2.5 border-t-2 border-l-2 transition-all duration-300 ${
          dark
            ? 'border-saffron/60 group-hover:border-saffron group-hover:h-3.5 group-hover:w-3.5'
            : 'border-emerald/50 group-hover:border-saffron group-hover:h-3.5 group-hover:w-3.5'
        }`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute -bottom-px -right-px z-10 h-2.5 w-2.5 border-b-2 border-r-2 transition-all duration-300 ${
          dark
            ? 'border-saffron/60 group-hover:border-saffron group-hover:h-3.5 group-hover:w-3.5'
            : 'border-emerald/50 group-hover:border-ocean group-hover:h-3.5 group-hover:w-3.5'
        }`}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

interface TiltPictureProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Cursor-reactive 3D tilt container exclusively for photograph & visual showcases.
 */
export const TiltPicture: React.FC<TiltPictureProps> = ({
  children,
  className = '',
}) => {
  const normX = useMotionValue(0.5);
  const normY = useMotionValue(0.5);
  const smoothX = useSpring(normX, { stiffness: 130, damping: 20 });
  const smoothY = useSpring(normY, { stiffness: 130, damping: 20 });
  const rotateY = useTransform(smoothX, [0, 1], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [0, 1], [4.5, -4.5]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    normX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1))));
    normY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1))));
  };

  const handleLeave = () => {
    normX.set(0.5);
    normY.set(0.5);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.25, ease: EXPO_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface SectionTagProps {
  index: string;
  label: string;
  dark?: boolean;
}

export const SectionTag: React.FC<SectionTagProps> = ({
  index,
  label,
  dark = false,
}) => (
  <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
    <span
      className={`px-2.5 py-1 font-medium ${
        dark ? 'bg-saffron text-white' : 'bg-ocean text-white'
      }`}
    >
      {index}
    </span>
    <span className={dark ? 'text-white/90 font-medium' : 'text-ink font-semibold'}>
      {label}
    </span>
  </div>
);

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  pad?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  prefix = '',
  pad = 0,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  const formatted = pad > 0 ? String(value).padStart(pad, '0') : String(value);

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

interface KineticMarqueeProps {
  items: string[];
  dark?: boolean;
}

export const KineticMarquee: React.FC<KineticMarqueeProps> = ({
  items,
  dark = true,
}) => {
  const track = [...items, ...items, ...items];

  return (
    <div
      className={`relative overflow-hidden border-y py-3.5 ${
        dark
          ? 'border-white/15 bg-obsidian text-canvas'
          : 'border-rule bg-surface text-ink'
      }`}
    >
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap"
        animate={{ x: ['0%', '-33.333%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 34,
        }}
      >
        {track.map((item, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span className="font-condensed text-sm sm:text-base font-semibold uppercase tracking-[0.2em]">
              {item}
            </span>
            <span className="font-mono text-xs text-saffron">//</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
