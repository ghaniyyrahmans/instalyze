const id = {
  "meta.title": "instalyze - Cek Unfollowers dan Mutual Instagram",
  "meta.description":
    "Cek siapa yang tidak follow back Instagram dan temukan mutual followers dari export JSON. Diproses di browser tanpa upload data.",
  "og.title": "instalyze - Cek Unfollowers dan Mutual Instagram",
  "og.description":
    "Upload ZIP atau file JSON Instagram untuk cek unfollowers, mutual followers, dan following. Diproses lokal di browser tanpa upload data.",
  "twitter.title": "instalyze - Cek Unfollowers dan Mutual Instagram",
  "twitter.description":
    "Cek unfollowers dan mutual followers Instagram dari file JSON. Diproses di browser, tanpa upload data.",

  "nav.skip": "Lewati ke hasil",
  "nav.main": "Navigasi utama",
  "nav.docs": "Panduan data",
  "nav.github": "GitHub",
  "nav.menu": "Menu",
  "locale.label": "Bahasa",
  "locale.id": "ID",
  "locale.en": "EN",
  "theme.light": "Mode terang",
  "theme.dark": "Mode gelap",

  "hero.title": "Analisis followers dan following dari file JSON Instagram.",
  "hero.summary":
    "Cek siapa yang tidak follow back, mutual followers, followers, dan following. File diproses di browser Anda tanpa dikirim ke server.",
  "hero.guide": "Cara dapat JSON",

  "privacy.title": "Data diproses lokal di browser",
  "privacy.desc":
    "File yang Anda pilih tidak dikirim ke server dan tidak disimpan aplikasi.",

  "upload.title": "Upload data Instagram",
  "upload.subtitle":
    "Satu ZIP export atau file JSON. Jenis file dikenali otomatis.",
  "upload.dropTitle": "Tarik ZIP atau JSON ke sini",
  "upload.dropHint":
    "Kami cari followers_*.json dan following.json di dalam ZIP, atau baca file JSON yang Anda pilih.",
  "upload.pickFile": "Pilih file",
  "upload.processing": "Memproses…",
  "upload.sources": "Sumber file",
  "upload.followers": "Followers",
  "upload.following": "Following",
  "upload.filename.followers": "followers_1.json",
  "upload.filename.following": "following.json",
  "upload.accounts": "{count} akun",
  "upload.pick": "Pilih file",
  "upload.choose": "Pilih",
  "upload.replace": "Ganti",

  "notice.processing": "Memproses {name}…",
  "notice.filesRead": "{label} terbaca: {count} akun dari {files} file.",
  "notice.uploadedBoth":
    "Followers dan following terbaca: {followers} dan {following} akun.",
  "notice.zipRead":
    "ZIP terbaca: {followers} followers dan {following} following dari {files} file.",
  "notice.cleared": "Data berhasil dikosongkan.",

  "error.fileRead": "File tidak bisa dibaca.",
  "error.invalidStructure": "Struktur JSON tidak sesuai dengan export Instagram.",
  "error.noUsername":
    "File terbaca, tapi username tidak ditemukan. Pastikan file berasal dari menu Followers and following dan formatnya JSON.",
  "error.zipInvalid": "ZIP tidak valid, rusak, atau dilindungi password.",
  "error.zipNoJson":
    "Tidak ada file followers atau following di dalam ZIP. Cari folder followers_and_following setelah ZIP diekstrak.",
  "error.zipMissingFollowers": "File followers tidak ditemukan di dalam ZIP.",
  "error.zipMissingFollowing": "File following tidak ditemukan di dalam ZIP.",

  "summary.label": "Ringkasan analisis",
  "summary.followers": "Followers",
  "summary.following": "Following",
  "summary.mutual": "Mutual",
  "summary.notFollowingBack": "Tidak follow back",

  "insight.label": "Skor follow back",
  "insight.kicker": "Follow back rate",
  "insight.desc":
    "{mutual} dari {following} akun yang Anda ikuti juga mengikuti balik.",

  "results.label": "Hasil analisis",
  "results.kicker": "Hasil",
  "results.sort": "Ubah urutan hasil",
  "results.sortAsc": "Urutan A sampai Z",
  "results.sortDesc": "Urutan Z sampai A",
  "results.copy": "Salin hasil",
  "results.csv": "Download CSV",
  "results.reset": "Reset semua data",
  "results.search": "Cari username",
  "results.searchPlaceholder": "Cari username…",
  "results.clearSearch": "Hapus pencarian",
  "results.accounts": "{count} akun",
  "results.tab.notFollowingBack": "Tidak Follow Back",
  "results.tab.youDontFollowBack": "Belum Anda Follow",
  "results.tab.mutuals": "Mutual",
  "results.helper.notFollowingBack":
    "Akun yang Anda ikuti tetapi tidak mengikuti balik.",
  "results.helper.youDontFollowBack":
    "Akun yang mengikuti Anda tetapi belum Anda ikuti balik.",
  "results.helper.mutuals": "Akun yang saling mengikuti dengan Anda.",
  "results.empty.noFiles":
    "Upload followers_1.json dan following.json, atau satu ZIP export Instagram.",
  "results.empty.noMatch": "Tidak ada username yang cocok dengan pencarian ini.",
  "results.copySuccess": "Hasil tersalin ke clipboard.",
  "results.copyError": "Gagal menyalin hasil. Gunakan Download CSV sebagai alternatif.",
  "results.openProfile": "Buka profil @{username} di tab baru",
  "results.open": "Buka",

  disclaimer:
    "Link profil dibuat dari username di file JSON Instagram. Jika halaman menampilkan 'Maaf, halaman ini tidak tersedia' atau 'user not found', akunnya sudah dihapus, dinonaktifkan, atau tidak bisa diakses. Aplikasi ini tidak memeriksa keberadaan profil secara real-time supaya data tetap diproses di browser Anda.",

  "guide.kicker": "Panduan data Instagram",
  "guide.title": "Cara mendapatkan file JSON",
  "guide.close": "Tutup panduan",
  "guide.openAccounts": "Buka Accounts Center",
  "guide.openAccountsLabel": "Buka Accounts Center Instagram di tab baru",
  "guide.optionManual": "Dari aplikasi Instagram",
  "guide.or": "Atau",
  "guide.optionDirect": "Langsung dari Accounts Center",
  "guide.direct":
    "Buka tautan di bawah, lalu pilih informasi akun yang mau di export.",
  "guide.note":
    "File dipilih dari browser Anda dan diproses lokal. Aplikasi ini tidak mengupload file JSON ke server.",
  "guide.steps.0": "Buka Instagram, lalu masuk ke Settings and privacy.",
  "guide.steps.1": "Pilih Accounts Center.",
  "guide.steps.2": "Buka Your information and permissions.",
  "guide.steps.3": "Pilih Download your information.",
  "guide.steps.4": "Buat permintaan download data baru.",
  "guide.steps.5": "Pilih Select types of information.",
  "guide.steps.6": "Centang Followers and following saja.",
  "guide.steps.7": "Pastikan format download adalah JSON, lalu submit request.",
  "guide.steps.8": "Setelah ZIP siap, download dan ekstrak.",
  "guide.steps.9":
    "Cari folder followers_and_following, lalu gunakan file JSON di dalamnya.",

  footer:
    "Program ini dibuat dan dikembangkan oleh ghaniyyrahmans sebagai portofolio.",
  "footer.guides": "Panduan terkait",
  "footer.guide.noLogin": "Cek tanpa login",
  "footer.guide.seeUnfollow": "Melihat yang unfollow",
  "footer.guide.download": "Download data JSON",
  "footer.guide.en": "English guide",
};

export default id;
