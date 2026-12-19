import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Handshake } from 'lucide-react';
import { WORK_WITH_US } from '../data/siteData';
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
import { InquiryForm } from '../components/InquiryForm';

export const WorkWithUsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);
  const trackParam = searchParams.get('track') || 'partnership';
  const activeTrackId = WORK_WITH_US.tracks.some((t) => t.id === trackParam)
    ? trackParam
    : 'partnership';

  const activeTrack =
    WORK_WITH_US.tracks.find((t) => t.id === activeTrackId) ||
    WORK_WITH_US.tracks[0];

  const topicMap: Record<string, string> = {
    partnership: 'CSR & Institutional Partnership',
    volunteer: 'Volunteer Application',
    internship: 'Internship Application',
  };

  return (
    <div className="bg-canvas">
      {/* Banner */}
      <section className="relative overflow-hidden bg-header-luminous text-ink py-14 sm:py-20">
        <InteractiveCursorCanvas />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionTag index="COLLABORATE" label="WORK WITH US" />
            <ClipReveal>
              <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-ink">
                Work Together for <span className="text-saffron">Lasting</span> <span className="text-ocean">Grassroots Impact</span>
              </h1>
            </ClipReveal>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              {WORK_WITH_US.intro}
            </p>
          </div>
          <div className="lg:col-span-5">
              <TiltPicture tribalCorners className="rounded-xl border border-rule/80 bg-surface overflow-hidden border-t-4 border-t-saffron">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxPhoto({
                      imageUrl: WORK_WITH_US.image,
                      caption: 'Collaborate with JAGATI Foundation',
                      location: 'ESG-Aligned Partnerships & Fieldwork',
                      tag: 'WORK WITH US',
                    })
                  }
                  aria-label="View Collaboration photo"
                  className="block h-64 sm:h-72 w-full cursor-zoom-in text-left"
                >
                  <img
                    src={WORK_WITH_US.image}
                    alt="Collaborate with JAGATI Foundation"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              <div className="p-3.5 border-t border-rule bg-surface font-mono text-[11px] uppercase tracking-[0.14em] text-ocean font-semibold">
                ESG-ALIGNED COLLABORATION // CSR • CSO • VOLUNTEERS • INTERNS
              </div>
            </TiltPicture>
          </div>
        </div>
      </section>

      <TribalDivider variant="checks" />

      {/* Interactive Collaboration Tracks */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-10">
          <div className="space-y-3">
            <SectionTag index="PARTNERSHIPS" label="ENGAGEMENT PATHWAYS" />
            <h2 className="font-display text-3xl font-bold uppercase text-ink">
              Choose Your Collaboration Track
            </h2>
          </div>

          {/* Sharp Track Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-rule bg-canvas">
            {WORK_WITH_US.tracks.map((track) => {
              const selected = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setSearchParams({ track: track.id });
                  }}
                  className={`relative p-5 text-left border-b md:border-b-0 md:border-r last:border-r-0 border-rule transition-colors cursor-pointer ${
                    selected
                      ? 'bg-obsidian text-white'
                      : 'hover:bg-surface text-ink'
                  }`}
                >
                  <div className="font-display text-lg font-bold">
                    {track.title}
                  </div>
                  <div
                    className={`mt-1 text-xs ${
                      selected ? 'text-white/80' : 'text-ink-muted'
                    }`}
                  >
                    {track.subtitle}
                  </div>
                  {selected && (
                    <motion.div
                      layoutId="work-track-bar"
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-saffron"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Track Detail + Inquiry Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrack.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: EXPO_OUT }}
                >
                  <SharpFrame className="p-6 sm:p-8 space-y-6">
                    <div className="flex items-center justify-between border-b border-rule pb-4">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-ocean font-medium">
                        {activeTrack.subtitle}
                      </span>
                      <Handshake className="h-5 w-5 text-emerald" />
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                      {activeTrack.title}
                    </h3>
                    <p className="text-base text-ink-muted leading-relaxed">
                      {activeTrack.description}
                    </p>
                    <div className="pt-4 border-t border-rule space-y-3">
                      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                        KEY ENGAGEMENT AREAS
                      </div>
                      <ul className="space-y-2.5">
                        {activeTrack.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-ink-muted"
                          >
                            <Check className="h-4 w-4 text-emerald shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SharpFrame>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-6">
              <InquiryForm
                key={activeTrack.id}
                defaultTopic={topicMap[activeTrack.id]}
                heading={`Apply / Inquire: ${activeTrack.title}`}
                subtext="Write to JAGATI Foundation to initiate partnership discussions, volunteer onboarding, or internship placement."
              />
            </div>
          </div>
        </div>
      </section>

      <PhotoLightboxModal
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />
    </div>
  );
};
