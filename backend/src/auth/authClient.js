const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL?.trim();
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();

if (!supabaseUrl || !publishableKey) {
    throw new Error(
        "Supabase Auth credentials are missing. Add SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY to backend/.env."
    );
}

// Authentication-only client for Supabase Auth operations.
const authClient = createClient(supabaseUrl, publishableKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false
    }
});

module.exports = authClient;
