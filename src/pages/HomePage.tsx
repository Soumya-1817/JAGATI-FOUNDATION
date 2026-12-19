import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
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
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  Handshake,
  HeartHandshake,
  Layers,
  Lightbulb,
  Share2,
  ShieldCheck,
  Sprout,
  Target,
  Users,
} from 'lucide-react';
import {
  HERO_SLIDES,
  HOME_INTRO,
  NEWS_ARTICLES,
  OBJECTIVES,
  PROGRAMMES,
  WHO_WE_ARE,
  WORK_WITH_US,
  type NewsArticle,
} from '../data/siteData';
import {
  fetchPublishedGalleryPhotos,
  fetchPublishedNewsArticles,
  type GalleryPhotoRecord,
} from '../lib/cms';
import {
  ClipReveal,
  InteractiveCursorCanvas,
  KineticMarquee,
  SectionTag,
  SharpFrame,
  TiltPicture,
} from '../components/MotionPrimitives';
import { CycleCarousel } from '../components/CycleCarousel';
import { TribalDivider, TribalPhotoCorners } from '../components/HeritageBorders';
import {
  NewsArticleModal,
  PhotoLightboxModal,
  type LightboxPhoto,
} from '../components/MediaModals';
import { EXPO_OUT } from '../components/motionConfig';

const MARQUEE_ITEMS = [
  'CLIMATE-RESILIENT VILLAGES (J-100)',
  'LIVELIHOODS & FPOs (J-LEDI)',
  'NUTRITION & WASH (J-FNHI)',
  'WOMEN COLLECTIVES (J-WEI)',
  'RIGHTS & GOVERNANCE (J-RIGI)',
  'GEOSCIENCES & GIS (J-EDRI)',
  'EVIDENCE OBSERVATORY (J-RKPEI)',
  'CSR & COMMUNITY PARTNERSHIPS',
];

const ACCENT_STYLES = {
  emerald: {
    topBar: 'border-t-4 border-t-emerald',
    badge: 'bg-emerald text-white',
    goalText: 'text-emerald',
    cardWash: 'bg-gradient-to-br from-emerald/[0.06] via-surface to-surface',
  },
  saffron: {
    topBar: 'border-t-4 border-t-saffron',
    badge: 'bg-saffron text-white',
    goalText: 'text-saffron',
    cardWash: 'bg-gradient-to-br from-saffron/[0.07] via-surface to-surface',
  },
  teal: {
    topBar: 'border-t-4 border-t-ocean',
    badge: 'bg-ocean text-white',
    goalText: 'text-ocean',
    cardWash: 'bg-gradient-to-br from-ocean/[0.06] via-surface to-surface',
  },
};

const NEWS_CARD_STYLES = [
  {
    topBar: 'border-t-4 border-t-saffron',
    surface: 'bg-gradient-to-br from-saffron/[0.07] via-surface to-surface',
    meta: 'text-saffron',
    cta: 'text-saffron group-hover:text-ocean',
  },
  {
    topBar: 'border-t-4 border-t-ocean',
    surface: 'bg-gradient-to-br from-ocean/[0.07] via-surface to-surface',
    meta: 'text-ocean',
    cta: 'text-ocean group-hover:text-saffron',
  },
  {
    topBar: 'border-t-4 border-t-emerald',
    surface: 'bg-gradient-to-br from-emerald/[0.07] via-surface to-surface',
    meta: 'text-emerald',
    cta: 'text-emerald group-hover:text-saffron',
  },
];

const CORE_VALUE_STYLES = [
  {
    icon: HeartHandshake,
    chip: 'bg-saffron/12 text-saffron border-saffron/25',
    titleAccent: 'text-saffron',
  },
  {
    icon: Users,
    chip: 'bg-ocean/12 text-ocean border-ocean/25',
    titleAccent: 'text-ocean',
  },
  {
    icon: Lightbulb,
    chip: 'bg-emerald/12 text-emerald border-emerald/25',
    titleAccent: 'text-emerald',
  },
  {
    icon: Share2,
    chip: 'bg-ocean/12 text-ocean border-ocean/25',
    titleAccent: 'text-ocean',
  },
  {
    icon: ShieldCheck,
    chip: 'bg-saffron/12 text-saffron border-saffron/25',
    titleAccent: 'text-saffron',
  },
  {
    icon: Sprout,
    chip: 'bg-emerald/12 text-emerald border-emerald/25',
    titleAccent: 'text-emerald',
  },
];

