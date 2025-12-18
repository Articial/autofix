
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isPlaceholder = supabaseUrl === 'your_supabase_url_here' || supabaseAnonKey === 'your_supabase_anon_key_here';
const isMissing = !supabaseUrl || !supabaseAnonKey;

if (isPlaceholder || isMissing) {
    console.error('CRITICAL: Supabase environment variables are missing or use placeholders. Please update .env');
}

// Fallback to dummy values to prevent app crash if env vars are missing/invalid
// This allows the app to load even if Supabase isn't configured yet
const validUrl = (supabaseUrl && !isPlaceholder) ? supabaseUrl : 'http://localhost';
const validKey = (supabaseAnonKey && !isPlaceholder) ? supabaseAnonKey : 'placeholder';

export const supabase = createClient(validUrl, validKey);
