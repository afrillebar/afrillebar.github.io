# Portofolio Afrillebar Putra Pratama

Situs portofolio dan penawaran jasa Afrillebar Putra Pratama, full-stack web developer di Jakarta. Situs ini menampilkan layanan, proyek, dan FAQ dalam bahasa Inggris dan Indonesia.

## Menjalankan secara lokal

Buka `index.html` langsung di browser. Situs menggunakan HTML, CSS, dan JavaScript statis, sehingga bisa dijalankan tanpa instalasi atau proses build.

## Mengelola konten

- `index.html` memuat seluruh isi halaman: hero, about, proyek, layanan, FAQ, dan kontak.
- Setiap proyek adalah satu `<article class="work-card">`. Ilustrasi proyek dibuat dengan HTML dan CSS di dalam `<div class="vg">`, tanpa gambar.
- `assets/js/i18n.js` menyimpan terjemahan bahasa Indonesia. Setiap teks baru di `index.html` perlu entri dengan teks bahasa Inggris yang persis sama sebagai kunci.
- `assets/js/site.js` mengatur menu, deck geser di HP (proyek dan layanan), animasi saat scroll, dan cahaya hero yang mengikuti pointer.
- `assets/css/home.css` mengatur seluruh tampilan.
- `assets/img/` hanya berisi favicon (SVG, ICO, dan ikon Apple).
