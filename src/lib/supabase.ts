import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://hyexoarrpsrdhcvreufu.supabase.co';

export const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_6k9JV1hjWIsyi0PNYDit_A_1jPdtB1D';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

export async function extractEdgeError(
  error: unknown,
  data: { error?: string } | null | undefined,
  fallback: string
): Promise<string> {
  if (data?.error) return data.error;
  if (error && typeof error === 'object') {
    const ctx = (error as { context?: Response }).context;
    if (ctx && typeof ctx.json === 'function') {
      try {
        const body = (await ctx.json()) as { error?: string; message?: string };
        if (body?.error) return body.error;
        if (body?.message) return body.message;
      } catch {
        // Ignore response parse errors.
      }
    }
    const msg = (error as { message?: string }).message;
    if (msg && msg !== 'Edge Function returned a non-2xx status code') {
      return msg;
    }
  }
  return fallback;
}
