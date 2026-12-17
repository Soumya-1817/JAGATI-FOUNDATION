import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://hyexoarrpsrdhcvreufu.supabase.co';

export const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_6k9JV1hjWIsyi0PNYDit_A_1jPdtB1D';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
