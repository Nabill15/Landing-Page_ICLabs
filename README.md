# IC Labs FIKOM UMI Landing Page

![Logo IC Labs](assets/images/iclabs.png)

Landing page responsif untuk **IC Labs Fakultas Ilmu Komputer Universitas Muslim Indonesia**. Website ini menampilkan profil laboratorium, fasilitas, layanan, informasi kunjungan, dan kontak dalam satu halaman yang modern, ringan, serta mudah digunakan.

Project dibangun menggunakan **HTML5, CSS3, dan JavaScript murni** tanpa framework atau library tambahan.

## Fitur Utama

- Desain responsif untuk desktop, tablet, dan perangkat seluler.
- Navigasi satu halaman dengan efek smooth scrolling.
- Header sticky yang berubah saat halaman digulir.
- Penanda menu aktif berdasarkan posisi section.
- Menu navigasi mobile dengan tombol hamburger.
- Section profil, fasilitas, layanan, kunjungan, dan kontak.
- Statistik singkat IC Labs pada bagian hero.
- Tombol ajakan bertindak untuk eksplorasi laboratorium dan kunjungan.
- Tahun hak cipta diperbarui otomatis dengan JavaScript.
- Struktur HTML semantik dan atribut ARIA untuk meningkatkan aksesibilitas.
- Dukungan keyboard melalui skip link dan focus state.
- Dukungan `prefers-reduced-motion` untuk pengguna yang membatasi animasi.
- Tidak memerlukan instalasi package atau proses build.

## Teknologi

| Teknologi | Fungsi |
|---|---|
| HTML5 | Menyusun struktur dan konten halaman |
| CSS3 | Mengatur tampilan, layout, animasi, dan responsivitas |
| JavaScript | Mengelola menu mobile, header, navigasi aktif, dan tahun otomatis |

## Struktur Folder

```text
Ws Web/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── iclabs.png
    │   └── logo-fikom.png
    └── js/
        └── script.js
```

## Cara Menjalankan Project

### 1. Menjalankan langsung melalui browser

Buka file berikut:

```text
index.html
```

Website dapat berjalan tanpa server karena seluruh file bersifat statis.

### 2. Menjalankan dengan Live Server

Untuk pengalaman pengembangan yang lebih nyaman:

1. Buka folder project menggunakan Visual Studio Code.
2. Instal ekstensi **Live Server**.
3. Klik kanan pada `index.html`.
4. Pilih **Open with Live Server**.

### 3. Menjalankan dengan Python HTTP Server

Pastikan Python sudah terpasang, lalu jalankan perintah berikut dari folder project:

```bash
python3 -m http.server 8000
```

Buka alamat berikut pada browser:

```text
http://localhost:8000
```

## Bagian Halaman

| Section | ID | Isi |
|---|---|---|
| Beranda | `#beranda` | Hero, deskripsi, tombol utama, dan statistik |
| Tentang | `#tentang` | Profil dan tujuan IC Labs |
| Fasilitas | `#fasilitas` | Informasi fasilitas laboratorium |
| Layanan | `#layanan` | Praktikum, peminjaman ruang, bantuan teknis, dan workshop |
| Kunjungan | `#kunjungan` | Ajakan untuk menghubungi pengelola |
| Kontak | `#kontak` | Lokasi, email, dan jam operasional |

## Responsivitas

Tampilan menyesuaikan ukuran layar melalui beberapa breakpoint utama:

- Maksimal `1050px` untuk penyesuaian layout hero.
- Maksimal `900px` untuk navigasi mobile dan layout satu kolom.
- Maksimal `680px` untuk kartu, tombol, dan footer pada layar kecil.
- Maksimal `420px` untuk optimasi tambahan pada perangkat seluler.

## Kustomisasi

### Mengubah warna utama

Buka file:

```text
assets/css/style.css
```

Ubah variabel warna pada bagian `:root`:

```css
:root {
  --primary: #51a8b1;
  --primary-dark: #2f7f89;
  --primary-deep: #1c6069;
  --yellow: #fbba13;
}
```

### Mengubah konten

Edit teks, judul, statistik, fasilitas, layanan, dan informasi kontak melalui:

```text
index.html
```

### Mengganti logo atau gambar

Simpan gambar baru di folder:

```text
assets/images/
```

Kemudian sesuaikan nilai atribut `src` pada elemen `<img>` di `index.html`.

### Mengubah perilaku navigasi

Fungsi menu mobile, efek header, menu aktif, dan tahun otomatis berada di:

```text
assets/js/script.js
```

## Aksesibilitas

Project menerapkan beberapa praktik aksesibilitas dasar:

- HTML semantik seperti `header`, `nav`, `main`, `section`, `article`, `address`, dan `footer`.
- `aria-label`, `aria-labelledby`, `aria-expanded`, dan `aria-current`.
- Tautan **Lewati ke konten utama** untuk pengguna keyboard.
- Teks alternatif pada gambar.
- Focus state yang terlihat.
- Pengurangan animasi berdasarkan preferensi perangkat pengguna.

## Pengembangan Lanjutan

Beberapa fitur yang dapat ditambahkan:

- Formulir peminjaman atau reservasi laboratorium.
- Integrasi WhatsApp dan Google Maps.
- Halaman detail fasilitas dan program kegiatan.
- Galeri dokumentasi kegiatan.
- Sistem pengelolaan jadwal laboratorium.
- Backend atau CMS untuk memperbarui konten secara dinamis.
- Optimasi Open Graph untuk tampilan saat tautan dibagikan.
- Deployment melalui GitHub Pages, Netlify, atau Vercel.

## Catatan

Informasi email, jam operasional, statistik, fasilitas, dan layanan pada halaman dapat disesuaikan dengan data resmi IC Labs FIKOM UMI sebelum website dipublikasikan.

## Lisensi

Belum ada lisensi yang ditetapkan pada project ini. Tambahkan file `LICENSE` apabila project akan didistribusikan atau digunakan secara terbuka.
