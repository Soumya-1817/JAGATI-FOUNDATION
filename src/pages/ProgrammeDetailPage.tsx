import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Target } from 'lucide-react';
import { PROGRAMMES } from '../data/siteData';
import {
  ClipReveal,
  InteractiveCursorCanvas,
  SectionTag,
  SharpFrame,
  TiltPicture,
} from '../components/MotionPrimitives';
import { PhotoLightboxModal, type LightboxPhoto } from '../components/MediaModals';
import { EXPO_OUT } from '../components/motionConfig';

export const ProgrammeDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);
  const index = PROGRAMMES.findIndex((p) => p.slug === slug);
  const programme = index >= 0 ? PROGRAMMES[index] : PROGRAMMES[0];
  const prevProg = PROGRAMMES[(index - 1 + PROGRAMMES.length) % PROGRAMMES.length];
  const nextProg = PROGRAMMES[(index + 1) % PROGRAMMES.length];

  return (
    <div className="bg-canvas">
      {/* Luminous White Banner */}
      <section className="relative overflow-hidden bg-header-luminous text-ink border-b border-rule py-12 sm:py-16">
        <InteractiveCursorCanvas />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/programmes"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ocean hover:text-saffron transition-colors font-semibold"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All 07 Programmes</span>
            </Link>
            <span className="bg-saffron px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.16em] text-white">
              {programme.code} // {programme.components.length} KEY COMPONENTS
            </span>
          </div>

          <ClipReveal>
            <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-ink max-w-5xl leading-[1.06]">
              {programme.fullTitle} ({programme.code})
            </h1>
          </ClipReveal>

          <div className="inline-flex items-center gap-2.5 border border-ocean/25 bg-surface px-4 py-2 font-mono text-xs text-ink">
            <Target className="h-4 w-4 text-saffron" />
            <span>
              STRATEGIC GOAL:{' '}
              <strong className="text-ocean">
                {programme.goalLabel} ({programme.goalAcronym})
              </strong>
            </span>
          </div>
        </div>
      </section>

      {/* Overview & Photo Split */}
      <section className="py-14 sm:py-16 border-b border-rule bg-surface">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <SectionTag index={programme.code} label="INITIATIVE MANDATE" />
            <p className="text-base sm:text-[17px] text-ink leading-[1.75]">
              {programme.overview}
            </p>
            <p className="pt-2 text-base text-ink-muted leading-relaxed">
              {programme.closingNote}
            </p>
          </div>
          <div className="lg:col-span-5">
            <TiltPicture className="border border-rule bg-surface overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setLightboxPhoto({
                    imageUrl: programme.image,
                    caption: `${programme.fullTitle} (${programme.code})`,
                    location: `${programme.goalLabel} (${programme.goalAcronym})`,
                    tag: `${programme.code} FIELD CONTEXT`,
                  })
                }
                aria-label={`View photo for ${programme.fullTitle}`}
                className="block h-72 sm:h-80 w-full cursor-zoom-in text-left"
              >
                <img
                  src={programme.image}
                  alt={programme.fullTitle}
                  className="h-full w-full object-cover"
                />
              </button>
              <div className="p-4 border-t border-rule bg-canvas flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-ink font-medium">
                <span>{programme.code} FIELD CONTEXT</span>
                <span className="text-teal font-semibold">{programme.goalAcronym}</span>
              </div>
            </TiltPicture>
          </div>
        </div>
      </section>

      {/* All Key Components Grid */}
      <section className="py-16 sm:py-20 bg-canvas border-b border-rule">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-10">
          <div className="space-y-3">
            <SectionTag index="COMPONENTS" label={`${programme.components.length} CORE INTERVENTIONS`} />
            <h2 className="font-display text-3xl font-bold uppercase text-ink">
              Key Components of {programme.code}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {programme.components.map((comp, idx) => (
              <motion.div
                key={comp.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: EXPO_OUT }}
              >
                <SharpFrame className="h-full p-6 sm:p-7 space-y-3">
                  <div className="flex items-center justify-between border-b border-rule pb-3">
                    <span className="font-condensed text-2xl font-bold text-saffron">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      {programme.code} // COMPONENT
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {comp.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {comp.description}
                  </p>
                </SharpFrame>
              </motion.div>
            ))}
          </div>

          {/* Partner CTA */}
          <SharpFrame dark className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-saffron">
                COLLABORATE ON {programme.code}
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                Support or Co-Implement {programme.shortTitle}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/work-with-us?track=partnership"
                className="inline-flex items-center gap-2 bg-saffron px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-obsidian transition-colors"
              >
                CSR / Institutional Inquiry
              </Link>
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-canvas hover:border-saffron hover:text-saffron transition-colors"
              >
                <span>Donate (80G)</span>
              </Link>
            </div>
          </SharpFrame>
        </div>
      </section>

      {/* Next / Previous Navigation */}
      <section className="bg-surface">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-rule">
          <Link
            to={`/programmes/${prevProg.slug}`}
            className="group p-6 sm:p-8 flex items-center justify-between hover:bg-canvas transition-colors"
          >
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                PREVIOUS INITIATIVE
              </div>
              <div className="mt-1 font-display text-lg font-bold text-ink group-hover:text-emerald">
                {prevProg.code}: {prevProg.shortTitle}
              </div>
            </div>
            <ArrowLeft className="h-5 w-5 text-ink-muted group-hover:text-saffron" />
          </Link>
          <Link
            to={`/programmes/${nextProg.slug}`}
            className="group p-6 sm:p-8 flex items-center justify-between hover:bg-canvas transition-colors text-right"
          >
            <ArrowRight className="h-5 w-5 text-ink-muted group-hover:text-saffron" />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                NEXT INITIATIVE
              </div>
              <div className="mt-1 font-display text-lg font-bold text-ink group-hover:text-emerald">
                {nextProg.code}: {nextProg.shortTitle}
              </div>
            </div>
          </Link>
        </div>
      </section>

      <PhotoLightboxModal
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />
    </div>
  );
};
