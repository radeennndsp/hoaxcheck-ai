<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# HoaxCheck AI

HoaxCheck AI adalah platform cerdas berbasis Artificial Intelligence yang dirancang untuk membantu masyarakat mendeteksi dan memverifikasi kebenaran informasi (teks, tautan/URL, maupun gambar). Aplikasi ini memanfaatkan kekuatan **Google Gemini 2.0 Flash** untuk menganalisis konteks dan memberikan kesimpulan (*verdict*) apakah suatu informasi merupakan FAKTA, HOAKS, atau PERLU VERIFIKASI.

## 🌟 Fitur Utama
- **Deteksi Teks**: Salin dan tempel pesan siaran (broadcast) atau artikel untuk dianalisis.
- **Deteksi Tautan (URL)**: Masukkan tautan berita untuk mengecek kredibilitas isinya.
- **Deteksi Gambar**: Unggah tangkapan layar (screenshot) berisi berita atau klaim untuk dianalisis menggunakan teknologi Vision AI.
- **Riwayat Pengecekan**: Pengguna dapat melihat riwayat pengecekan sebelumnya (membutuhkan autentikasi).
- **Trending**: Melihat daftar berita/hoaks yang paling sering dan baru saja dicek oleh pengguna lain.
- **Pesan Balasan Otomatis**: AI menyusun teks edukatif dan sopan yang siap disalin untuk membalas penyebar hoaks (misalnya di grup WhatsApp).

## 💻 Tech Stack
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS 4, React Router DOM, Framer Motion, Lucide React.
- **Backend**: Express.js, TypeScript.
- **AI Engine**: Google GenAI (`gemini-2.0-flash` dengan tools Google Search).
- **Database**: Firebase Firestore (diakses via Firebase Admin SDK).

## 📋 Prasyarat
Sebelum menginstal proyek ini, pastikan Anda telah menginstal/menyiapkan:
1. **Node.js** (versi 18 atau terbaru)
2. **NPM** atau **Yarn**
3. Kunci API **Google Gemini** (dapatkan di Google AI Studio)
4. Proyek **Firebase** dengan Firestore Database aktif
5. Kredensial *Service Account* Firebase (berupa file JSON)

## 🛠️ Langkah Instalasi & Konfigurasi

### 1. Kloning Repositori
```bash
git clone <url-repositori-anda>
cd hoaxcheck-ai
```

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Konfigurasi Environment Variables (Frontend & Backend)
Buat file `.env` di root folder proyek Anda (Anda dapat merujuk pada `.env.example`):
```env
# Konfigurasi Backend & Gemini AI
GEMINI_API_KEY="ISI_DENGAN_API_KEY_GEMINI_ANDA"

# Konfigurasi Firebase Client (Vite/Frontend)
VITE_FIREBASE_API_KEY="ISI_DENGAN_FIREBASE_API_KEY"
VITE_FIREBASE_AUTH_DOMAIN="ISI_DENGAN_FIREBASE_AUTH_DOMAIN"
VITE_FIREBASE_PROJECT_ID="ISI_DENGAN_FIREBASE_PROJECT_ID"
VITE_FIREBASE_STORAGE_BUCKET="ISI_DENGAN_FIREBASE_STORAGE_BUCKET"
VITE_FIREBASE_MESSAGING_SENDER_ID="ISI_DENGAN_FIREBASE_MESSAGING_SENDER_ID"
VITE_FIREBASE_APP_ID="ISI_DENGAN_FIREBASE_APP_ID"

VITE_BACKEND_URL="/api"
```

### 4. Konfigurasi Firebase Admin (Backend)
Unduh file kunci Service Account Firebase Anda (berformat JSON) dari **Project Settings > Service Accounts** di Firebase Console. 
Ubah nama file tersebut menjadi `firebase-applet-config.json` dan letakkan di root proyek (sejajar dengan `package.json`).
File ini sangat penting karena backend Express menggunakannya untuk berinteraksi dengan Firestore!

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini menggunakan Express sebagai server, di mana Vite dijalankan dalam status *middleware mode* jika berjalan pada mode pengembangan. 

### Menjalankan Mode Development
Jalankan perintah berikut pada terminal:
```bash
npm run dev
```
Setelah server siap, Anda akan melihat log `Server running on http://localhost:3000`. 
Buka browser dan akses **`http://localhost:3000`**. 

> **Catatan:** Jika Anda memodifikasi file `server.ts` atau `.env`, Anda harus mematikan (Ctrl+C) dan menjalankan ulang `npm run dev` agar perubahannya aktif.

### Menjalankan Mode Production (Build)
1. Lakukan build frontend menggunakan Vite:
   ```bash
   npm run build
   ```
2. Jalankan server produksi:
   ```bash
   NODE_ENV=production npm run start
   ```
   *Express akan melayani static file dari folder `dist/`.*

## 📂 Struktur Proyek
```text
hoaxcheck-ai/
├── src/                # Kode sumber frontend (React)
│   ├── components/     # Komponen React yang dapat digunakan ulang
│   ├── pages/          # Halaman aplikasi (Home, Check, History, dll)
│   ├── lib/            # Fungsi utilitas & inisialisasi Firebase Client
│   ├── App.tsx         # Routing utama React
│   └── main.tsx        # Titik masuk aplikasi React
├── server.ts           # Server backend (Express.js) & API endpoint
├── package.json        # Pengaturan dependensi & script
├── vite.config.ts      # Konfigurasi Vite
├── .env.example        # Contoh environment variabel
└── firebase-applet-config.json # Kredensial Firebase Admin SDK (WAJIB ADA!)
```

## 📜 API Endpoints (Backend)
- `POST /api/check`: Menerima `type` (text, url, image) dan isi konten, lalu mengembalikan analisis/verdict dari Gemini AI.
- `GET /api/trending`: Mengambil 20 hasil pengecekan terbaru dari Firestore.
- `GET /api/history/:userId`: Mengambil 50 hasil riwayat pengecekan untuk user spesifik.
- `GET /health`: Endpoint untuk memeriksa status (health check) dari backend.

## 👤 Author & Developer

**Raden Dewa Saktia Purnama**
- **Email**: [radeennndsp@gmail.com](mailto:radeennndsp@gmail.com)
- **Instagram**: [@radeennndsp_](https://www.instagram.com/radeennndsp_/)
- **LinkedIn**: [Raden Dewa Saktia Purnama](https://www.linkedin.com/in/radeennndsp)
