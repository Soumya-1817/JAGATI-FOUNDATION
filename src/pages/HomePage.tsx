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
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Handshake,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import {
  HERO_SLIDES,
  HOME_INTRO,
  NEWS_ARTICLES,
  OBJECTIVES,
  PROGRAMMES,
  WORK_WITH_US,
  type NewsArticle,
} from '../data/siteData';
import {
  fetchPublishedGalleryPhotos,
  fetchPublishedNewsArticles,
  type GalleryPhotoRecord,
} from '../lib/cms';
import {
  AnimatedCounter,
  ArchitecturalRule,
  ClipReveal,
  InteractiveCursorCanvas,
  KineticMarquee,
  SectionTag,
  SharpFrame,
  TiltPicture,
} from '../components/MotionPrimitives';
import {
  HorizontalWovenBorder,
  WovenMotifStamp,
} from '../components/HeritageBorders';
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
  },
  saffron: {
    topBar: 'border-t-4 border-t-saffron',
    badge: 'bg-saffron text-white',
    goalText: 'text-saffron',
  },
  teal: {
    topBar: 'border-t-4 border-t-ocean',
    badge: 'bg-ocean text-white',
    goalText: 'text-ocean',
  },
};

export const HomePage: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [activeObj, setActiveObj] = useState<number>(0);
  const [mobileOpenObj, setMobileOpenObj] = useState<number | null>(0);
  const [cmsNews, setCmsNews] = useState<NewsArticle[]>([]);
  const [cmsGallery, setCmsGallery] = useState<GalleryPhotoRecord[]>([]);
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
  const totalComponents = PROGRAMMES.reduce((sum, p) => sum + p.components.length, 0);

  return (
    <div>
      {/* 1. LUMINOUS WHITE-FIRST HERO WITH CURSOR-REACTIVE CONSTELLATION */}
      <section
        onMouseMove={handleHeroMove}
        onMouseLeave={handleHeroLeave}
        className="relative bg-hero-luminous text-ink overflow-hidden border-b border-rule"
      >
        <InteractiveCursorCanvas />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Typography Column */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
              <div className="space-y-6">
                <ClipReveal>
                  <div className="inline-flex items-center gap-3 border border-ocean/25 bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ocean font-semibold shadow-xs">
                    <span className="h-2 w-2 bg-saffron" />
                    <span>PUBLIC CHARITABLE TRUST • INDIA</span>
                  </div>
                </ClipReveal>

                <ClipReveal delay={0.04}>
                  <h1 className="font-display text-4xl sm:text-5xl xl:text-[64px] font-bold uppercase leading-[1.03] tracking-[-0.03em] text-ink">
                    SUSTAINABLE PATHWAYS{' '}
                    <span className="text-saffron">FOR INCLUSIVE</span>{' '}
                    <span className="text-emerald">DEVELOPMENT</span>
                  </h1>
                </ClipReveal>

                <ClipReveal delay={0.08}>
                  <p className="max-w-2xl text-base sm:text-lg text-ink-muted leading-[1.7]">
                    <strong className="text-ink font-semibold">
                      Joint Action For Growth And Transformative Initiatives (JAGATI) Foundation
                    </strong>{' '}
                    bridges policy, scientific knowledge, and community ownership—empowering rural, tribal, and marginalized communities across India.
                  </p>
                </ClipReveal>

                <ClipReveal delay={0.12}>
                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <Link
                      to="/programmes"
                      className="group inline-flex items-center gap-3 bg-saffron px-6 py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-white border border-saffron transition-colors hover:bg-emerald hover:border-emerald"
                    >
                      <span>Explore 07 Programmes</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    <Link
                      to="/work-with-us"
                      className="group inline-flex items-center gap-3 border border-ocean bg-ocean px-6 py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-ocean"
                    >
                      <span>Work With Us</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      to="/donate"
                      className="inline-flex items-center gap-2 border border-emerald bg-surface px-5 py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-emerald transition-colors hover:bg-emerald hover:text-white"
                    >
                      <span>Donate (80G)</span>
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
              <motion.div
                aria-hidden
                animate={{ x: [0, 4, 0], y: [0, -4, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:block absolute -bottom-3 -right-3 top-3 left-3 border-2 border-ocean/25 bg-ocean/5 pointer-events-none"
              />

              <div
                onTouchStart={(e) => {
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
                className="relative min-h-[380px] sm:min-h-[450px] border border-rule bg-surface overflow-hidden shadow-sm touch-pan-y select-none cursor-grab active:cursor-grabbing"
              >
                <span className="pointer-events-none absolute top-0 left-0 z-20 h-3.5 w-3.5 border-t-3 border-l-3 border-saffron" />
                <span className="pointer-events-none absolute bottom-0 right-0 z-20 h-3.5 w-3.5 border-b-3 border-r-3 border-emerald" />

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
                      className="h-full w-full object-cover pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08120e]/90 via-[#08120e]/35 to-transparent" />
                  </motion.div>
                </AnimatePresence>
                {/* Preload remaining hero slides for zero-flash transitions */}
                <div className="hidden" aria-hidden>
                  {HERO_SLIDES.map((s) => (
                    <img key={s.id} src={s.image} alt="" />
                  ))}
                </div>

                {/* Top bar */}
                <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                  <motion.span
                    key={`badge-${currentSlide.id}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35 }}
                    className="bg-surface/95 border border-rule px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink"
                  >
                    FIELD ARCHIVE // {currentSlide.id} / 06
                  </motion.span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous field image"
                      onClick={goToPrevSlide}
                      className="flex h-8 w-8 items-center justify-center border border-rule bg-surface/95 text-ink hover:bg-saffron hover:text-white hover:border-saffron transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next field image"
                      onClick={goToNextSlide}
                      className="flex h-8 w-8 items-center justify-center border border-rule bg-surface/95 text-ink hover:bg-saffron hover:text-white hover:border-saffron transition-colors cursor-pointer"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Bottom slide caption + animated timer bars */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-5 space-y-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-saffron font-semibold">
                    {currentSlide.location}
                  </div>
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
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. KINETIC MANDATE MARQUEE + REFINED HORIZONTAL BORDER */}
      <KineticMarquee items={MARQUEE_ITEMS} dark={false} />
      <HorizontalWovenBorder variant="pasapalli" />

      {/* 3. LATEST NEWS & FIELD DISPATCHES (TOP SECTION — NEWEST FIRST) */}
      <section className="py-14 sm:py-20 bg-surface border-b border-rule">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3">
              <SectionTag index="LATEST NEWS" label="OUR NEWS ROOM" />
              <ClipReveal>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[-0.025em] text-ink">
                  Latest News & Field Dispatches
                </h2>
              </ClipReveal>
            </div>
            <Link
              to="/news-room"
              className="inline-flex items-center gap-2 border border-ocean px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-ocean hover:bg-ocean hover:text-white transition-colors self-start md:self-auto"
            >
              <span>All Dispatches</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...cmsNews, ...NEWS_ARTICLES].slice(0, 3).map((article, idx) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EXPO_OUT }}
              >
                <SharpFrame className="h-full flex flex-col">
                  <TiltPicture className="relative h-52 overflow-hidden border-b border-rule bg-surface">
                    {article.images[0] ? (
                      <img
                        src={article.images[0]}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-canvas font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                        JAGATI Dispatch
                      </div>
                    )}
                    <span className="absolute top-3 left-3 bg-ocean px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white">
                      {article.category}
                    </span>
                  </TiltPicture>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-ocean font-semibold">
                        {article.date} // {article.location}
                      </div>
                      <h3 className="mt-2.5 font-display text-lg sm:text-xl font-bold text-ink leading-snug">
                        {article.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                    <Link
                      to={`/news-room?article=${article.slug}`}
                      className="mt-6 pt-4 border-t border-rule flex items-center justify-between font-display text-xs font-bold uppercase tracking-[0.14em] text-emerald group-hover:text-saffron transition-colors"
                    >
                      <span>Read Full Dispatch</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </SharpFrame>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INSTITUTIONAL CHARTER & METRICS — CRISP WHITE & CANVAS */}
      <section className="py-16 sm:py-24 bg-canvas">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <SectionTag index="CHARTER" label="INSTITUTIONAL CHARTER" />
              <ClipReveal>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[-0.025em] text-ink">
                  Bridging Policy, Practice & People at the Grassroots
                </h2>
              </ClipReveal>
              <ArchitecturalRule />
              <div className="space-y-4 text-ink-muted leading-[1.75] text-base sm:text-[17px]">
                {HOME_INTRO.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/who-we-are"
                  className="group inline-flex items-center gap-2 border border-ocean bg-ocean px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-emerald hover:border-emerald transition-colors"
                >
                  <span>Read Vision, Mission & Trustees</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  to="/who-we-are#team"
                  className="inline-flex items-center gap-2 border border-rule bg-surface px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:border-ocean transition-colors"
                >
                  <span>Meet Leadership Team</span>
                </Link>
              </div>
            </div>

            {/* Right Triad-Colored Stat Matrix with Motion Lift */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                <SharpFrame className="h-full p-6 border-t-4 border-t-emerald">
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted font-medium">
                      FOUNDATION MANDATE
                    </div>
                    <WovenMotifStamp motif="star" className="h-4 w-4 text-emerald" />
                  </div>
                  <div className="mt-3 font-condensed text-5xl sm:text-6xl font-bold text-emerald">
                    <AnimatedCounter target={7} pad={2} />
                  </div>
                  <div className="mt-2 font-display text-sm font-bold text-ink">
                    Core Trust Objectives
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-ink-muted leading-snug">
                    From livelihood security to climate & disaster resilience
                  </p>
                </SharpFrame>
              </motion.div>

              <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                <SharpFrame className="h-full p-6 border-t-4 border-t-ocean">
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted font-medium">
                      THEMATIC ARCHITECTURE
                    </div>
                    <WovenMotifStamp motif="rosette" className="h-4 w-4 text-ocean" />
                  </div>
                  <div className="mt-3 font-condensed text-5xl sm:text-6xl font-bold text-ocean">
                    <AnimatedCounter target={7} pad={2} />
                  </div>
                  <div className="mt-2 font-display text-sm font-bold text-ink">
                    Integrated Programmes
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-ink-muted leading-snug">
                    J-LEDI, J-CRI, J-FNHI, J-WEI, J-RIGI, J-EDRI & J-RKPEI
                  </p>
                </SharpFrame>
              </motion.div>

              <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                <SharpFrame className="h-full p-6 border-t-4 border-t-saffron">
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted font-medium">
                      ACTION PORTFOLIO
                    </div>
                    <WovenMotifStamp motif="fish" className="h-4 w-4 text-saffron" />
                  </div>
                  <div className="mt-3 font-condensed text-5xl sm:text-6xl font-bold text-saffron">
                    <AnimatedCounter target={totalComponents} suffix="+" />
                  </div>
                  <div className="mt-2 font-display text-sm font-bold text-ink">
                    Grassroots Components
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-ink-muted leading-snug">
                    Covering FPOs, SHGs, GIS mapping, FRA, WASH & research
                  </p>
                </SharpFrame>
              </motion.div>

              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <SharpFrame dark className="h-full border-ocean bg-ocean p-6 text-white flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-saffron font-semibold">
                      FLAGSHIP TARGET
                    </div>
                    <WovenMotifStamp motif="spire" className="h-4 w-4 text-saffron" />
                  </div>
                  <div className="mt-3 font-condensed text-5xl sm:text-6xl font-bold text-white">
                    <AnimatedCounter target={100} />
                  </div>
                  <div className="mt-2 font-display text-sm font-bold text-white">
                    J-100 Learning Villages
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-white/90 leading-snug">
                    Community-led Climate-Resilient Rural Villages model
                  </p>
                </SharpFrame>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <HorizontalWovenBorder variant="diamond" />

      {/* 4. SEVEN CORE OBJECTIVES — CRISP READABLE INDEX */}
      <section className="py-16 sm:py-24 bg-surface">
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
                            <span className="font-condensed text-2xl font-bold text-ink/20">
                              0{idx + 1} / 07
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
                              className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-ocean hover:text-saffron transition-colors"
                            >
                              <span>See Translating Programmes</span>
                              <ArrowRight className="h-4 w-4" />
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
                      <motion.span
                        layoutId="objective-active-pill"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-saffron"
                      />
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
                    <span className="font-condensed text-4xl font-bold text-ink/20">
                      0{activeObj + 1} / 07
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
                  className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-ocean hover:text-saffron transition-colors"
                >
                  <span>See Translating Programmes</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HorizontalWovenBorder variant="kumbha" />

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
                <span>All 07 Programmes</span>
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

          {/* Part A: Seven Integrated Programmes */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-emerald font-semibold">
                PART A // SEVEN THEMATIC PROGRAMMES (J-LEDI TO J-RKPEI)
              </div>
              <Link
                to="/programmes"
                className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ocean hover:text-saffron font-semibold"
              >
                Full Programme Directory <ArrowUpRight className="h-3.5 w-3.5" />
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
                    <SharpFrame className={`h-full ${style.topBar}`}>
                      <Link
                        to={`/programmes/${prog.slug}`}
                        className="group block h-full"
                      >
                        <div
                          className={`grid ${
                            index === 6 ? 'lg:grid-cols-12' : 'grid-cols-1'
                          } h-full`}
                        >
                          <TiltPicture
                            className={`relative overflow-hidden border-b ${
                              index === 6
                                ? 'lg:col-span-4 lg:border-b-0 lg:border-r h-56 lg:h-full'
                                : 'h-48'
                            } border-rule`}
                          >
                            <img
                              src={prog.image}
                              alt={prog.fullTitle}
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div className="absolute top-3 left-3 flex items-center gap-2">
                              <span
                                className={`px-2.5 py-1 font-mono text-[11px] font-semibold ${style.badge}`}
                              >
                                {prog.code}
                              </span>
                              <span className="bg-surface/95 border border-rule px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink font-medium">
                                {prog.components.length} Components
                              </span>
                            </div>
                          </TiltPicture>

                          <div
                            className={`p-6 flex flex-col justify-between ${
                              index === 6 ? 'lg:col-span-8' : ''
                            }`}
                          >
                            <div>
                              <div
                                className={`font-mono text-[11px] uppercase tracking-[0.16em] font-semibold ${style.goalText}`}
                              >
                                GOAL // {prog.goalAcronym}
                              </div>
                              <h3 className="mt-2 font-display text-xl font-bold text-ink group-hover:text-ocean transition-colors">
                                {prog.shortTitle}
                              </h3>
                              <p className="mt-2.5 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                {prog.summary}
                              </p>
                            </div>

                            <div className="mt-6 pt-4 border-t border-rule flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-ink font-semibold group-hover:text-saffron transition-colors">
                              <span>Inspect {prog.code} Framework</span>
                              <ArrowUpRight className="h-4 w-4 text-saffron transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </div>
                          </div>
                        </div>
                      </Link>
                    </SharpFrame>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Part B: Work With Us — Co-Equal Collaboration Pillars */}
          <div className="pt-8 border-t border-rule space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-saffron font-semibold">
                  PART B // WORK WITH US (CO-EQUAL COLLABORATION TRACKS)
                </div>
                <p className="mt-1.5 text-base text-ink-muted max-w-3xl">
                  Partner with JAGATI Foundation across CSR projects, government convergence, grassroots volunteering, and academic fieldwork.
                </p>
              </div>
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 bg-emerald px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-saffron transition-colors self-start sm:self-auto shrink-0"
              >
                <span>Support via 80G Donation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {WORK_WITH_US.tracks.map((track, idx) => {
                const barColor =
                  idx === 0
                    ? 'border-t-4 border-t-ocean'
                    : idx === 1
                    ? 'border-t-4 border-t-emerald'
                    : 'border-t-4 border-t-saffron';
                return (
                  <motion.div
                    key={track.id}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <SharpFrame
                      className={`h-full p-6 sm:p-7 flex flex-col justify-between ${barColor}`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-rule pb-3">
                          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-saffron">
                            {track.code}
                          </span>
                          <Handshake className="h-4 w-4 text-ocean" />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-bold text-ink">
                            {track.title}
                          </h3>
                          <p className="mt-1 font-mono text-[11px] text-ocean font-medium">
                            {track.subtitle}
                          </p>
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
                        className="mt-6 pt-4 border-t border-rule flex items-center justify-between font-display text-xs font-bold uppercase tracking-[0.14em] text-ocean hover:text-saffron transition-colors"
                      >
                        <span>Apply / Collaborate</span>
                        <ArrowUpRight className="h-4 w-4 text-saffron" />
                      </Link>
                    </SharpFrame>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <HorizontalWovenBorder variant="diamond" />

      {cmsGallery.length > 0 && (
        <section className="py-14 sm:py-20 bg-canvas border-t border-rule">
          <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-8">
            <div className="space-y-3">
              <SectionTag index="GALLERY" label="RECENT FIELD ARCHIVE" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-ink">
                Latest Field Highlights
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cmsGallery.slice(0, 6).map((photo) => (
                <SharpFrame key={photo.id} className="overflow-hidden">
                  <TiltPicture className="h-56 overflow-hidden border-b border-rule">
                    <img
                      src={photo.image_url}
                      alt={photo.caption}
                      className="h-full w-full object-cover"
                    />
                  </TiltPicture>
                  <div className="p-4 space-y-1">
                    {photo.location && (
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-saffron font-semibold">
                        {photo.location}
                      </div>
                    )}
                    <div className="text-sm font-medium text-ink">
                      {photo.caption}
                    </div>
                  </div>
                </SharpFrame>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
