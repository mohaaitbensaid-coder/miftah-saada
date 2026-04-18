// Supabase configuration
// Note: You will need to replace these with your actual Supabase URL and Key
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

// Initialize the Supabase client
// We will use the CDN version in the HTML files, but this script will hold the config
let supabase;

function initSupabase() {
    if (typeof supabase === 'undefined') {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
    return supabase;
}
