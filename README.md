# JelajahNusa.id

**JelajahNusa.id** adalah website landing page dan sistem pemesanan paket wisata Nusantara yang dibuat sebagai projek **Sertifikat Kompetensi (Sertikom) Tahun 2026 Semester 1**.

---

## Tujuan Pembuatan Website

Website ini dirancang untuk:
- Memperkenalkan destinasi wisata unggulan Indonesia (**Bali**, **Raja Ampat**, **Bromo**, dan **Labuan Bajo**) melalui tampilan editorial yang informatif dan mudah dinavigasi.
- Menyediakan informasi paket perjalanan secara transparan (durasi, fasilitas, estimasi biaya per orang dalam format IDR) serta alur pemesanan interaktif hingga penerbitan *e-invoice* otomatis.
- Menerapkan prinsip *responsive web design* agar website nyaman diakses dari layar *smartphone*, *tablet*, maupun *desktop*.

---

## Framework yang Digunakan

- **Bootstrap `5.3.9`**  
  Dipilih sebagai *framework* CSS dan JavaScript utama untuk membangun tata letak responsif (*mobile-first grid system*, *breakpoints*, *utility classes*) serta komponen antarmuka siap pakai seperti *navbar* adaptif, *modal lightbox*, *alert*, dan validasi formulir—sehingga website berjalan rapi di perangkat *mobile* maupun *desktop*.

---

## Tools & Library

| Tool / Library | Kegunaan dalam Projek |
| :--- | :--- |
| **HTML5, CSS3, & JavaScript** | Struktur halaman, kustomisasi tema warna (*Navy* `#193652`, *Teal* `#0288a2`, *Oranye* `#ffa500`), manipulasi DOM, format mata uang IDR (`toLocaleString`), validasi form, dan generator *invoice*. |
| **SwiperJS (`v12`)** | Menampilkan *background image slider* otomatis pada *hero section*. |
| **Animate on Scroll (`AOS`)** | Memberikan animasi masuk `fade-up` pada setiap *section* saat halaman digulir. |
| **FontAwesome (`7.3.1`)** | Menyediakan ikon antarmuka (lokasi, fasilitas paket, rating, kontak, dan tombol aksi). |
| **Google Fonts (`Montserrat`)** | Tipografi utama agar teks terlihat modern, bersih, dan mudah dibaca di berbagai ukuran layar. |
| **GetWaves (`getwaves.io`)** | Membuat pemisah SVG bergelombang untuk transisi antara *hero section* dan *section* Tentang Kami. |

---

## Fitur Utama

- **Hero Section & Carousel**: Latar *slider* SwiperJS dengan *gradient overlay* gelap untuk keterbacaan teks serta transisi *wave* SVG.
- **Tentang Kami & Galeri Bento-Box**: Galeri 3 foto destinasi yang sejajar dengan kartu keunggulan dan mendukung *pop-out lightbox* saat diklik.
- **Destinasi Populer & Halaman Panduan (`destinasi.html`)**: Kartu destinasi yang terhubung ke halaman artikel panduan perjalanan lengkap dengan *breadcrumb*, *sticky sidebar*, fakta singkat, galeri spot populer, dan rekomendasi destinasi lainnya.
- **Paket Wisata & Pop-Out Form Pemesanan**: Kartu horizontal 2 kolom dengan label **Terlaris**, rating, ringkasan fasilitas, tombol filter kategori UI, serta *pop-out modal* berlatar *blur* yang menampilkan *live preview* foto destinasi, estimasi total harga *real-time*, dan *e-invoice* otomatis (`#JN-YYYYMMDD-XX`).
- **Hubungi Kami**: Formulir kontak dengan validasi input dan umpan balik *alert* Bootstrap (sukses & gagal).

---

## Struktur Proyek

```text
JelajahNusa/
├── index.html                      # Halaman utama (landing page & pop-out booking)
├── destinasi.html                  # Halaman artikel panduan destinasi
├── README.md                       # Dokumentasi projek
└── assets/
    ├── css/
    │   └── style.css               # Stylesheet kustom & media queries responsif
    ├── js/
    │   ├── script.js               # Logika kartu, form booking, invoice, kontak & AOS
    │   └── destinasi.js            # Konten & renderer halaman artikel destinasi
    └── images/
        ├── hero-div-slide-image1.jpg
        ├── hero-div-slide-image2.jpg
        ├── hero-div-slide-image3.jpg
        └── hero-div-slide-image4.jpg
```

---

## Cara Menjalankan

1. Buka folder projek di *code editor* (misalnya VS Code).
2. Jalankan `index.html` menggunakan ekstensi **Live Server** (disarankan agar navigasi antarhalaman dan *parameter URL* `destinasi.html?slug=...` berjalan optimal), atau buka langsung berkas `index.html` di *browser*.
