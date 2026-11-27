# Praktikum 09 – CRUD Diary App

**Nama:** Fany Ananta Rahma  
**NIM:** 2430511045  
**Kelas:** 5C  
**Mata Kuliah:** Mobile Multi Platform

---

Aplikasi Diary App merupakan aplikasi mobile sederhana yang digunakan untuk menyimpan dan mengelola catatan harian. Aplikasi dibuat menggunakan React Native dan Expo, serta terhubung dengan backend API dan database MySQL.

## Tujuan

- Mempelajari pengembangan aplikasi mobile menggunakan React Native dan Expo.
- Menghubungkan aplikasi mobile dengan backend API.
- Mengimplementasikan CRUD (Create, Read, Update, Delete).
- Mengelola state aplikasi menggunakan Redux Toolkit.
- Mengintegrasikan backend dengan database MySQL.

## Teknologi yang Digunakan

- React Native
- Expo
- TypeScript
- Redux Toolkit
- Node.js
- Express.js
- MySQL

## Fitur Aplikasi

- **Create:** Menambahkan catatan diary baru.
- **Read:** Menampilkan daftar catatan diary.
- **Update:** Mengubah catatan diary yang sudah tersimpan.
- **Delete:** Menghapus catatan diary.
- **Database:** Menyimpan data diary ke MySQL melalui backend API.

## Struktur Project

```text
mobile-programming/
├── diary-app9/        # Aplikasi mobile React Native
│   ├── app/
│   ├── components/
│   └── src/
│
├── diary-api/         # Backend API Express.js
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── routes/
│       └── server.js
│
└── README.md
```

## Database

Aplikasi menggunakan MySQL dengan database `diary_app` dan tabel `diaries` untuk menyimpan catatan harian.

## Pengujian

Fitur CRUD telah diuji dan berhasil dijalankan:

- Menambahkan data diary.
- Menampilkan data diary.
- Mengubah data diary.
- Menghapus data diary.

Perubahan data berhasil terhubung dengan database MySQL.

## Repository

GitHub: https://github.com/fanyananta-ui/praktikum-09-crud-diary-app
