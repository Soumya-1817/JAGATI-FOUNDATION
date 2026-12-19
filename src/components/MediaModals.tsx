import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MapPin, X } from 'lucide-react';
import type { NewsArticle } from '../data/siteData';
import { EXPO_OUT } from './motionConfig';

export interface LightboxPhoto {
  imageUrl: string;
  caption: string;
  location?: string;
  tag?: string;
}

interface PhotoLightboxModalProps {
  photo: LightboxPhoto | null;
  onClose: () => void;
}

export const PhotoLightboxModal: React.FC<PhotoLightboxModalProps> = ({
  photo,
  onClose,
}) => {
  useEffect(() => {
    if (!photo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photo, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-sky-50/75 dark:bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: EXPO_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl border border-ocean bg-surface shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-white/20 bg-ocean text-white px-5 py-3.5">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-white font-semibold truncate pr-4">
                {photo.tag || 'JAGATI FIELD ARCHIVE'}
                {photo.location ? ` // ${photo.location}` : ''}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo view"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/30 text-white hover:bg-saffron hover:border-saffron transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-[#09090b] flex items-center justify-center">
              <img
                src={photo.imageUrl}
                alt={photo.caption}
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
            </div>
            <div className="p-4 sm:p-5 border-t border-rule bg-surface font-display text-base sm:text-lg font-bold text-ink">
              {photo.caption}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

interface NewsArticleModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export const NewsArticleModal: React.FC<NewsArticleModalProps> = ({
  article,
  onClose,
}) => {
  const [zoomedPhoto, setZoomedPhoto] = useState<LightboxPhoto | null>(null);

  useEffect(() => {
    if (!article || zoomedPhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [article, zoomedPhoto, onClose]);

  const handleCloseAll = () => {
    setZoomedPhoto(null);
    onClose();
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <>
      <AnimatePresence>
        {article && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-sky-50/75 dark:bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4"
            onClick={handleCloseAll}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EXPO_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[88vh] overflow-y-auto rounded-2xl border border-ocean bg-surface shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/20 bg-obsidian text-white px-6 py-4">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-white font-semibold">
                  {article.category} // {article.date}
                </span>
                <button
                  type="button"
                  onClick={handleCloseAll}
                  aria-label="Close update"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 text-white hover:bg-saffron hover:border-saffron transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-emerald uppercase tracking-[0.12em]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-saffron" />
                      {article.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-emerald" />
                      {article.location}
                    </span>
                  </div>
                  <h2 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold text-ink leading-tight">
                    {article.title}
                  </h2>
                </div>

                {article.images.length > 0 && (
                  <div
                    className={`grid gap-4 ${
                      article.images.length > 1
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1'
                    }`}
                  >
                    {article.images.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() =>
                          setZoomedPhoto({
                            imageUrl: img,
                            caption: article.title,
                            location: article.location,
                            tag: article.category.toUpperCase(),
                          })
                        }
                        aria-label={`View photo ${i + 1} for ${article.title}`}
                        className="group relative rounded-xl border border-rule overflow-hidden block w-full text-left cursor-zoom-in"
                      >
                        <img
                          src={img}
                          alt={`${article.title} photo ${i + 1}`}
                          className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute bottom-2.5 right-2.5 rounded-md bg-white/95 border border-rule px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0f1714] opacity-95 group-hover:bg-saffron group-hover:text-white group-hover:border-saffron transition-colors">
                          View Photo
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                <div className="space-y-4 text-base text-ink-muted leading-relaxed">
                  {article.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {article.quote && (
                  <blockquote className="rounded-r-xl border-l-4 border-saffron bg-canvas p-4 font-display text-lg font-bold text-ink">
                    “{article.quote}”
                  </blockquote>
                )}

                <div className="pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/work-with-us"
                    onClick={handleCloseAll}
                    className="inline-flex items-center justify-center rounded-lg bg-obsidian px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-canvas hover:bg-saffron transition-colors"
                  >
                    Support Field Initiatives
                  </Link>
                  <button
                    type="button"
                    onClick={handleCloseAll}
                    className="rounded-lg border border-rule px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-ink hover:border-obsidian cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <PhotoLightboxModal
        photo={zoomedPhoto}
        onClose={() => setZoomedPhoto(null)}
      />
    </>,
    document.body
  );
};
