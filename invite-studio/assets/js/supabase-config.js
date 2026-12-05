
/* ==================================
   INVITE STUDIO
   SUPABASE CONFIGURATION
================================== */

// Ganti dengan Project URL milikmu
const SUPABASE_URL = "https://xtyknzhdhzicuaeljsdm.supabase.co/rest/v1/";

// Ganti dengan Publishable Key milikmu
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_fhuSmc6zc1zmdw0sUQ1xEQ_OJfKhnx0";

// Membuat koneksi Supabase
const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

// Penanda bahwa konfigurasi berhasil dimuat
console.log("Invite Studio: Supabase client siap.");
