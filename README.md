# BelajarPas: Kuis Gaya Belajar

Kuis singkat untuk mengetahui kecenderungan gaya belajar (visual, auditori, atau kinestetik), ditujukan untuk siswa SMA dan mahasiswa. Pengguna menjawab 8 pertanyaan, mengisi nama dan email, lalu melihat hasilnya beserta tips belajar.

Dibuat sebagai tugas praktik dalam proses seleksi AI Product & web developer.

## Cara kerja

1. Pengguna membuka halaman pembuka lalu menekan tombol mulai.
2. Ada 8 pertanyaan. Tiap pertanyaan punya tiga pilihan, dan tiap pilihan mewakili satu gaya (V, A, atau K).
3. Setelah pertanyaan terakhir, pengguna mengisi nama dan email.
4. Halaman hasil menampilkan gaya dengan skor tertinggi, persentase tiap gaya, dan tips.

Kalau dua gaya punya skor sama, hasilnya ditampilkan sebagai perpaduan (misalnya Auditori + Kinestetik), bukan dipilih salah satu.

## Fitur

- 8 pertanyaan berbasis situasi sehari-hari
- Penilaian visual, auditori, kinestetik, termasuk penanganan skor seri
- Formulir nama dan email sebelum hasil, dengan validasi
- Tampilan responsif, dirancang untuk dibuka di HP
- Tanpa login dan tanpa database. Nama dan email tidak disimpan atau dikirim ke mana pun

## Menjalankan

Buka `index.html` di browser, atau pakai ekstensi Live Server di VS Code.

## Struktur

```
index.html   kerangka halaman
style.css    tampilan
script.js    data pertanyaan, fungsi penilaian, fungsi validasi, dan fungsi hasil
```

## Teknologi

HTML, CSS, dan JavaScript biasa, tanpa framework.

## Pemakaian AI

Dalam aplikasi ini, saya menggunakan Claude sebagai alat bantu pengembangan. AI membantu saya untuk menyusun model VAK dan menyusun draf 8 pertanyaan, meninjau kode, dan menjelaskan penyebab bug maupun membantu memperbaiki bug. setiap kode dari AI saya baca, jalankan, dan uji sebelum dipakai contohnya bug skor seri.

## Prompt utama
- "Bertindaklah sebagai peneliti untuk mencari 8 pertanyaan tentang gaya belajar dengan model Visual, Auditori, dan kinestetik pada jenjang SMA dan Mahasiswa"
- " Kamu adalah seorang web developer yang terbiasa membuat aplikasi kuis, bantu saya membuat file index.html yang berisi halaman pembuka, halaman kuis dengan 8 pertanyaan, halaman formulir serta halaman hasil. style.css untuk tampilan aplikasi yang memiliki desain minimalis, bersih, dan terasa modern dan Responsif dan nyaman dipakai di layar HP. script.js yang berisi 8 data kuis, alur aplikasi (halaman pembuka, klik tombol mulai, masuk ke kuis, halaman formulir, dan halaman hasil), dan fungsi menampilkan skor, gaya belajar, dan tips"
- "Tinjau script.js ini. Cari bug di logika skor, kasus seri, dan validasi formulir. Sebut barisnya dan jelaskan tiap temuan, jangan langsung menulis ulang kodenya."
- "Jelaskan fungsi tampilkanHasil baris demi baris, seolah saya akan menjelaskannya ke pewawancara."
- "Buat daftar skenario uji untuk kuis ini beserta hasil yang diharapkan: semua jawaban sama, seri 4-4-0 dan 3-3-2, email salah format, nama berisi tag HTML, dan tombol Sebelumnya saat jeda."