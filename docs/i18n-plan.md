# Rencana i18n: dua bahasa (EN default, ID otomatis)

Status: **Pola B diimplementasikan** pada 2026-11-26. `?lang=` + `localStorage` + `navigator.languages`, dictionary di `src/i18n/`, switcher ID/EN di header, `<html lang>` dan title/meta mengikuti locale aktif. Detail SEO dua locale via path (`/id/`, `/en/`) tetap terbuka.

## Tujuan
- Bahasa Inggris sebagai default.
- Otomatis memakai bahasa Indonesia saat terdeteksi pengguna dari Indonesia.
- Tetap bisa diganti manual oleh pengguna, dan pilihannya dipertahankan.

## Prinsip hasil diskusi
- **IP geolocation boleh dipakai sebagai hint awal, bukan penentu tunggal.** Penentu utama tetap pilihan eksplisit pengguna.
- Urutan resolusi: `URL / cookie eksplisit` → `preferensi tersimpan` → `navigator.languages` (padanan `Accept-Language`) → `IP geo (hint)` → `default "en"`.
- Alasan tidak menjadikan IP satu-satunya penentu: VPN/ekspat/diaspora salah klasifikasi, positioning aplikasi "data diproses lokal", cache CDN per-IP, dan crawler (Googlebot umumnya dari AS) tidak akan pernah melihat versi Indonesia.

## Rujukan industri
| Pola | Contoh | Locale disimpan | Cocok untuk |
|---|---|---|---|
| A. Locale di URL | Google (`hl`/`gl`/ccTLD + cookie + `hreflang`), Wikipedia, MDN, Apple, docs GitHub | Path `/id/`, `/en/` atau subdomain | Halaman publik yang perlu di-index |
| B. Locale di state klien | Figma, Notion, Slack, Linear, dashboard SaaS | `localStorage` / preferensi akun | UI aplikasi, SEO tidak relevan |

Catatan Google: `hl` = bahasa antarmuka, `gl` = negara hasil; dua dimensi. Instalyze hanya butuh satu dimensi (bahasa UI).

Standar teknis yang menyertai: detection order `querystring → cookie → localStorage → navigator → fallback`, ICU MessageFormat untuk plural/select (`i18next` / `react-intl`), `Intl.NumberFormat` / `Intl.DateTimeFormat`, `hreflang` + canonical + `<html lang>` + title/meta per locale, fallback chain `id → en`.

## Konteks proyek saat ini
- Stack: React 19 + Vite 7, SPA statis, tanpa login/backend.
- `index.html`: `lang="id"`, meta/canonical/OG sudah ada, copy meta campur ID–EN untuk keyword.
- `src/App.jsx`: seluruh UI masih hardcode bahasa Indonesia; 6 pemanggilan `toLocaleString("id-ID")`.
- `src/App.css`, `vite.config.mjs` (plugin `/data` untuk dev), `scripts/generate-sitemap.cjs`, `public/sitemap.xml`.
- Sifat: halaman publik dengan SEO + UI aplikasi tanpa akun → berada di antara Pola A dan B.

## Opsi / keputusan yang masih terbuka
- **Pola A (direkomendasikan kalau SEO dua bahasa penting):** `/en/` dan `/id/`, IP + `Accept-Language` hanya untuk redirect awal, cookie mis. `NEXT_LOCALE`, switcher eksplisit, `hreflang`, sitemap dua locale. Perlu konfigurasi routing/build statis.
- **Pola B (ringan):** `?lang=id` / `?lang=en`, dictionary klien, `navigator.languages`, persist `localStorage`, switcher di header. Tradeoff: copy yang di-swap JS belum tentu terindeks; SEO kuat hanya di bahasa sesuai HTML statis.

Pertanyaan yang perlu diputuskan sebelum implementasi:
1. Pilih Pola A atau B?
2. Bahasa apa untuk HTML statis / meta default? (sekarang `lang="id"` dan keyword Indonesia)
3. Apakah keyword SEO Indonesia tetap dipertahankan jika default diubah ke English?

## Langkah implementasi (setelah opsi dipilih)
1. Buat `src/i18n/en.js` dan `src/i18n/id.js` — dictionary flat ber-key (`hero.title`, `notice.fileRead`, `guide.steps.3`, dll), dengan ICU plural/select untuk jumlah akun.
2. Buat hook `useLocale()`: resolusi sesuai urutan di atas, set `document.documentElement.lang`, `document.title`, meta description, dan simpan preferensi (cookie untuk A / `localStorage` untuk B).
3. Tambah inline script di `<head>` untuk menetapkan `lang` sebelum paint (mencegah flash English).
4. Ganti **semua** string hardcode di `src/App.jsx`: hero, tombol/aksi, tab, placeholder, aria-label, notifikasi, 10 langkah panduan, disclaimer, empty state, footer, label metrik.
5. Ganti 6 `toLocaleString("id-ID")` → `Intl.NumberFormat(locale)` (dan `Intl.DateTimeFormat` jika ada tanggal).
6. Perbarui `index.html`: `lang`, title, meta description, canonical, `hreflang`. Jika Pola A: siapkan dua entry HTML + `scripts/generate-sitemap.cjs` + `public/sitemap.xml`.
7. Tambah language switcher eksplisit di header (`EN` / `ID`) yang menulis URL/cookie/localStorage.
8. Fallback chain `id → en` untuk key yang belum diterjemahkan.
9. Verifikasi: `npm run build`, buka kedua locale di Chrome desktop + mobile, cek `<html lang>`, title/meta, `hreflang`, switcher, keyboard/screen reader, dan tidak ada string campur.

## Acceptance criteria
- Default English; pengguna dengan `navigator.languages` Indonesia mendapat Indonesian pada kunjungan pertama.
- Pilihan manual menang atas deteksi otomatis dan bertahan setelah reload.
- Tidak ada string UI yang tertinggal hardcode di salah satu bahasa.
- Angka/jumlah mengikuti locale aktif via `Intl.*`, bukan `id-ID` tetap.
- `<html lang>`, title, meta, canonical/hreflang sesuai locale aktif.
- Build lolos dan tidak ada regresi aksesibilitas dari perbaikan sebelumnya.
