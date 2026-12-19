import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Film, Image as ImageIcon, MapPin, Newspaper } from 'lucide-react';
import { NEWS_ARTICLES, ORIGINAL_FIELD_ARCHIVE } from '../data/siteData';
import { fetchPublishedGalleryPhotos, type GalleryPhotoRecord } from '../lib/cms';
import {
  ClipReveal,
  InteractiveCursorCanvas,
  SectionTag,
  SharpFrame,
  TiltPicture,
} from '../components/MotionPrimitives';
import { PhotoLightboxModal } from '../components/MediaModals';
import { TribalDivider } from '../components/HeritageBorders';

interface PhotoTile {
  id: string;
  imageUrl: string;
  caption: string;
  location: string;
  tag: string;
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace('/', '').trim();
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (u.hostname.includes('youtube.com')) {
      const id = u.searchParams.get('v');
      if (id) return `https://www.youtube.com/embed/${id}`;
      if (u.pathname.startsWith('/embed/')) return url;
    }
    return null;
  } catch {
    return null;
  }
}

export const GalleryPage: React.FC = () => {
  const [cmsMedia, setCmsMedia] = useState<GalleryPhotoRecord[]>([]);
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoTile | null>(null);

  useEffect(() => {
    let active = true;
    void fetchPublishedGalleryPhotos().then((items) => {
      if (active) setCmsMedia(items);
    });
    return () => {
      active = false;
    };
  }, []);

  const cmsPhotos: PhotoTile[] = cmsMedia
    .filter((item) => (item.category || '').toLowerCase() !== 'video')
    .map((item) => ({
      id: `cms-${item.id}`,
      imageUrl: item.image_url,
      caption: item.caption,
      location: item.location || 'JAGATI Field Archive',
      tag: item.category || 'FIELD PHOTO',
    }));

  const cmsVideos = cmsMedia.filter(
    (item) => (item.category || '').toLowerCase() === 'video'
  );

  const staticPhotos: PhotoTile[] = [
    ...ORIGINAL_FIELD_ARCHIVE.map((s) => ({
      id: `hero-${s.id}`,
      imageUrl: s.image,
      caption: s.caption,
      location: s.location,
      tag: 'FIELD ARCHIVE',
    })),
    ...NEWS_ARTICLES.flatMap((article) =>
      article.images.map((img, idx) => ({
        id: `news-${article.slug}-${idx}`,
        imageUrl: img,
        caption: article.title,
        location: article.location,
        tag: article.category.toUpperCase(),
      }))
    ),
  ];

  const allPhotos = [...cmsPhotos, ...staticPhotos];

  return (
    <div className="bg-canvas">
      {/* Header */}
      <section className="relative overflow-hidden bg-header-luminous text-ink py-14 sm:py-20">
        <InteractiveCursorCanvas />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-6">
          <SectionTag index="GALLERY" label="PHOTOS, VIDEOS & NEWS" />
          <ClipReveal>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-ink max-w-4xl">
              Field <span className="text-emerald">Gallery</span> & Visual{' '}
              <span className="text-saffron">Archive</span>
            </h1>
          </ClipReveal>
          <p className="max-w-3xl text-base sm:text-lg text-ink-muted leading-relaxed">
            Visual documentation from JAGATI Foundation’s community-led programmes across Odisha State and across India.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <a
              href="#photos"
              className="inline-flex items-center gap-2 border border-rule bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink font-semibold hover:border-ocean hover:bg-ocean hover:text-white transition-colors"
            >
              <ImageIcon className="h-3.5 w-3.5 text-saffron" />
              <span>Photos</span>
            </a>
            <a
              href="#videos"
              className="inline-flex items-center gap-2 border border-rule bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink font-semibold hover:border-ocean hover:bg-ocean hover:text-white transition-colors"
            >
              <Film className="h-3.5 w-3.5 text-ocean" />
              <span>Videos</span>
            </a>
            <Link
              to="/news-room"
              className="inline-flex items-center gap-2 border border-rule bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink font-semibold hover:border-emerald hover:bg-emerald hover:text-white transition-colors"
            >
              <Newspaper className="h-3.5 w-3.5 text-emerald" />
              <span>News & Updates</span>
            </Link>
          </div>
        </div>
      </section>

      <TribalDivider variant="checks" />

      {/* Photos Section */}
      <section id="photos" className="py-16 sm:py-20 bg-canvas">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-8">
          <div className="space-y-2">
            <SectionTag index="PHOTOS" label="GRASSROOTS PHOTOGRAPHY" />
            <h2 className="font-display text-3xl font-bold uppercase text-ink">
              Field Photographs
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPhotos.map((photo) => (
              <SharpFrame key={photo.id} className="overflow-hidden flex flex-col">
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="text-left group flex-1 flex flex-col cursor-pointer"
                >
                  <TiltPicture className="relative aspect-[16/10] w-full overflow-hidden border-b border-rule/80">
                    <img
                      src={photo.imageUrl}
                      alt={photo.caption}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 bg-white/95 border border-rule px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0f1714]">
                      {photo.tag}
                    </span>
                  </TiltPicture>
                  <div className="p-5 space-y-1.5 flex-1">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ocean font-semibold">
                      <MapPin className="h-3 w-3 text-saffron shrink-0" />
                      <span>{photo.location}</span>
                    </div>
                    <div className="font-display text-base font-bold text-ink leading-snug group-hover:text-ocean transition-colors">
                      {photo.caption}
                    </div>
                  </div>
                </button>
              </SharpFrame>
            ))}
          </div>
        </div>
      </section>

      <TribalDivider variant="leaves" />

      {/* Videos Section */}
      <section id="videos" className="py-16 sm:py-20 bg-surface">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-8">
          <div className="space-y-2">
            <SectionTag index="VIDEOS" label="COMMUNITY STORIES" />
            <h2 className="font-display text-3xl font-bold uppercase text-ink">
              Field Videos & Documentation
            </h2>
          </div>

          {cmsVideos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cmsVideos.map((video) => {
                const embedUrl = getYouTubeEmbedUrl(video.image_url);
                return (
                  <SharpFrame key={video.id} className="overflow-hidden">
                    <div className="aspect-video bg-black border-b border-rule">
                      {embedUrl ? (
                        <iframe
                          title={video.caption}
                          src={embedUrl}
                          className="w-full h-full border-0"
                          allowFullScreen
                        />
                      ) : (
                        <video
                          src={video.image_url}
                          controls
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="p-5 space-y-1">
                      {video.location && (
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ocean font-semibold">
                          {video.location}
                        </div>
                      )}
                      <div className="font-display text-base font-bold text-ink">
                        {video.caption}
                      </div>
                    </div>
                  </SharpFrame>
                );
              })}
            </div>
          ) : (
            <SharpFrame className="p-8 sm:p-10 bg-canvas flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ocean font-semibold">
                  <Film className="h-4 w-4 text-saffron" />
                  <span>VIDEO ARCHIVE</span>
                </div>
                <p className="text-sm sm:text-base text-ink-muted max-w-2xl leading-relaxed">
                  Community documentary clips, field stories, and regional programme highlights from JAGATI Foundation’s initiatives across Odisha State and across India are featured here.
                </p>
              </div>
              <Link
                to="/news-room"
                className="inline-flex items-center justify-center bg-ocean px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-emerald transition-colors shrink-0 self-start sm:self-auto"
              >
                Browse News & Updates
              </Link>
            </SharpFrame>
          )}
        </div>
      </section>

      <PhotoLightboxModal
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />
    </div>
  );
};
