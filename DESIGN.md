# DESIGN.md — Instalyze

## Identity
Instalyze adalah utilitas ringan untuk menganalisis data export followers dan following Instagram secara lokal di browser. Karakter: privasi pertama, jujur, tanpa ribet, utility-first. Tidak mengunggah data ke mana pun.

## Personality
- Jujur (tidak ada klaim palsu, tidak ada statistik buatan)
- Praktis (satu tujuan: cek unfollower dan mutual)
- Tenang (tidak berteriak dengan warna mencolok atau animasi berlebih)

## Palette
- Core: teal (`#0f766e` primary, `#115e59` dark, `#e7f8f5` soft) — warna murni, tidak berganti gradient
- Accent: warning merah (`#b42338`) hanya untuk not-following-back dan error
- Neutral: canvas abu muda (`#f4f6f8`), surface putih (`#ffffff`), border (`#d9e0e8`), text (`#192231`), muted (`#5f6b7a`)
- Maksimal 3 core + 1 accent (R-29)

## Typography
- Sans-serif sistem (`ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`) — difiturkan karena readability tinggi dan netral, bukan karena default AI
- Tidak ada huruf besar berlebih (kecuali label yang sengaja)
- Tidak ada monospace untuk estetika terminal

## Mood
Ringan, bersih, terpusat pada hasil analisis. Tidak gelap secara default karena produk ini untuk pengguna umum, bukan alat pengembang/terminal.

## Dials
- ENERGY 1 (calm): sapa pemakai dengan judul yang jelas, tidak berlebihan
- RHYTHM 2 (consistent with a few breaks): sebagian besar seragam, kartu metrik bervariasi menurut hierarki
- MOTION 1 (hover states only): animasi hanya pada interaksi (modal, notice), tidak ada float/bounce pada setiap elemen

## Rules applied (R-31 rationale)
- Warna teal: merek instalyze yang sudah ada, konsisten di logo dan tombol utama
- Tata letak single-column pada mobile, multi-column hanya pada desktop untuk ringkasan dan hasil
- Kartu metnik bervariasi: mutual difiturkan (accent), not-following-back diberi peringatan (warning), followers/following kontekstual (neutral)
- Ikon lucide dipilih karena garis tipis yang tetap readable pada ukuran kecil (16–22px) dan relevan dengan konten (users = followers, user-check = following, heart-handshake = mutual, user-minus = tidak follow back, shield-check = privasi)
- Tidak ada animasi default pada setiap elemen; motion hanya saat modal dibuka dan notice muncul
