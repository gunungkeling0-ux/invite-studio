# Invite Studio — Tahap 2

Prototype frontend awal untuk platform undangan digital multi-pengguna.

## Menjalankan
1. Ekstrak folder proyek.
2. Buka `index.html` di browser, atau gunakan ekstensi Live Server.
3. Jelajahi halaman: `templates.html`, `login.html`, `register.html`, `dashboard.html`, `editor.html`, dan `invitation.html`.

## Catatan penting
- Ini masih prototipe UI. Form login/daftar belum mengautentikasi pengguna.
- Data undangan belum disimpan ke database.
- RSVP, unggah media, dan publikasi URL unik belum aktif.
- Integrasi Supabase, validasi akses, dan Row Level Security akan dikerjakan pada tahap berikutnya.
- Untuk produksi, jangan pernah menaruh Supabase Secret Key atau Service Role Key di frontend.

## Struktur
- `index.html` — landing page
- `templates.html` — galeri template dengan filter kategori
- `login.html`, `register.html` — tampilan autentikasi
- `dashboard.html` — dashboard pengguna
- `editor.html` — editor prototipe dengan preview langsung
- `invitation.html` — contoh halaman undangan publik
- `assets/css/style.css` — seluruh gaya
- `assets/js/app.js` — interaksi dasar