export const HomePage: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [activeObj, setActiveObj] = useState<number>(0);
  const [mobileOpenObj, setMobileOpenObj] = useState<number | null>(0);
  const [cmsNews, setCmsNews] = useState<NewsArticle[]>([]);
  const [cmsGallery, setCmsGallery] = useState<GalleryPhotoRecord[]>([]);
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);
  const [activeNewsModal, setActiveNewsModal] = useState<NewsArticle | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    let active = true;
    void fetchPublishedNewsArticles().then((items) => {
      if (active) setCmsNews(items);
    });
    void fetchPublishedGalleryPhotos().then((photos) => {
      if (active) setCmsGallery(photos);
    });
    return () => {
      active = false;
    };
  }, []);

  const goToNextSlide = () => {
    setSlideDirection(1);
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const goToPrevSlide = () => {
    setSlideDirection(-1);
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleSwipeStart = (x: number, y: number) => {
    swipeStartRef.current = { x, y };
  };

  const handleSwipeEnd = (x: number, y: number) => {
    if (!swipeStartRef.current) return;
    const dx = x - swipeStartRef.current.x;
    const dy = y - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        goToNextSlide();
      } else {
        goToPrevSlide();
      }
      return;
    }

    if (Math.hypot(dx, dy) < 8) {
      const slide = HERO_SLIDES[slideIdx];
      setLightboxPhoto({
        imageUrl: slide.image,
        caption: slide.caption,
        location: slide.location,
        tag: 'FIELD ARCHIVE',
      });
    }
  };

  const heroTiltX = useMotionValue(0.5);
  const heroTiltY = useMotionValue(0.5);
  const smoothTiltX = useSpring(heroTiltX, { stiffness: 120, damping: 20 });
  const smoothTiltY = useSpring(heroTiltY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(smoothTiltX, [0, 1], [-4, 4]);
  const rotateX = useTransform(smoothTiltY, [0, 1], [4, -4]);

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    heroTiltX.set((e.clientX - rect.left) / Math.max(rect.width, 1));
    heroTiltY.set((e.clientY - rect.top) / Math.max(rect.height, 1));
  };

  const handleHeroLeave = () => {
    heroTiltX.set(0.5);
    heroTiltY.set(0.5);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideDirection(1);
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slideIdx]);

  const currentSlide = HERO_SLIDES[slideIdx];
  const nextSlide = HERO_SLIDES[(slideIdx + 1) % HERO_SLIDES.length];

  return (
    <div>
      {/* 1. LUMINOUS WHITE-FIRST HERO WITH CURSOR-REACTIVE CONSTELLATION */}
      <section
        onMouseMove={handleHeroMove}
        onMouseLeave={handleHeroLeave}
        className="relative bg-hero-luminous text-ink overflow-hidden"
      >
        <InteractiveCursorCanvas />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Typography Column */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
              <div className="space-y-6">
                <ClipReveal delay={0.04}>
                  <h1 className="font-display text-4xl sm:text-5xl xl:text-[60px] font-bold uppercase leading-[1.04] tracking-[-0.03em] text-ink">
                    EMPOWERING{' '}
                    <span className="text-saffron">TRIBAL COMMUNITIES.</span>
                    <br />
                    BUILDING{' '}
                    <span className="text-emerald">SUSTAINABLE FUTURES.</span>
                  </h1>
                </ClipReveal>

                <ClipReveal delay={0.08}>
                  <p className="max-w-[65ch] text-base sm:text-[17px] text-ink-muted leading-[1.62]">
                    {HOME_INTRO.heroIntro}
                  </p>
                </ClipReveal>

                <ClipReveal delay={0.12}>
                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <Link
                      to="/programmes"
                      className="inline-flex items-center justify-center bg-saffron px-6 py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-white border border-saffron transition-colors hover:bg-emerald hover:border-emerald"
                    >
                      Explore Programmes
                    </Link>
                    <Link
                      to="/work-with-us"
                      className="inline-flex items-center justify-center border border-ocean bg-ocean px-6 py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-ocean"
                    >
                      Work With Us
                    </Link>
                  </div>
                </ClipReveal>
              </div>

              {/* Hero Bottom Credential Strip */}
              <div className="pt-6 border-t border-rule grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
                <div>
                  <div className="text-ink-muted">STATUTORY STATUS</div>
                  <div className="mt-1 text-emerald font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-saffron" />
                    12AB & 80G Certified
                  </div>
                </div>
                <div>
                  <div className="text-ink-muted">REGISTRY</div>
                  <div className="mt-1 text-ocean font-semibold">NITI Aayog NGO Darpan</div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="text-ink-muted">HEADQUARTERS</div>
                  <div className="mt-1 text-ink font-semibold">Bhubaneswar, Odisha</div>
                </div>
              </div>
            </div>

            {/* Hero Field Visual Carousel Column with Cursor-Reactive 3D Tilt */}
            <motion.div
              style={{ rotateX, rotateY, transformPerspective: 1000 }}
              className="lg:col-span-5 relative"
            >
              {/* Crisp offset architectural frame */}
              <div
                aria-hidden
                className="hidden sm:block absolute -bottom-3 -right-3 top-3 left-3 border-2 border-ocean/25 bg-ocean/5 pointer-events-none"
              />

              <div
                onTouchStart={(e) => {
                  if ((e.target as HTMLElement).closest('button')) return;
                  const t = e.changedTouches[0];
                  if (t) handleSwipeStart(t.clientX, t.clientY);
                }}
                onTouchEnd={(e) => {
                  const t = e.changedTouches[0];
                  if (t) handleSwipeEnd(t.clientX, t.clientY);
                }}
                onPointerDown={(e) => {
                  if (e.pointerType === 'touch') return;
                  if ((e.target as HTMLElement).closest('button')) return;
                  handleSwipeStart(e.clientX, e.clientY);
                }}
                onPointerUp={(e) => {
                  if (e.pointerType === 'touch') return;
                  handleSwipeEnd(e.clientX, e.clientY);
                }}
                className="relative min-h-[380px] sm:min-h-[450px] rounded-xl border border-rule/80 bg-surface overflow-hidden shadow-sm touch-pan-y select-none cursor-zoom-in"
              >
                <TribalPhotoCorners />

                <AnimatePresence initial={false}>
                  <motion.div
                    key={currentSlide.id}
                    initial={{
                      clipPath:
                        slideDirection >= 0
                          ? 'inset(0 0 0 100%)'
                          : 'inset(0 100% 0 0)',
                      scale: 1.05,
                    }}
                    animate={{ clipPath: 'inset(0 0 0 0%)', scale: 1 }}
                    exit={{ opacity: 0.99 }}
                    transition={{ duration: 0.7, ease: EXPO_OUT }}
                    className="absolute inset-0"
                  >
                    <img
                      src={currentSlide.image}
                      alt={currentSlide.caption}
                      draggable={false}
                      decoding="async"
                      className="h-full w-full object-cover pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08120e]/90 via-[#08120e]/35 to-transparent" />
                  </motion.div>
                </AnimatePresence>
                {/* Preload only the upcoming hero slide for fast initial load */}
                <div className="hidden" aria-hidden>
                  <img src={nextSlide.image} alt="" decoding="async" />
                </div>

                {/* Top bar */}
                <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                  <motion.span
                    key={`badge-${currentSlide.id}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35 }}
                    className="bg-white/95 border border-rule px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0f1714]"
                  >
                    FIELD ARCHIVE // {currentSlide.id} / 06
                  </motion.span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous field image"
                      onClick={goToPrevSlide}
                      className="flex h-8 w-8 items-center justify-center border border-rule bg-white/95 text-[#0f1714] hover:bg-saffron hover:text-white hover:border-saffron transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next field image"
                      onClick={goToNextSlide}
                      className="flex h-8 w-8 items-center justify-center border border-rule bg-white/95 text-[#0f1714] hover:bg-saffron hover:text-white hover:border-saffron transition-colors cursor-pointer"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Bottom slide caption + animated timer bars + 50% white notice */}
                <div className="absolute bottom-0 left-0 right-0 z-10 px-5 pt-5 pb-3.5 space-y-2.5">
                  <span className="inline-block bg-white/95 border border-rule px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0f1714] font-semibold">
                    {currentSlide.location}
                  </span>
                  <p className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                    {currentSlide.caption}
                  </p>
                  <div className="grid grid-cols-6 gap-1.5 pt-1">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-label={`View slide ${s.id}`}
                        onClick={() => {
                          setSlideDirection(idx >= slideIdx ? 1 : -1);
                          setSlideIdx(idx);
                        }}
                        className="group py-1 cursor-pointer"
                      >
                        <div className="h-[3px] w-full bg-white/30 overflow-hidden">
                          {idx === slideIdx && (
                            <motion.div
                              key={`bar-${slideIdx}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 5.5, ease: 'linear' }}
                              className="h-full w-full bg-saffron origin-left"
                            />
                          )}
                          {idx < slideIdx && <div className="h-full w-full bg-white/80" />}
                        </div>
                      </button>
                    ))}
                  </div>
                  <p className="pl-6 font-sans text-[10.5px] tracking-[0.01em] text-white/50 leading-tight">
                    This picture is AI enhanced , the original picture belongs to JAGATI FOUNDATION
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. KINETIC MANDATE MARQUEE + TRIBAL CHECKS DIVIDER */}
      <KineticMarquee items={MARQUEE_ITEMS} dark={false} />
      <TribalDivider variant="checks" />

      {/* 3. COMPACT PURPOSE (VISION & MISSION) + HORIZONTAL 6 CORE VALUES STRIP */}
      <section className="py-12 lg:py-20 bg-surface">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-10">
          {/* Compact Vision & Mission Editorial Band */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              <SectionTag index="PURPOSE" label="Vision & Mission" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-ink leading-tight">
                Grounded in Community Leadership & Ecological Harmony
              </h2>
              <div className="flex flex-wrap gap-4 pt-1">
                <Link
                  to="/who-we-are#vision-mission"
                  className="font-display text-sm text-ocean font-semibold hover:text-saffron transition-colors"
                >
                  About JAGATI Foundation
                </Link>
                <Link
                  to="/who-we-are#trustees"
                  className="font-display text-sm text-emerald font-semibold hover:text-saffron transition-colors"
                >
                  Board & Team
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ duration: 0.22, ease: EXPO_OUT }}
                className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-ocean/10 via-ocean/[0.04] to-surface dark:from-ocean/25 dark:via-ocean/15 dark:to-surface border border-ocean/25 hover:border-ocean/60 shadow-xs hover:shadow-lg p-5 sm:p-6 space-y-2.5 transition-colors cursor-default"
              >
                <div className="flex items-center justify-between">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ocean font-semibold">
                    OUR VISION
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ocean/15 text-ocean group-hover:bg-ocean group-hover:text-white transition-colors">
                    <Compass className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-ink group-hover:text-ocean transition-colors leading-snug">
                  Inclusive, Equitable & Sustainable Society
                </h3>
                <p className="text-[15px] sm:text-base text-ink-muted leading-[1.6] max-w-[65ch]">
                  {WHO_WE_ARE.vision.statement}
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ duration: 0.22, ease: EXPO_OUT }}
                className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-emerald/10 via-emerald/[0.04] to-surface dark:from-emerald/25 dark:via-emerald/15 dark:to-surface border border-emerald/25 hover:border-emerald/60 shadow-xs hover:shadow-lg p-5 sm:p-6 space-y-2.5 transition-colors cursor-default"
              >
                <div className="flex items-center justify-between">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald font-semibold">
                    OUR MISSION
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald/15 text-emerald group-hover:bg-emerald group-hover:text-white transition-colors">
                    <Target className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-ink group-hover:text-emerald transition-colors leading-snug">
                  Empowering Communities Through Collective Action
                </h3>
                <p className="text-[15px] sm:text-base text-ink-muted leading-[1.6] max-w-[65ch]">
                  {WHO_WE_ARE.mission.statement}
                </p>
              </motion.div>
            </div>
          </div>

          {/* All 6 Core Values Together Horizontally With Icons */}
          <div className="pt-8 border-t border-rule/80 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1.5">
                <SectionTag index="ETHOS" label="Core Principles" />
                <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-ink">
                  Our Core Values
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-y-6 sm:gap-y-8 xl:gap-y-0 xl:divide-x divide-rule/80">
              {WHO_WE_ARE.coreValues.map((val, idx) => {
                const style = CORE_VALUE_STYLES[idx % CORE_VALUE_STYLES.length];
                const Icon = style.icon;
                return (
                  <div
                    key={val.title}
                    className="xl:px-5 first:xl:pl-0 last:xl:pr-0 flex flex-col gap-3"
                  >
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${style.chip}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-base font-bold text-ink leading-snug">
                      {val.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-[1.6]">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <TribalDivider variant="leaves" />

      {/* 4. 7-STAGE 3D INTERACTIVE IMPLEMENTATION CYCLE */}
      <section className="py-12 lg:py-20 bg-surface">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-8">
          <div className="space-y-3 max-w-[65ch]">
            <SectionTag index="APPROACH" label="Community Action Model" />
            <ClipReveal>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[-0.025em] text-ink">
                Our Seven-Stage Implementation Cycle
              </h2>
            </ClipReveal>
            <p className="text-base sm:text-[17px] text-ink-muted leading-[1.62]">
              Select any stage across the interactive 3D architecture below to see how communities lead every step from baseline assessment to sustainable scale.
            </p>
          </div>

          <CycleCarousel />
        </div>
      </section>

      {/* 6. LATEST NEWS & UPDATES (TOP SECTION — NEWEST FIRST) */}
      <section className="py-12 lg:py-20 bg-canvas">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3">
              <SectionTag index="LATEST NEWS" label="News & Updates" />
              <ClipReveal>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[-0.025em] text-ink">
                  Latest News & Updates
                </h2>
              </ClipReveal>
            </div>
            <div className="flex flex-wrap gap-3 self-start md:self-auto">
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center rounded-lg border border-rule bg-surface px-5 py-3 font-display text-sm font-bold tracking-[0.03em] text-ink hover:border-ocean transition-colors"
              >
                Photos & Videos Gallery
              </Link>
              <Link
                to="/news-room"
                className="inline-flex items-center justify-center rounded-lg border border-ocean px-5 py-3 font-display text-sm font-bold tracking-[0.03em] text-ocean hover:bg-ocean hover:text-white transition-colors"
              >
                All Updates
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...cmsNews, ...NEWS_ARTICLES].slice(0, 3).map((article, idx) => {
              const newsStyle = NEWS_CARD_STYLES[idx % NEWS_CARD_STYLES.length];
              return (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EXPO_OUT }}
              >
                <SharpFrame
                  className={`h-full rounded-xl overflow-hidden ${newsStyle.topBar} ${newsStyle.surface}`}
                  contentClassName="flex flex-col"
                >
                  <TiltPicture className="relative aspect-[16/10] w-full overflow-hidden border-b border-rule/80 bg-surface">
                    {article.images[0] ? (
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxPhoto({
                            imageUrl: article.images[0],
                            caption: article.title,
                            location: article.location,
                            tag: article.category.toUpperCase(),
                          })
                        }
                        aria-label={`View photo for ${article.title}`}
                        className="block h-full w-full cursor-zoom-in text-left"
                      >
                        <img
                          src={article.images[0]}
                          alt={article.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </button>
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-canvas font-mono text-xs text-ink-muted">
                        JAGATI Field Update
                      </div>
                    )}
                    <span className="pointer-events-none absolute top-3 left-3 rounded-md bg-white/95 border border-rule px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0f1714]">
                      {article.category}
                    </span>
                  </TiltPicture>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveNewsModal(article)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveNewsModal(article);
                      }
                    }}
                    className="p-6 flex-1 flex flex-col justify-between cursor-pointer group text-left"
                  >
                    <div>
                      <div className={`font-mono text-xs font-semibold ${newsStyle.meta}`}>
                        {article.date} — {article.location}
                      </div>
                      <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-ink leading-snug group-hover:text-ocean transition-colors">
                        {article.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] sm:text-base text-ink-muted leading-[1.6] max-w-[65ch]">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className={`mt-6 pt-4 border-t border-rule/80 flex items-center justify-between font-display text-sm font-bold transition-colors ${newsStyle.cta}`}>
                      <span>Read Full Update</span>
                    </div>
                  </div>
                </SharpFrame>
              </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <TribalDivider variant="diamonds" />

      {/* 4. SEVEN CORE OBJECTIVES — CRISP READABLE INDEX */}
      <section className="py-12 lg:py-20 bg-surface">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3">
              <SectionTag index="MANDATE" label="TRUST OBJECTIVES I — VII" />
              <ClipReveal>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[-0.025em] text-ink">
                  Seven Pillars of Charitable Action
                </h2>
              </ClipReveal>
            </div>
            <p className="max-w-md text-sm sm:text-base text-ink-muted">
              Select any objective to inspect the full statutory mandate guiding JAGATI Foundation’s non-profit interventions.
            </p>
          </div>

          {/* Mobile & Tablet Inline Accordion (content opens directly below clicked objective) */}
          <div className="lg:hidden border border-rule divide-y divide-rule bg-surface">
            {OBJECTIVES.map((obj, idx) => {
              const isOpen = mobileOpenObj === idx;
              return (
                <div key={obj.code}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setMobileOpenObj(isOpen ? null : idx)}
                    className={`relative w-full text-left px-4 sm:px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isOpen ? 'bg-ocean text-white' : 'bg-canvas hover:bg-surface text-ink'
                    }`}
                  >
                    {isOpen && (
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-saffron" />
                    )}
                    <div className="flex items-start gap-3">
                      <span
                        className={`font-condensed text-xl font-bold leading-none pt-0.5 ${
                          isOpen ? 'text-saffron' : 'text-emerald'
                        }`}
                      >
                        {obj.numeral}.
                      </span>
                      <div>
                        <div
                          className={`font-mono text-[10px] uppercase tracking-[0.16em] font-medium ${
                            isOpen ? 'text-white/80' : 'text-ink-muted'
                          }`}
                        >
                          {obj.tag}
                        </div>
                        <div className="mt-0.5 font-display text-sm sm:text-base font-bold leading-snug">
                          {obj.title}
                        </div>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-saffron' : 'text-ink-muted'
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
                        className="overflow-hidden bg-surface border-t border-rule"
                      >
                        <div className="p-5 space-y-4">
                          <div className="flex items-center justify-between border-b border-rule pb-3">
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-saffron font-semibold">
                              {obj.code} // {obj.tag}
                            </span>
                          </div>
                          <h3 className="font-display text-xl font-bold text-ink leading-snug">
                            {obj.numeral}) {obj.title}
                          </h3>
                          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                            {obj.description}
                          </p>
                          <div className="pt-3 border-t border-rule">
                            <Link
                              to="/programmes"
                              className="inline-flex items-center font-display text-xs font-bold uppercase tracking-[0.14em] text-ocean hover:text-saffron transition-colors"
                            >
                              See Translating Programmes
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop Side-by-Side Split */}
          <div className="hidden lg:grid lg:grid-cols-12 border border-rule bg-surface">
            {/* Left Index List */}
            <div className="lg:col-span-5 divide-y divide-rule border-b lg:border-b-0 lg:border-r border-rule bg-canvas">
              {OBJECTIVES.map((obj, idx) => {
                const selected = idx === activeObj;
                return (
                  <button
                    key={obj.code}
                    type="button"
                    onClick={() => setActiveObj(idx)}
                    className={`relative w-full text-left px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-ocean text-white'
                        : 'hover:bg-surface text-ink'
                    }`}
                  >
                    {selected && (
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-saffron" />
                    )}
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`font-condensed text-xl font-bold leading-none pt-0.5 ${
                          selected ? 'text-saffron' : 'text-emerald'
                        }`}
                      >
                        {obj.numeral}.
                      </span>
                      <div>
                        <div
                          className={`font-mono text-[10px] uppercase tracking-[0.16em] font-medium ${
                            selected ? 'text-white/80' : 'text-ink-muted'
                          }`}
                        >
                          {obj.tag}
                        </div>
                        <div className="mt-0.5 font-display text-sm sm:text-[15px] font-bold leading-snug">
                          {obj.title}
                        </div>
                      </div>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        selected ? 'text-saffron translate-x-0.5' : 'text-ink-muted'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Detail Canvas */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-surface">
              <AnimatePresence mode="wait">
                <motion.div
                  key={OBJECTIVES[activeObj].code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: EXPO_OUT }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-rule pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-saffron font-semibold">
                      {OBJECTIVES[activeObj].code} // {OBJECTIVES[activeObj].tag}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight">
                    {OBJECTIVES[activeObj].numeral}) {OBJECTIVES[activeObj].title}
                  </h3>
                  <p className="text-base sm:text-[17px] text-ink-muted leading-[1.75]">
                    {OBJECTIVES[activeObj].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 pt-6 border-t border-rule flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  NON-PROFIT PUBLIC CHARITABLE MANDATE
                </span>
                <Link
                  to="/programmes"
                  className="inline-flex items-center font-display text-xs font-bold uppercase tracking-[0.14em] text-ocean hover:text-saffron transition-colors"
                >
                  See Translating Programmes
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. UNIFIED ACTION & COLLABORATION HUB — PROGRAMMES + WORK WITH US AS CO-EQUAL PILLARS */}
      <section className="py-16 sm:py-24 bg-canvas">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-16">
          {/* Unified Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-rule pb-8">
            <div className="space-y-3">
              <SectionTag index="ACTION" label="PROGRAMMES & COLLABORATION" />
              <ClipReveal>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[-0.025em] text-ink">
                  Our Programmes & How We Work Together
                </h2>
              </ClipReveal>
              <p className="max-w-3xl text-base sm:text-[17px] text-ink-muted leading-relaxed">
                Our thematic initiatives and our partnerships with institutions, volunteers, and researchers operate side-by-side—equally essential to building climate-resilient, self-reliant communities.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/programmes"
                className="inline-flex items-center gap-2 border border-ocean bg-ocean px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-emerald hover:border-emerald transition-colors"
              >
                <Layers className="h-4 w-4" />
                <span>All Programmes</span>
              </Link>
              <Link
                to="/work-with-us"
                className="inline-flex items-center gap-2 border border-saffron bg-saffron px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-emerald hover:border-emerald transition-colors"
              >
                <Handshake className="h-4 w-4" />
                <span>Work With Us</span>
              </Link>
            </div>
          </div>

          {/* Thematic Programmes */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-emerald font-semibold">
                THEMATIC PROGRAMMES (J-LEDI TO J-RKPEI)
              </div>
              <Link
                to="/programmes"
                className="hidden sm:inline-flex items-center font-mono text-xs uppercase tracking-[0.14em] text-ocean hover:text-saffron font-semibold"
              >
                Full Programme Directory
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {PROGRAMMES.map((prog, index) => {
                const style = ACCENT_STYLES[prog.accent];
                return (
                  <motion.div
                    key={prog.slug}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.4, delay: index * 0.04, ease: EXPO_OUT }}
                    className={index === 6 ? 'md:col-span-2 lg:col-span-3' : ''}
                  >
                    <SharpFrame className={`h-full rounded-xl overflow-hidden ${style.topBar} ${style.cardWash}`}>
                      <div
                        className={`grid ${
                          index === 6 ? 'lg:grid-cols-12' : 'grid-cols-1'
                        } h-full`}
                      >
                        <TiltPicture
                          className={`relative overflow-hidden border-b ${
                            index === 6
                              ? 'lg:col-span-4 lg:border-b-0 lg:border-r aspect-[16/10] lg:aspect-auto lg:h-full'
                              : 'aspect-[16/10] w-full'
                          } border-rule/80`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxPhoto({
                                imageUrl: prog.image,
                                caption: `${prog.fullTitle} (${prog.code})`,
                                location: prog.goalAcronym,
                                tag: 'THEMATIC PROGRAMME',
                              })
                            }
                            aria-label={`View photo for ${prog.shortTitle}`}
                            className="block h-full w-full cursor-zoom-in text-left"
                          >
                            <img
                              src={prog.image}
                              alt={prog.fullTitle}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          </button>
                          <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
                            <span className="rounded-md bg-white/95 border border-rule px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0f1714]">
                              {prog.code}
                            </span>
                            <span className="rounded-md bg-white/95 border border-rule px-2 py-1 font-mono text-[11px] text-[#0f1714] font-medium">
                              {prog.components.length} Components
                            </span>
                          </div>
                        </TiltPicture>

                        <Link
                          to={`/programmes/${prog.slug}`}
                          className={`group p-6 flex flex-col justify-between ${
                            index === 6 ? 'lg:col-span-8' : ''
                          }`}
                        >
                          <div>
                            <div
                              className={`font-mono text-xs font-semibold ${style.goalText}`}
                            >
                              Goal: {prog.goalAcronym}
                            </div>
                            <h3 className="mt-2 font-display text-xl font-bold text-ink group-hover:text-ocean transition-colors">
                              {prog.shortTitle}
                            </h3>
                            <p className="mt-2.5 text-[15px] sm:text-base text-ink-muted leading-[1.6] max-w-[65ch]">
                              {prog.summary}
                            </p>
                          </div>

                          <div className="mt-6 pt-4 border-t border-rule/80 flex items-center justify-between font-display text-sm font-bold text-ink group-hover:text-saffron transition-colors">
                            <span>Inspect {prog.code} Framework</span>
                          </div>
                        </Link>
                      </div>
                    </SharpFrame>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Work With Us — Co-Equal Collaboration Pillars */}
          <div className="pt-8 border-t border-rule space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-saffron font-semibold">
                  WORK WITH US
                </div>
                <p className="mt-1.5 text-base text-ink-muted max-w-3xl">
                  Partner with JAGATI Foundation across CSR projects, government convergence, grassroots volunteering, and academic fieldwork.
                </p>
              </div>
              <Link
                to="/donate"
                className="inline-flex items-center justify-center bg-emerald px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-saffron transition-colors self-start sm:self-auto shrink-0"
              >
                Support via 80G Donation
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {WORK_WITH_US.tracks.map((track, idx) => {
                const trackAccent =
                  idx === 0
                    ? 'border-t-4 border-t-ocean bg-gradient-to-br from-ocean/[0.06] via-surface to-surface'
                    : idx === 1
                    ? 'border-t-4 border-t-emerald bg-gradient-to-br from-emerald/[0.06] via-surface to-surface'
                    : 'border-t-4 border-t-saffron bg-gradient-to-br from-saffron/[0.07] via-surface to-surface';
                return (
                  <motion.div
                    key={track.id}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <SharpFrame
                      className={`h-full rounded-2xl overflow-hidden p-6 sm:p-7 ${trackAccent}`}
                      contentClassName="flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-3 border-b border-rule pb-3">
                          <div>
                            <h3 className="font-display text-xl font-bold text-ink">
                              {track.title}
                            </h3>
                            <p className="mt-1 font-mono text-[11px] text-ocean font-medium">
                              {track.subtitle}
                            </p>
                          </div>
                          <Handshake className="h-4 w-4 text-ocean shrink-0 mt-1" />
                        </div>
                        <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                          {track.description}
                        </p>
                        <ul className="pt-2 space-y-2 border-t border-rule">
                          {track.deliverables.map((d) => (
                            <li
                              key={d}
                              className="flex items-start gap-2 text-xs sm:text-sm text-ink font-medium"
                            >
                              <Check className="h-4 w-4 text-emerald shrink-0 mt-0.5" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link
                        to={`/work-with-us?track=${track.id}`}
                        className="mt-6 pt-4 border-t border-rule/80 flex items-center justify-between font-display text-sm font-bold text-ocean hover:text-saffron transition-colors"
                      >
                        <span>Apply / Collaborate</span>
                      </Link>
                    </SharpFrame>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {cmsGallery.length > 0 && (
        <section className="py-12 lg:py-20 bg-surface">
          <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-8">
            <div className="space-y-3">
              <SectionTag index="GALLERY" label="Recent Field Archive" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-ink">
                Latest Field Highlights
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cmsGallery.slice(0, 6).map((photo) => (
                <SharpFrame key={photo.id} className="overflow-hidden">
                  <TiltPicture className="aspect-[16/10] w-full overflow-hidden border-b border-rule/80">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxPhoto({
                          imageUrl: photo.image_url,
                          caption: photo.caption,
                          location: photo.location || 'Odisha & India',
                          tag: 'FIELD HIGHLIGHT',
                        })
                      }
                      aria-label={`View photo: ${photo.caption}`}
                      className="block h-full w-full cursor-zoom-in text-left"
                    >
                      <img
                        src={photo.image_url}
                        alt={photo.caption}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  </TiltPicture>
                  <div className="p-4 space-y-1">
                    {photo.location && (
                      <div className="font-mono text-xs text-saffron font-semibold">
                        {photo.location}
                      </div>
                    )}
                    <div className="text-[15px] font-medium text-ink leading-snug">
                      {photo.caption}
                    </div>
                  </div>
                </SharpFrame>
              ))}
            </div>
          </div>
        </section>
      )}

      <PhotoLightboxModal
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />
      <NewsArticleModal
        article={activeNewsModal}
        onClose={() => setActiveNewsModal(null)}
      />
    </div>
  );
};
