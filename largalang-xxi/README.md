# LARGALANG XXI — Website Resmi

Website resmi Lomba Antar Regu Penggalang (LARGALANG) XXI, diselenggarakan oleh
SMA Pesantren Terpadu Hayatan Thayyibah. Dibuat dengan HTML, CSS, dan JavaScript
murni (tanpa build tool, tanpa dependensi).

## Cara menjalankan secara lokal

Cara 1 (paling mudah): klik dua kali `index.html`.

Cara 2 (disarankan): jalankan server lokal dari folder ini.

    python3 -m http.server 8000

Lalu buka http://localhost:8000

## Struktur folder

    index.html          Halaman utama (semua bagian website)
    css/styles.css      Desain: warna, tipografi, layout, responsif
    js/data.js          KONTEN — ubah informasi acara di sini
    js/main.js          Perilaku: countdown, menu, detail mata lomba, FAQ
    assets/img/         Logo, maskot, dan logo mitra media
    assets/img/partners/  Logo media partner

## Cara mengubah informasi acara

Semua konten ada di `js/data.js`:

- `event`        : nama, tanggal, lokasi, biaya, periode pendaftaran.
- `event.registrationUrl` : isi tautan pendaftaran HANYA setelah tautan diuji dan berfungsi. Biarkan `null` jika belum ada.
- `categories`   : deskripsi, ketentuan teknis, dan file panduan (PDF) tiap mata lomba. Isi `guide` dengan path file, misalnya `"assets/docs/panduan-p3k.pdf"`.
- `awards`       : daftar penghargaan.
- `schedule`     : jadwal. Status (Selesai / Hari ini) dihitung otomatis dari tanggal. Biarkan `date: null` untuk jadwal yang belum dikonfirmasi.
- `news`         : pengumuman. Tambahkan item baru di PALING ATAS daftar.
- `faq`          : tanya jawab. Isi `a: null` untuk jawaban yang belum tersedia.
- `sponsors`     : sponsor resmi. Kosongkan sampai dikonfirmasi.
- `mediaPartners`: logo media partner.

Yang bertanda placeholder ("akan diumumkan panitia") tampil otomatis jika kolomnya kosong.

## Cara mengganti gambar dan logo

Simpan file baru di `assets/img/` (format `.webp` disarankan agar ringan), lalu ubah path di
`index.html` atau `js/data.js`. Logo utama ada di `assets/img/logo-largalang21.webp`.

## Cara menampilkan ke internet (ngrok)

1. Jalankan server lokal seperti di atas (port 8000).
2. Di terminal lain: `ngrok http 8000`
3. Bagikan URL `https://....ngrok-free.app` yang muncul.

Untuk hosting permanen, folder ini bisa diunggah ke layanan statis (misalnya GitHub Pages, Netlify, atau Vercel) tanpa perubahan.

## Catatan untuk panitia

- Website ini statis: pengumuman dan konten diubah lewat `js/data.js`, lalu diunggah ulang.
- Jika panitia ingin mengelola pengumuman sendiri, pilihan yang disarankan: Google Sheets/Form (untuk daftar pengumuman) atau layanan backend ringan seperti Supabase. Keduanya perlu disetujui dulu sebelum ditambahkan, dan kunci API tidak boleh ditaruh di kode frontend.
- Tidak ada sistem pendaftaran palsu. Pendaftaran mengarah ke tautan resmi panitia.
