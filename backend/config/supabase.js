// Import Supabase
const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL?.trim();
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY?.trim();

if (!supabaseUrl || !supabaseSecretKey) {
    throw new Error(
        "Supabase credentials are missing. Add SUPABASE_URL and SUPABASE_SECRET_KEY to backend/.env or your hosting environment."
    );
}

try {
    const parsedUrl = new URL(supabaseUrl);
    if (parsedUrl.protocol !== "https:") {
        throw new Error("SUPABASE_URL must use HTTPS.");
    }
} catch (error) {
    throw new Error(`Invalid SUPABASE_URL: ${error.message}`);
}

// This server-side client uses the secret key. Never expose it in frontend code.
const supabase = createClient(supabaseUrl, supabaseSecretKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false
    }
});

module.exports = supabase;
