import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, MapPin, X } from 'lucide-react';
import { NEWS_ARTICLES, type NewsArticle } from '../data/siteData';
import { fetchPublishedNewsArticles } from '../lib/cms';
import {
  ClipReveal,
  InteractiveCursorCanvas,
  SectionTag,
  SharpFrame,
  TiltPicture,
} from '../components/MotionPrimitives';
import { EXPO_OUT } from '../components/motionConfig';

export const NewsRoomPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cmsArticles, setCmsArticles] = useState<NewsArticle[]>([]);

  useEffect(() => {
    let active = true;
    void fetchPublishedNewsArticles().then((items) => {
      if (active) setCmsArticles(items);
    });
    return () => {
      active = false;
    };
  }, []);

  const allArticles = [...cmsArticles, ...NEWS_ARTICLES];
  const slug = searchParams.get('article');
  const activeArticle = slug
    ? allArticles.find((a) => a.slug === slug) ?? null
    : null;

  const openArticle = (article: NewsArticle) => {
    setSearchParams({ article: article.slug });
  };

  const closeArticle = () => {
    setSearchParams({});
  };

  return (
    <div className="bg-canvas">
      {/* Header */}
      <section className="relative overflow-hidden bg-header-luminous text-ink border-b border-rule py-14 sm:py-20">
        <InteractiveCursorCanvas />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-6">
          <SectionTag index="NEWS ROOM" label="FIELD DISPATCHES" />
          <ClipReveal>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-ink max-w-4xl">
              Field Dispatches & <span className="text-emerald">Statutory</span> <span className="text-saffron">Milestones</span>
            </h1>
          </ClipReveal>
          <p className="max-w-3xl text-base sm:text-lg text-ink-muted leading-relaxed">
            Stories from JAGATI Foundation’s grassroots programmes in Koraput and Gajapati alongside institutional announcements driving inclusive development across India.
          </p>
        </div>
      </section>

      {/* Articles Feed */}
      <section className="py-16 sm:py-20 bg-canvas">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-8">
          {allArticles.map((article, idx) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EXPO_OUT }}
            >
              <SharpFrame className="overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <TiltPicture className="lg:col-span-5 relative min-h-[260px] border-b lg:border-b-0 lg:border-r border-rule overflow-hidden bg-surface">
                    {article.images[0] ? (
                      <img
                        src={article.images[0]}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full min-h-[260px] w-full flex items-center justify-center bg-canvas font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                        JAGATI Field Update
                      </div>
                    )}
                    <span className="absolute top-4 left-4 bg-obsidian px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-saffron">
                      {article.category}
                    </span>
                  </TiltPicture>

                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-saffron" />
                          {article.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-emerald" />
                          {article.location}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight">
                        {article.title}
                      </h2>
                      <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                        {article.excerpt}
                      </p>
                      {article.highlights && (
                        <ul className="pt-2 space-y-1.5">
                          {article.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2 text-xs text-ink font-medium"
                            >
                              <span className="h-1.5 w-1.5 bg-saffron mt-1.5 shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => openArticle(article)}
                        className="inline-flex items-center gap-2 bg-obsidian px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-saffron transition-colors cursor-pointer"
                      >
                        <span>Read Full Story</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {article.images.length} Field Photo{article.images.length === 1 ? '' : 's'}
                      </span>
                    </div>
                  </div>
                </div>
              </SharpFrame>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeArticle}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.3, ease: EXPO_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[88vh] overflow-y-auto border border-obsidian bg-surface shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-rule bg-obsidian text-white px-6 py-4">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-saffron">
                  {activeArticle.category} // {activeArticle.date}
                </span>
                <button
                  type="button"
                  onClick={closeArticle}
                  aria-label="Close dispatch"
                  className="flex h-8 w-8 items-center justify-center border border-white/25 hover:bg-saffron hover:border-saffron transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="font-mono text-xs text-emerald uppercase tracking-[0.12em]">
                    {activeArticle.location}
                  </div>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink leading-tight">
                    {activeArticle.title}
                  </h2>
                </div>

                {/* Photo Gallery */}
                <div
                  className={`grid gap-4 ${
                    activeArticle.images.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {activeArticle.images.map((img, i) => (
                    <div key={i} className="border border-rule overflow-hidden">
                      <img
                        src={img}
                        alt={`${activeArticle.title} photo ${i + 1}`}
                        className="w-full h-56 object-cover"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-4 text-base text-ink-muted leading-relaxed">
                  {activeArticle.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {activeArticle.quote && (
                  <blockquote className="border-l-4 border-saffron bg-canvas p-4 font-display text-lg font-bold text-ink">
                    “{activeArticle.quote}”
                  </blockquote>
                )}

                <div className="pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/work-with-us"
                    className="inline-flex items-center gap-2 bg-obsidian px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-canvas hover:bg-saffron transition-colors"
                  >
                    <span>Support Similar Field Initiatives</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={closeArticle}
                    className="border border-rule px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-ink hover:border-obsidian cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
