import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Globe2,
  Sprout,
  Users,
} from 'lucide-react';
import { IMPLEMENTATION_CYCLE, type CycleStage } from '../data/siteData';
import { EXPO_OUT } from './motionConfig';

const STAGE_ICONS = [
  Compass,
  Users,
  Sprout,
  ClipboardCheck,
  BarChart3,
  BookOpen,
  Globe2,
];

const STAGE_ACCENTS = [
  {
    topBar: 'border-t-saffron',
    chipBg: 'bg-saffron/12 text-saffron border-saffron/30',
    activeBtn: 'bg-saffron text-white border-saffron shadow-sm',
    cardSurface: 'bg-[#fffaf4] dark:bg-[#191410]',
    text: 'text-saffron',
    ringGlow: 'rgba(224, 100, 25, 0.16)',
  },
  {
    topBar: 'border-t-ocean',
    chipBg: 'bg-ocean/12 text-ocean border-ocean/30',
    activeBtn: 'bg-ocean text-white border-ocean shadow-sm',
    cardSurface: 'bg-[#f4f9fd] dark:bg-[#0f161f]',
    text: 'text-ocean',
    ringGlow: 'rgba(11, 79, 122, 0.16)',
  },
  {
    topBar: 'border-t-emerald',
    chipBg: 'bg-emerald/12 text-emerald border-emerald/30',
    activeBtn: 'bg-emerald text-white border-emerald shadow-sm',
    cardSurface: 'bg-[#f4fbf7] dark:bg-[#0f1a15]',
    text: 'text-emerald',
    ringGlow: 'rgba(14, 77, 53, 0.16)',
  },
  {
    topBar: 'border-t-saffron',
    chipBg: 'bg-saffron/12 text-saffron border-saffron/30',
    activeBtn: 'bg-saffron text-white border-saffron shadow-sm',
    cardSurface: 'bg-[#fffaf4] dark:bg-[#191410]',
    text: 'text-saffron',
    ringGlow: 'rgba(224, 100, 25, 0.16)',
  },
  {
    topBar: 'border-t-ocean',
    chipBg: 'bg-ocean/12 text-ocean border-ocean/30',
    activeBtn: 'bg-ocean text-white border-ocean shadow-sm',
    cardSurface: 'bg-[#f4f9fd] dark:bg-[#0f161f]',
    text: 'text-ocean',
    ringGlow: 'rgba(11, 79, 122, 0.16)',
  },
  {
    topBar: 'border-t-emerald',
    chipBg: 'bg-emerald/12 text-emerald border-emerald/30',
    activeBtn: 'bg-emerald text-white border-emerald shadow-sm',
    cardSurface: 'bg-[#f4fbf7] dark:bg-[#0f1a15]',
    text: 'text-emerald',
    ringGlow: 'rgba(14, 77, 53, 0.16)',
  },
  {
    topBar: 'border-t-emerald',
    chipBg: 'bg-emerald/12 text-emerald border-emerald/30',
    activeBtn: 'bg-emerald text-white border-emerald shadow-sm',
    cardSurface: 'bg-[#f4fbf7] dark:bg-[#0f1a15]',
    text: 'text-emerald',
    ringGlow: 'rgba(14, 77, 53, 0.16)',
  },
];

function getWrappedOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export const CycleCarousel: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number | null>(0);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const total = IMPLEMENTATION_CYCLE.length;

  // Interactive hover tilt ONLY on centered desktop 3D stage card
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });
  const tiltRotateY = useTransform(smoothX, [0, 1], [-4.5, 4.5]);
  const tiltRotateX = useTransform(smoothY, [0, 1], [4.5, -4.5]);

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % total);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / Math.max(rect.width, 1));
    mouseY.set((e.clientY - rect.top) / Math.max(rect.height, 1));
  };

  const handleStageLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const handlePointerStart = (x: number, y: number) => {
    swipeStartRef.current = { x, y };
  };

  const handlePointerEnd = (x: number, y: number) => {
    if (!swipeStartRef.current) return;
    const dx = x - swipeStartRef.current.x;
    const dy = y - swipeStartRef.current.y;
    swipeStartRef.current = null;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div>
      {/* Mobile & Tablet Inline Accordion (content opens directly below clicked stage) */}
      <div className="lg:hidden rounded-2xl border border-rule divide-y divide-rule bg-surface overflow-hidden">
        {IMPLEMENTATION_CYCLE.map((stage, idx) => {
          const Icon = STAGE_ICONS[idx];
          const accent = STAGE_ACCENTS[idx];
          const isOpen = mobileOpenIdx === idx;
          return (
            <div key={stage.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setMobileOpenIdx(isOpen ? null : idx)}
                className={`w-full text-left px-4 sm:px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                  isOpen ? accent.activeBtn : 'bg-surface hover:bg-canvas text-ink'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                      isOpen
                        ? 'border-white/30 bg-white/15 text-white'
                        : accent.chipBg
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-display text-sm sm:text-base font-bold leading-snug">
                      {stage.title}
                    </div>
                    <div
                      className={`text-[11px] font-mono ${
                        isOpen ? 'text-white/85' : 'text-ink-muted'
                      }`}
                    >
                      {stage.tagline}
                    </div>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-white' : 'text-ink-muted'
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: EXPO_OUT }}
                    className={`overflow-hidden border-t border-rule ${accent.cardSurface}`}
                  >
                    <div className="p-5 space-y-4">
                      <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                        {stage.description}
                      </p>
                      <div className="pt-3 border-t border-rule space-y-2">
                        {stage.focusPoints.map((pt) => (
                          <div
                            key={pt}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-ink font-medium"
                          >
                            <Check className="h-4 w-4 text-emerald shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Desktop View: Horizontal 7-Stage Pill Selector + 3D Perspective Stage Deck */}
      <div className="hidden lg:block space-y-8">
        <div className="grid grid-cols-7 gap-2.5">
          {IMPLEMENTATION_CYCLE.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx];
            const accent = STAGE_ACCENTS[idx];
            const isActive = idx === activeIdx;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group flex flex-col items-start gap-2 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                  isActive
                    ? accent.activeBtn
                    : 'border-rule bg-surface text-ink hover:border-ocean hover:-translate-y-0.5'
                }`}
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                    isActive
                      ? 'border-white/30 bg-white/15 text-white'
                      : accent.chipBg
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-display text-xs font-bold leading-snug">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* True 3D Interactive Perspective Deck */}
        <div
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          onPointerDown={(e) => handlePointerStart(e.clientX, e.clientY)}
          onPointerUp={(e) => handlePointerEnd(e.clientX, e.clientY)}
          className="relative overflow-hidden rounded-2xl border border-rule bg-canvas px-8 py-12 select-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ocean/[0.04] to-transparent"
          />

          <div
            className="relative mx-auto h-[370px] w-full max-w-5xl flex items-center justify-center"
            style={{ perspective: 1400 }}
          >
            {IMPLEMENTATION_CYCLE.map((stage: CycleStage, idx: number) => {
              const offset = getWrappedOffset(idx, activeIdx, total);
              const absOffset = Math.abs(offset);
              if (absOffset > 2) return null;

              const Icon = STAGE_ICONS[idx];
              const accent = STAGE_ACCENTS[idx];
              const isActive = offset === 0;

              const translateX =
                offset === 0
                  ? '0%'
                  : offset === -1
                  ? '-58%'
                  : offset === 1
                  ? '58%'
                  : offset === -2
                  ? '-94%'
                  : '94%';

              const translateZ = absOffset === 0 ? 0 : absOffset === 1 ? -130 : -240;
              const rotateYVal = offset === 0 ? 0 : offset < 0 ? 20 : -20;
              const scaleVal = absOffset === 0 ? 1 : absOffset === 1 ? 0.86 : 0.74;
              const zIndexVal = 30 - absOffset * 10;

              return (
                <motion.div
                  key={stage.id}
                  initial={false}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY: rotateYVal,
                    scale: scaleVal,
                    opacity: 1,
                  }}
                  transition={{ duration: 0.55, ease: EXPO_OUT }}
                  style={{
                    zIndex: zIndexVal,
                    transformStyle: 'preserve-3d',
                    width: 'min(100%, 560px)',
                    position: 'absolute',
                  }}
                  onClick={() => {
                    if (!isActive) setActiveIdx(idx);
                  }}
                  className={isActive ? 'cursor-default' : 'cursor-pointer'}
                >
                  <motion.div
                    style={
                      isActive
                        ? {
                            rotateX: tiltRotateX,
                            rotateY: tiltRotateY,
                            transformStyle: 'preserve-3d',
                            boxShadow: `0 24px 50px -12px ${accent.ringGlow}, 0 6px 20px rgba(15, 23, 20, 0.1)`,
                          }
                        : {
                            boxShadow: '0 10px 24px -8px rgba(15, 23, 20, 0.08)',
                          }
                    }
                    className={`rounded-2xl border border-rule border-t-4 ${accent.topBar} ${accent.cardSurface} p-8 transition-colors ${
                      isActive ? '' : 'brightness-[0.98] saturate-[0.85]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${accent.chipBg}`}
                        >
                          <Icon className="h-6 w-6" />
                        </span>
                        <div>
                          <h3 className="font-display text-2xl font-bold text-ink leading-tight">
                            {stage.title}
                          </h3>
                          <p className={`mt-0.5 font-mono text-xs font-semibold ${accent.text}`}>
                            {stage.tagline}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-base text-ink-muted leading-relaxed">
                      {stage.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-rule grid grid-cols-1 gap-2">
                      {stage.focusPoints.map((pt) => (
                        <div
                          key={pt}
                          className="flex items-start gap-2.5 text-sm text-ink font-medium"
                        >
                          <Check className="h-4 w-4 text-emerald shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          <div className="relative z-40 mt-4 pt-4 border-t border-rule flex items-center justify-between gap-4 max-w-5xl mx-auto">
            <div className="flex items-center gap-1.5">
              {IMPLEMENTATION_CYCLE.map((stage, idx) => (
                <button
                  key={stage.id}
                  type="button"
                  aria-label={`Jump to ${stage.title}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-2 transition-all cursor-pointer rounded-full ${
                    idx === activeIdx
                      ? 'w-7 bg-saffron'
                      : 'w-2 bg-rule hover:bg-ocean/50'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous implementation stage"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-surface text-ink hover:bg-saffron hover:text-white hover:border-saffron transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next implementation stage"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-surface text-ink hover:bg-saffron hover:text-white hover:border-saffron transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
