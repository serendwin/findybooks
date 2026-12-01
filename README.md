# 📚 FindyBook
### Temukan Buku yang Cocok Untukmu

FindyBook adalah prototipe aplikasi rekomendasi buku berbasis web yang membantu pengguna menemukan bacaan sesuai dengan minat, preferensi, dan suasana cerita yang diinginkan.

Pengguna tidak harus mengetahui judul buku terlebih dahulu. Cukup tuliskan gambaran buku yang sedang dicari, seperti *"fantasi sihir petualangan"*, dan FindyBook akan menampilkan rekomendasi buku berdasarkan tingkat kecocokan.

---

## ✨ Features

- **🔎 Free Text Search** — Mencari buku menggunakan kalimat bebas berdasarkan genre, suasana, atau topik.
- **🏷️ Genre Filter** — Menyaring koleksi berdasarkan 10 kategori genre.
- **📊 Matching Score** — Menampilkan persentase kecocokan untuk setiap rekomendasi.
- **📖 Book Collection** — Menjelajahi 18 koleksi buku dengan deskripsi singkat.
- **❤️ Favorites** — Menyimpan buku favorit menggunakan Local Storage.
- **🌙 Dark & Light Theme** — Mendukung tampilan tema terang dan gelap.

## 🛠️ Technologies

| Technology | Description |
|---|---|
| HTML | Struktur halaman aplikasi |
| CSS | Styling dan responsive design |
| JavaScript | Logika pencarian dan rekomendasi |
| TF-IDF | Menghitung tingkat kemiripan teks |
| Local Storage | Menyimpan daftar buku favorit |

Aplikasi ini dibuat menggunakan HTML, CSS, dan JavaScript tanpa library tambahan, server, maupun database.

## ⚙️ How It Works

FindyBook menggunakan pendekatan text matching dengan metode TF-IDF untuk mencocokkan kata kunci pencarian pengguna dengan informasi buku.

Alur rekomendasi:

1. Pengguna memasukkan deskripsi atau kata kunci buku yang diinginkan.
2. Sistem memproses teks pencarian.
3. Kata kunci dibandingkan dengan judul, genre, dan deskripsi buku.
4. Sistem menghitung skor kecocokan menggunakan TF-IDF.
5. Hasil rekomendasi ditampilkan berdasarkan urutan skor tertinggi.

## 🚀 Getting Started

Tidak diperlukan instalasi tambahan untuk menjalankan aplikasi.

**1. Clone repository**

```bash
git clone https://github.com/USERNAME/findybook.git
```

**2. Masuk ke folder project**

```bash
cd findybook
```

**3. Jalankan aplikasi**

Buka file `index.html` menggunakan browser seperti Google Chrome.

Alternatifnya, kamu bisa menggunakan ekstensi Live Server di Visual Studio Code.

## 📂 Project Structure

```text
findybook/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚠️ Limitations & Future Development

Beberapa pengembangan yang dapat dilakukan ke depannya:

- Menambahkan koleksi buku melalui database atau API.
- Mengimplementasikan stemming untuk meningkatkan pencocokan kata.
- Mengembangkan pencarian berbasis pemahaman makna menggunakan embedding.
- Menambahkan sistem akun pengguna.
- Mengembangkan sinkronisasi buku favorit antarperangkat.

## 👩‍💻 Developer

**Fatimah**

Teknik Informatika  
Universitas Pancasila

---

<p align="center">
  📚 <b>FindyBook</b><br>
  <i>Ceritakan seleramu, temukan bukumu.</i>
</p>
