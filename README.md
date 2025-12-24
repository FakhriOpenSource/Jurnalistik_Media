# School Journalism Website

Website modern untuk ekskul Jurnalistik sekolah, dibangun dengan Next.js, Tailwind CSS, dan MongoDB.

## 🚀 Cara Menjalankan Project

Karena keterbatasan environment saat pembuatan, Anda perlu melakukan langkah berikut di komputer Anda:

1.  **Install Dependencies**
    Buka terminal di folder project ini dan jalankan:
    ```bash
    npm install
    # atau
    yarn install
    ```

2.  **Setup Database**
    - Pastikan Anda memiliki MongoDB yang berjalan (lokal atau cloud seperti MongoDB Atlas).
    - Buat file `.env.local` (copy dari `.env.example`) dan isi connection string Anda:
      ```
      MONGODB_URI=mongodb://localhost:27017/school-journalism
      ```

3.  **Isi Data Awal (Seeding)**
    Jalankan script ini untuk mengisi database dengan data contoh (dummy data):
    ```bash
    npm run seed
    ```

4.  **Jalankan Server Development**
    ```bash
    npm run dev
    ```
    Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 📂 Struktur Project

- `src/app`: Halaman-halaman website (App Router).
- `src/components`: Komponen UI (Navbar, Hero, dll).
- `src/lib`: Konfigurasi database dll.
- `src/models`: Schema database Mongoose.
- `src/scripts`: Script untuk seeding data.

## 🛠 Teknologi

- **Frontend**: Next.js 14, Tailwind CSS, Framer Motion, Lucide React.
- **Backend**: Next.js API Routes, Mongoose (MongoDB).
- **Font**: Google Fonts (Outfit).
