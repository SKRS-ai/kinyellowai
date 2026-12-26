// DEPRECATED — do not add credentials here.
// The live Supabase client is the env-based one in src/lib/supabaseClient.ts.
// This shim exists only so legacy imports keep resolving to that client.
// (Dec 25, 2026: the previous file held a wrong-project URL and a truncated
// key in plaintext; removed in the credential scrub.)
export { supabase } from './lib/supabaseClient';
