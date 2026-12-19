import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { NEWS_ARTICLES, type NewsArticle } from '../data/siteData';
import { fetchPublishedNewsArticles } from '../lib/cms';
import {
  ClipReveal,
  InteractiveCursorCanvas,
  SectionTag,
  SharpFrame,
  TiltPicture,
} from '../components/MotionPrimitives';
import {
  NewsArticleModal,
  PhotoLightboxModal,
  type LightboxPhoto,
} from '../components/MediaModals';
import { EXPO_OUT } from '../components/motionConfig';
import { TribalDivider } from '../components/HeritageBorders';

export const NewsRoomPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cmsArticles, setCmsArticles] = useState<NewsArticle[]>([]);
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);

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
      <section className="relative overflow-hidden bg-header-luminous text-ink py-14 sm:py-20">
        <InteractiveCursorCanvas />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-6">
          <SectionTag index="UPDATES" label="NEWS & UPDATES" />
          <ClipReveal>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-ink max-w-4xl">
              Latest <span className="text-emerald">News</span> & <span className="text-saffron">Updates</span>
            </h1>
          </ClipReveal>
          <p className="max-w-3xl text-base sm:text-lg text-ink-muted leading-relaxed">
            Stories from JAGATI Foundation’s grassroots programmes across Odisha State and India alongside institutional updates driving inclusive development.
          </p>
        </div>
      </section>

      <TribalDivider variant="diamonds" />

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
                        className="block h-full w-full min-h-[260px] cursor-zoom-in text-left"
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
                      <div className="h-full min-h-[260px] w-full flex items-center justify-center bg-canvas font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                        JAGATI Field Update
                      </div>
                    )}
                    <span className="pointer-events-none absolute top-4 left-4 bg-white/95 border border-rule px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0f1714]">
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
                        className="inline-flex items-center justify-center bg-obsidian px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-saffron transition-colors cursor-pointer"
                      >
                        Read Full Story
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

      <NewsArticleModal article={activeArticle} onClose={closeArticle} />
      <PhotoLightboxModal
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />
    </div>
  );
};
