import { supabase } from './supabase';
import type { NewsArticle, ProgrammeItem } from '../data/siteData';

export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalDocRecord {
  slug: string;
  title: string;
  subtitle: string | null;
  effective_date: string | null;
  sections: LegalSection[];
}

export interface SiteContactOverrides {
  email?: string;
  phone?: string;
  address?: string[];
  notice?: string;
}

export interface GalleryPhotoRecord {
  id: string;
  caption: string;
  location: string | null;
  category: string | null;
  image_url: string;
}

export async function fetchPublishedNewsArticles(): Promise<NewsArticle[]> {
  try {
    const { data, error } = await supabase
      .from('news_articles')
      .select('*')
      .eq('is_published', true)
      .order('published_date', { ascending: false })
      .order('created_at', { ascending: false });

    if (error || !data) return [];

    return data.map((row) => {
      const contentText = typeof row.content === 'string' ? row.content : '';
      const paragraphs = contentText
        ? contentText
            .split(/\n{2,}/)
            .map((p: string) => p.trim())
            .filter(Boolean)
        : [row.summary];

      return {
        slug: `cms-${row.id}`,
        category: row.category || 'Field Update',
        date: row.published_date || '',
        location: 'JAGATI Field Dispatch',
        title: row.title,
        excerpt: row.summary,
        images: row.image_url ? [row.image_url] : [],
        paragraphs,
        highlights: row.external_link ? [`Reference Link: ${row.external_link}`] : undefined,
      };
    });
  } catch {
    return [];
  }
}

export async function fetchPublishedCustomProgrammes(): Promise<ProgrammeItem[]> {
  try {
    const { data, error } = await supabase
      .from('custom_programmes')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false });

    if (error || !data) return [];

    return data.map((row, index) => {
      const comps = Array.isArray(row.components) ? row.components : [];
      const accents: Array<'emerald' | 'saffron' | 'teal'> = ['emerald', 'saffron', 'teal'];
      return {
        slug: `custom-${row.id}`,
        code: row.code || `J-EXT-${index + 1}`,
        shortTitle: row.title,
        fullTitle: row.title,
        goalLabel: row.goal_label || 'Inclusive Grassroots Impact',
        goalAcronym: row.code || 'SPECIAL INITIATIVE',
        accent: accents[index % accents.length],
        summary: row.summary,
        overview: row.summary,
        closingNote: 'Managed directly through JAGATI Foundation Field Operations.',
        image:
          row.image_url ||
          `${import.meta.env.BASE_URL}images/hero/field-action-01.jpg`,
        components: comps.map((c: string) => ({
          title: c,
          description: '',
        })),
      };
    });
  } catch {
    return [];
  }
}

export async function fetchPublishedGalleryPhotos(): Promise<GalleryPhotoRecord[]> {
  try {
    const { data, error } = await supabase
      .from('gallery_photos')
      .select('id, caption, location, category, image_url')
      .eq('is_published', true)
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data as GalleryPhotoRecord[];
  } catch {
    return [];
  }
}

export async function fetchLegalDocument(
  slug: string
): Promise<LegalDocRecord | null> {
  try {
    const { data, error } = await supabase
      .from('legal_documents')
      .select('slug, title, subtitle, effective_date, sections')
      .eq('slug', slug)
      .eq('is_published', true)
      .maybeSingle();

    if (error || !data) return null;
    return {
      slug: data.slug,
      title: data.title,
      subtitle: data.subtitle ?? null,
      effective_date: data.effective_date ?? null,
      sections: Array.isArray(data.sections) ? (data.sections as LegalSection[]) : [],
    };
  } catch {
    return null;
  }
}

export async function fetchSiteBlock<T = Record<string, unknown>>(
  key: string
): Promise<T | null> {
  try {
    const { data, error } = await supabase
      .from('site_blocks')
      .select('content')
      .eq('key', key)
      .maybeSingle();

    if (error || !data || !data.content) return null;
    return data.content as T;
  } catch {
    return null;
  }
}
