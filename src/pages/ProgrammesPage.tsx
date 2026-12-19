import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { PROGRAMMES, type ProgrammeItem } from '../data/siteData';
import { fetchPublishedCustomProgrammes } from '../lib/cms';
import {
  ClipReveal,
  InteractiveCursorCanvas,
  SectionTag,
  SharpFrame,
  TiltPicture,
} from '../components/MotionPrimitives';
import { PhotoLightboxModal, type LightboxPhoto } from '../components/MediaModals';
import { TribalDivider } from '../components/HeritageBorders';
import { EXPO_OUT } from '../components/motionConfig';

export const ProgrammesPage: React.FC = () => {
  const [selectedCode, setSelectedCode] = useState<string>('ALL');
  const [customProgs, setCustomProgs] = useState<ProgrammeItem[]>([]);
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);

  useEffect(() => {
    let active = true;
    void fetchPublishedCustomProgrammes().then((items) => {
      if (active) setCustomProgs(items);
    });
    return () => {
      active = false;
    };
  }, []);

  const allProgrammes = [...PROGRAMMES, ...customProgs];

  const filtered =
    selectedCode === 'ALL'
      ? allProgrammes
      : allProgrammes.filter((p) => p.code === selectedCode);

  return (
    <div className="bg-canvas">
      {/* Header */}
      <section className="relative overflow-hidden bg-header-luminous text-ink py-14 sm:py-20">
        <InteractiveCursorCanvas />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-6">
          <SectionTag index="PROGRAMMES" label="SEVEN INITIATIVES" />
          <ClipReveal>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-ink max-w-4xl">
              Seven Integrated <span className="text-ocean">Thematic</span> <span className="text-saffron">Initiatives</span>
            </h1>
          </ClipReveal>
          <p className="max-w-3xl text-base sm:text-lg text-ink-muted leading-relaxed">
            Every JAGATI programme combines community leadership, traditional ecological wisdom, scientific rigor, and multi-stakeholder convergence to build resilient rural and tribal ecosystems.
          </p>

          {/* Interactive Code Filter */}
          <div className="pt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCode('ALL')}
              className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                selectedCode === 'ALL'
                  ? 'bg-saffron border-saffron text-white'
                  : 'border-rule bg-surface text-ink hover:border-ocean'
              }`}
            >
              ALL ({String(allProgrammes.length).padStart(2, '0')})
            </button>
            {allProgrammes.map((p) => (
              <button
                key={p.code}
                type="button"
                onClick={() => setSelectedCode(p.code)}
                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  selectedCode === p.code
                    ? 'bg-ocean border-ocean text-white'
                    : 'border-rule bg-surface text-ink hover:border-ocean'
                }`}
              >
                {p.code}
              </button>
            ))}
          </div>
        </div>
      </section>

      <TribalDivider variant="checks" />

      {/* Programme Detailed Cards */}
      <section className="py-16 sm:py-20 bg-canvas">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-8">
          {filtered.map((prog, idx) => (
            <motion.div
              key={prog.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: EXPO_OUT }}
            >
              <SharpFrame className="overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Image Pane with Picture-Only 3D Cursor Tilt */}
                  <TiltPicture className="lg:col-span-4 relative min-h-[250px] border-b lg:border-b-0 lg:border-r border-rule overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxPhoto({
                          imageUrl: prog.image,
                          caption: `${prog.fullTitle} (${prog.code})`,
                          location: `${prog.goalLabel} (${prog.goalAcronym})`,
                          tag: 'THEMATIC PROGRAMME',
                        })
                      }
                      aria-label={`View photo for ${prog.fullTitle}`}
                      className="block h-full w-full cursor-zoom-in text-left"
                    >
                      <img
                        src={prog.image}
                        alt={prog.fullTitle}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </button>
                    <div className="pointer-events-none absolute top-4 left-4 bg-white/95 border border-rule px-3 py-1 font-mono text-xs font-semibold text-[#0f1714]">
                      {prog.code}
                    </div>
                  </TiltPicture>

                  {/* Narrative & Components Preview */}
                  <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald font-medium">
                          GOAL // {prog.goalLabel} ({prog.goalAcronym})
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                          <Layers className="h-3.5 w-3.5 text-saffron" />
                          {prog.components.length} Key Components
                        </span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                        {prog.fullTitle} ({prog.code})
                      </h2>
                      <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                        {prog.overview}
                      </p>
                    </div>

                    {/* Component chips */}
                    <div className="space-y-3">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                        INCLUDED KEY COMPONENTS:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {prog.components.map((c) => (
                          <span
                            key={c.title}
                            className="border border-rule bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink"
                          >
                            {c.title}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-rule flex items-center justify-between">
                      {prog.slug.startsWith('custom-') ? (
                        <Link
                          to="/contact"
                          className="inline-flex items-center justify-center bg-obsidian px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-saffron transition-colors"
                        >
                          Inquire About This Initiative
                        </Link>
                      ) : (
                        <Link
                          to={`/programmes/${prog.slug}`}
                          className="inline-flex items-center justify-center bg-obsidian px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-saffron transition-colors"
                        >
                          Explore All {prog.components.length} Components
                        </Link>
                      )}
                      <Link
                        to="/work-with-us"
                        className="font-mono text-xs uppercase tracking-[0.12em] text-emerald hover:text-saffron"
                      >
                        Partner on {prog.code}
                      </Link>
                    </div>
                  </div>
                </div>
              </SharpFrame>
            </motion.div>
          ))}
        </div>
      </section>

      <PhotoLightboxModal
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />
    </div>
  );
};
