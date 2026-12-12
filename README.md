# Perkalian GASING — Aplikasi Edukasi Matematika Interaktif

Aplikasi web edukasi matematika ramah anak untuk belajar **perkalian** berdasarkan **Metode GASING (Gampang, Asyik, Menyenangkan)** karya Prof. Yohanes Surya.

## Fitur Utama

- **6 Level Berurutan (Total 60 Bintang)**:
  1. **Level 1 — Konsep Dasar Perkalian (Wadah & Isi)**: Visual piring dan buah apel untuk memahami perkalian sebagai penjumlahan berulang.
  2. **Level 2 — Perkalian Pola Mudah (1, 2, 5, dan 10)**: Alat peraga balok berpasangan dan ikatan stik 5/10 untuk mengenali pola cepat.
  3. **Level 3 — Perkalian 9 dengan Trik Jari**: Ilustrasi 10 jari tangan interaktif (jari ke-1 hingga ke-10) yang menekuk untuk menunjukkan puluhan di kiri dan satuan di kanan.
  4. **Level 4 — Perkalian Menengah (3, 4, 6, 7, dan 8)**: Visual kotak array (baris × kolom) yang dipecah ke bagian mudah (seperti `×5` + sisa).
  5. **Level 5 — Perkalian Puluhan Penuh dengan Satuan**: Ikatan puluhan yang dikalikan dari angka depan lalu ditambah nol.
  6. **Level 6 — Perkalian 2 Digit × 1 Digit (Kiri ke Kanan)**: Pemisahan warna Puluhan (Biru) dan Satuan (Hijau) dengan 3 langkah mencongak GASING.
- **Sistem Buka Kunci Bertahap**: Level 2–6 terbuka otomatis setelah menyelesaikan level sebelumnya dengan 10 jawaban benar (10 bintang). Progres tersimpan otomatis di peramban (`localStorage`).
- **Tombol "Bantuan Hitung" di Setiap Soal**: Memberikan panduan visual dan langkah hitung konkret sesuai kurikulum GASING.
- **Ramah Anak & Responsif**: Keypad angka besar, dukungan keyboard fisik, efek suara lembut (Web Audio API) yang dapat dinyalakan/dimatikan, serta nyaman di HP maupun laptop.

## Menjalankan di Komputer Lokal

```bash
npm install
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`.

## Cara Push ke GitHub & Deploy ke Vercel

1. **Push ke GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Aplikasi Perkalian GASING"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```

2. **Deploy ke Vercel**:
   - Masuk ke [vercel.com](https://vercel.com) dan klik **Add New Project**.
   - Pilih repositori GitHub yang baru saja dibuat.
   - Vercel akan otomatis mendeteksi konfigurasi **Vite** dari file `vercel.json` (`Build Command: npm run build`, `Output Directory: dist`).
   - Klik **Deploy** — selesai tanpa perlu mengatur variabel lingkungan tambahan.
