// Pengaturan penyimpanan bersama (Supabase). Langkah lengkap ada di supabase-setup.sql.
// Biarkan kosong untuk mode percobaan: kiriman hanya tersimpan di perangkat pengunjung itu sendiri.
window.KONFIG_MUSEUM = {
  SUPABASE_URL: "https://zvsgxgpzaubxpsvwjqlz.supabase.co",       // contoh: "https://abcdxyz.supabase.co"
  SUPABASE_KEY: "sb_publishable_SxiABMoOJ4KEnIKPbczgDA_vml5pfG5",       // kunci "anon" atau "publishable" dari Project Settings > API
  LANGSUNG_TAMPIL: true  // false = kiriman menunggu persetujuan Anda, true = langsung tampil (lihat bagian OPSIONAL di file SQL)
};
