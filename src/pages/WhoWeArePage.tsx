import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, Users, X } from 'lucide-react';
import { TEAM, TRUSTEES, WHO_WE_ARE } from '../data/siteData';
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

interface SelectedPerson {
  name: string;
  credentials: string;
  role: string;
  photo?: string;
  highlights: string[];
  bio: string[];
}

export const WhoWeArePage: React.FC = () => {
  const { hash } = useLocation();
  const [selectedPerson, setSelectedPerson] = useState<SelectedPerson | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [hash]);

  return (
    <div className="bg-canvas">
      {/* Page Header with Cursor-Interactive Motion */}
      <section className="relative overflow-hidden bg-header-luminous text-ink py-14 sm:py-20">
        <InteractiveCursorCanvas />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-6">
          <SectionTag index="ABOUT" label="WHO WE ARE" />
          <ClipReveal>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-ink max-w-4xl">
              Built on Community Ownership, <span className="text-saffron">Science</span> & <span className="text-emerald">Ethical Governance</span>
            </h1>
          </ClipReveal>
          <p className="max-w-3xl text-base sm:text-lg text-ink-muted leading-relaxed">
            JAGATI Foundation is a non-profit public charitable trust dedicated to advancing inclusive and sustainable development among rural, tribal, and marginalized communities across India.
          </p>

          {/* Sub-navigation jump bar */}
          <div className="pt-4 flex flex-wrap gap-2">
            {[
              { label: 'Overview', href: '#overview' },
              { label: 'Vision & Mission', href: '#vision-mission' },
              { label: 'Core Values & Approach', href: '#values-approach' },
              { label: 'Board of Trustees', href: '#trustees' },
              { label: 'Our Team', href: '#team' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border border-rule bg-surface px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink font-medium hover:border-ocean hover:bg-ocean hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <TribalDivider variant="checks" />

      {/* Overview */}
      <section id="overview" className="py-16 sm:py-20 bg-surface">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
            <SectionTag index="CHARTER" label="INSTITUTIONAL PROFILE" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink uppercase">
              ESG-Aligned Grassroots Transformation
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Integrating climate-resilient agriculture, NRM, women-led collectives, nutrition, and policy advocacy.
            </p>
          </div>
          <div className="lg:col-span-8 space-y-5 text-base sm:text-[17px] text-ink-muted leading-[1.75]">
            {WHO_WE_ARE.overview.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      <TribalDivider variant="leaves" />

      {/* Vision & Mission */}
      <section id="vision-mission" className="py-16 sm:py-20 bg-canvas">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-12">
          <div className="space-y-3">
            <SectionTag index="DIRECTION" label="VISION & MISSION" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-ink">
              Direction & Mandate
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SharpFrame className="bg-ocean border-ocean text-white flex flex-col justify-between overflow-hidden" dark>
              <TiltPicture tribalCorners className="aspect-[16/10] w-full overflow-hidden border-b border-white/15">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxPhoto({
                      imageUrl: WHO_WE_ARE.vision.image,
                      caption: 'JAGATI Foundation Vision',
                      location: 'Odisha State & Across India',
                      tag: 'OUR VISION',
                    })
                  }
                  aria-label="View Vision image"
                  className="block h-full w-full cursor-zoom-in text-left"
                >
                  <img
                    src={WHO_WE_ARE.vision.image}
                    alt="JAGATI Foundation Vision"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              </TiltPicture>
              <div className="p-8 space-y-4 bg-ocean">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-saffron font-semibold">
                  OUR VISION
                </div>
                <blockquote className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                  “{WHO_WE_ARE.vision.statement}”
                </blockquote>
              </div>
            </SharpFrame>

            <SharpFrame className="flex flex-col justify-between overflow-hidden border-t-4 border-t-saffron">
              <TiltPicture tribalCorners className="aspect-[16/10] w-full overflow-hidden border-b border-rule/80">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxPhoto({
                      imageUrl: WHO_WE_ARE.mission.image,
                      caption: 'JAGATI Foundation Mission',
                      location: 'Odisha State & Across India',
                      tag: 'OUR MISSION',
                    })
                  }
                  aria-label="View Mission image"
                  className="block h-full w-full cursor-zoom-in text-left"
                >
                  <img
                    src={WHO_WE_ARE.mission.image}
                    alt="JAGATI Foundation Mission"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              </TiltPicture>
              <div className="p-8 space-y-4">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-emerald font-semibold">
                  OUR MISSION
                </div>
                <ul className="space-y-3">
                  {WHO_WE_ARE.mission.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-base text-ink leading-relaxed">
                      <span className="h-2 w-2 bg-saffron mt-2 shrink-0" />
                      <span className="font-medium">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SharpFrame>
          </div>
        </div>
      </section>

      {/* Core Values & Approach */}
      <section id="values-approach" className="py-16 sm:py-20 bg-surface">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-14">
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="space-y-3">
                <SectionTag index="PRINCIPLES" label="ETHOS" />
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-ink">
                  Our Core Values
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {WHO_WE_ARE.coreValues.map((val, idx) => (
                <SharpFrame
                  key={val.index}
                  className={`p-6 space-y-3 ${
                    idx % 3 === 0
                      ? 'border-t-4 border-t-emerald'
                      : idx % 3 === 1
                      ? 'border-t-4 border-t-ocean'
                      : 'border-t-4 border-t-saffron'
                  }`}
                >
                  <h3 className="font-display text-lg font-bold text-ink uppercase">
                    {val.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                    {val.description}
                  </p>
                </SharpFrame>
              ))}
            </div>
          </div>

          {/* Approach Split with TiltPicture */}
          <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <TiltPicture className="border border-rule bg-surface overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxPhoto({
                      imageUrl: WHO_WE_ARE.approach.image,
                      caption: 'Community-led participatory approach',
                      location: 'SHGs, Producer Collectives & Geosciences',
                      tag: 'OUR APPROACH',
                    })
                  }
                  aria-label="View Our Approach image"
                  className="block h-72 sm:h-96 w-full cursor-zoom-in text-left"
                >
                  <img
                    src={WHO_WE_ARE.approach.image}
                    alt="Community-led participatory approach"
                    className="h-full w-full object-cover"
                  />
                </button>
                <div className="p-4 border-t border-rule bg-canvas font-mono text-[11px] uppercase tracking-[0.14em] text-ink font-medium">
                  PARTICIPATORY PLANNING // SHGs, PRODUCER COLLECTIVES & GEOSCIENCES
                </div>
              </TiltPicture>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <SectionTag index="METHODOLOGY" label="APPROACH" />
              <h2 className="font-display text-3xl font-bold uppercase text-ink">
                Our Approach
              </h2>
              <div className="space-y-4 text-base sm:text-[17px] text-ink-muted leading-[1.75]">
                {WHO_WE_ARE.approach.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <TribalDivider variant="diamonds" />

      {/* Board of Trustees — 2-COLUMN, MULTI-ROW TABLE-LIKE GRID WITH KEY ACHIEVEMENTS & BIO MODAL */}
      <section id="trustees" className="py-16 sm:py-20 border-b border-rule bg-canvas">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <SectionTag index="GOVERNANCE" label="BOARD OF TRUSTEES" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-ink">
                Our Board of Trustees
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-md">
              Key achievements highlighted below. Select any trustee to read their complete biography.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {TRUSTEES.map((trustee, idx) => (
              <motion.div
                key={trustee.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: EXPO_OUT }}
              >
                <SharpFrame
                  className={`h-full p-6 sm:p-7 flex flex-col justify-between ${
                    idx % 3 === 0
                      ? 'border-t-4 border-t-saffron'
                      : idx % 3 === 1
                      ? 'border-t-4 border-t-emerald'
                      : 'border-t-4 border-t-ocean'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxPhoto({
                          imageUrl: trustee.photo,
                          caption: trustee.name,
                          location: trustee.role,
                          tag: 'BOARD OF TRUSTEES',
                        })
                      }
                      aria-label={`View portrait of ${trustee.name}`}
                      className="w-32 sm:w-36 shrink-0 rounded-xl border border-rule/80 bg-canvas overflow-hidden cursor-zoom-in block"
                    >
                      <img
                        src={trustee.photo}
                        alt={trustee.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-44 object-cover object-top"
                      />
                    </button>
                    <div className="space-y-2 flex-1">
                      <div className="inline-flex items-center gap-2 bg-ocean text-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em]">
                        <ShieldCheck className="h-3 w-3 text-saffron" />
                        <span>{trustee.role}</span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                        {trustee.name}
                      </h3>
                      <div className="font-mono text-xs text-emerald font-semibold">
                        {trustee.credentials}
                      </div>
                      <ul className="pt-2 space-y-1.5 text-xs sm:text-sm text-ink-muted">
                        {trustee.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span className="h-1.5 w-1.5 bg-saffron mt-1.5 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-rule flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      TRUSTEE PROFILE
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPerson(trustee)}
                      className="inline-flex items-center font-display text-xs font-bold uppercase tracking-[0.12em] text-ocean hover:text-saffron transition-colors cursor-pointer"
                    >
                      Read Full Biography
                    </button>
                  </div>
                </SharpFrame>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Founder, Leadership & Core Team — 2-COLUMN GRID WITH ACHIEVEMENTS & PROFILE MODAL */}
      <section id="team" className="py-16 sm:py-20 bg-surface">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <SectionTag index="TEAM" label="LEADERSHIP & FIELD TEAM" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-ink">
                Our Founder, Leadership & Core Team
              </h2>
            </div>
            <Link
              to="/work-with-us"
              className="inline-flex items-center gap-2 border border-ocean bg-ocean px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-white hover:bg-saffron hover:border-saffron transition-colors self-start md:self-auto"
            >
              <Users className="h-4 w-4" />
              <span>Join as Volunteer or Intern</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {TEAM.map((member, idx) => {
              const accentClass =
                idx % 3 === 0
                  ? 'border-t-4 border-t-saffron'
                  : idx % 3 === 1
                  ? 'border-t-4 border-t-ocean'
                  : 'border-t-4 border-t-emerald';

              return (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: EXPO_OUT }}
                >
                  <SharpFrame
                    className={`h-full p-6 sm:p-7 flex flex-col justify-between ${accentClass}`}
                  >
                    <div className="flex flex-col sm:flex-row gap-5 items-start">
                      {member.photo && (
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxPhoto({
                              imageUrl: member.photo!,
                              caption: member.name,
                              location: member.role,
                              tag: 'LEADERSHIP & TEAM',
                            })
                          }
                          aria-label={`View portrait of ${member.name}`}
                          className="w-32 sm:w-36 shrink-0 rounded-xl border border-rule/80 bg-canvas overflow-hidden cursor-zoom-in block"
                        >
                          <img
                            src={member.photo}
                            alt={member.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-44 object-cover object-top"
                          />
                        </button>
                      )}

                      <div className="space-y-2 flex-1">
                        <div className="inline-flex items-center gap-2 bg-canvas border border-rule px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ocean">
                          <span>{member.role}</span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                          {member.name}
                        </h3>
                        <div className="font-mono text-xs text-saffron font-semibold">
                          {member.credentials}
                        </div>
                        <ul className="pt-2 space-y-1.5 text-xs sm:text-sm text-ink-muted">
                          {member.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <span className="h-1.5 w-1.5 bg-emerald mt-1.5 shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-rule flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        {member.focus}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedPerson(member)}
                        className="inline-flex items-center font-display text-xs font-bold uppercase tracking-[0.12em] text-emerald hover:text-saffron transition-colors shrink-0 ml-3 cursor-pointer"
                      >
                        Full Profile
                      </button>
                    </div>
                  </SharpFrame>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Abstracted Full Biography Modal Pop-up */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedPerson && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] bg-sky-50/75 dark:bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4"
                onClick={() => setSelectedPerson(null)}
              >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EXPO_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[88vh] overflow-y-auto rounded-2xl border border-ocean bg-surface shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/20 bg-ocean text-white px-6 py-4">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-white font-semibold">
                  {selectedPerson.role}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPerson(null)}
                  aria-label="Close biography"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 hover:bg-saffron hover:border-saffron transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  {selectedPerson.photo && (
                    <div className="w-36 shrink-0 rounded-xl border border-rule bg-canvas overflow-hidden">
                      <img
                        src={selectedPerson.photo}
                        alt={selectedPerson.name}
                        className="w-full h-48 object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                      {selectedPerson.name}
                    </h2>
                    <div className="font-mono text-xs text-emerald font-semibold">
                      {selectedPerson.credentials}
                    </div>
                    <ul className="pt-2 space-y-1.5 text-sm text-ink-muted">
                      {selectedPerson.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="h-1.5 w-1.5 bg-saffron mt-1.5 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                  <div className="pt-4 border-t border-rule space-y-4 text-base text-ink-muted leading-[1.75]">
                    {selectedPerson.bio.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      <PhotoLightboxModal
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />
    </div>
  );
};
