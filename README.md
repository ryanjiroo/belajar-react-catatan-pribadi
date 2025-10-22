# Aplikasi Catatan Pribadi (React)

Proyek ini adalah aplikasi web "Catatan Pribadi" yang dibuat menggunakan React. Aplikasi ini memungkinkan pengguna untuk membuat, menghapus, mengarsipkan, dan mencari catatan pribadi mereka. Proyek ini dibangun sebagai submission untuk memenuhi kriteria dari kelas "Belajar Membuat Aplikasi Web dengan React" di Dicoding.

## Fitur Utama

Aplikasi ini mencakup semua kriteria utama dan opsional yang disyaratkan:

  * **Menampilkan Catatan:** Menampilkan daftar catatan aktif dan yang diarsipkan.
  * **Tambah Catatan:** Pengguna dapat menambahkan catatan baru melalui form input.
  * **Hapus Catatan:** Pengguna dapat menghapus catatan.
  * **Arsip/Pindahkan Catatan:** Pengguna dapat memindahkan catatan dari daftar aktif ke arsip, dan sebaliknya.
  * **Pencarian Catatan:** Fitur pencarian dinamis berdasarkan judul catatan.
  * **Limit Judul:** Form input memiliki validasi untuk membatasi judul hingga 50 karakter, lengkap dengan sisa karakter.
  * **Conditional Rendering:** Menampilkan pesan "Tidak ada catatan" jika daftar catatan (aktif maupun arsip) kosong.
  * **Komponen Fungsional:** Dibangun sepenuhnya menggunakan *Functional Components* React dengan *Hooks* (useState).
  * **Struktur Komponen:** Kode dipecah menjadi komponen-komponen kecil yang reusable (seperti `NoteHeader`, `NoteInput`, `NoteList`, `NoteItem`).

## Teknologi yang Digunakan

  * **React:** Library utama untuk membangun antarmuka pengguna.
  * **Vite:** *Build tool* modern untuk pengembangan front-end yang cepat.
  * **JavaScript (ES6+):** Bahasa pemrograman yang digunakan.
  * **CSS:** Untuk styling kustom komponen.

## Instalasi dan Setup

Untuk menjalankan proyek ini di lingkungan lokal Anda, ikuti langkah-langkah berikut:

1.  **Clone repository** (atau pastikan Anda memiliki folder proyeknya):

    ```bash
    git clone [URL_REPOSITORY_ANDA]
    cd catatan-pribadi
    ```

2.  **Instal dependencies** yang diperlukan menggunakan npm:

    ```bash
    npm install
    ```

3.  **Jalankan aplikasi** dalam mode development:

    ```bash
    npm run dev
    ```

4.  Buka browser Anda dan navigasi ke `http://localhost:5173` (atau port lain yang ditampilkan di terminal Anda).

## Struktur Folder Komponen

Proyek ini menggunakan struktur folder yang terorganisir untuk memisahkan komponen-komponen UI.

```
src/
|-- components/
|   |-- NoteHeader.js      # Bagian header dan bar pencarian
|   |-- NoteInput.js       # Form untuk menambah catatan baru
|   |-- NoteList.js        # Kontainer untuk me-render daftar NoteItem
|   |-- NoteItem.js        # Komponen pembungkus untuk satu catatan
|   |-- NoteItemContent.js # Bagian konten (judul, tanggal, body)
|   |-- NoteItemAction.js  # Bagian tombol (Hapus, Arsip/Pindah)
|-- data/
|   |-- index.js           # Menyediakan data awal (initial data)
|-- App.jsx                # Komponen utama aplikasi
|-- main.jsx               # Entry point aplikasi
|-- index.css              # File styling global
```
