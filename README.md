# Cafe Journey

Website jurnal perjalanan kuliner yang berfokus pada eksplorasi cafe dan dessert di Yogyakarta.

![Cafe Journey](https://images.unsplash.com/photo-1554118811-1e0d58220f8d?w=800)

## Fitur

- **Home** — Hero section, statistik, featured cafe & dessert
- **Daftar Cafe** — Search, filter lokasi/rating/budget/kategori
- **Detail Cafe** — Info lengkap, galeri, menu, review pribadi
- **Dessert Collection** — Semua dessert dengan filter kategori
- **AI Rekomendasi** — Rekomendasi cafe berbasis OpenAI
- **Admin Dashboard** — CRUD cafe, dessert, review, menu
- **Dark Mode** — Toggle tema gelap/terang
- **Responsive** — Mobile & desktop friendly

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | React, Vite, Tailwind CSS, React Router |
| Backend | Node.js, Express.js |
| Database | Supabase (PostgreSQL) |
| AI | OpenAI API (gpt-4o-mini) |
| Deployment | Vercel |

## Struktur Folder

```
cafe-journey/
├── frontend/                 # React + Vite app
│   ├── public/
│   ├── src/
│   │   ├── components/       # UI components
│   │   ├── context/          # Theme context (dark mode)
│   │   ├── pages/            # Halaman website
│   │   ├── services/         # API client
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/                  # Express API
│   └── src/
│       ├── config/           # Supabase config
│       ├── middleware/       # Auth & error handling
│       ├── routes/           # API endpoints
│       └── index.js
├── api/                      # Vercel serverless entry
│   └── index.js
├── supabase/
│   ├── schema.sql            # Database schema
│   └── seed.sql              # Dummy data (15 cafe, 30 dessert, 15 review)
├── vercel.json               # Vercel deployment config
├── .env.example              # Environment variables template
└── README.md
```

## Setup Database (Supabase)

1. Buat project baru di [supabase.com](https://supabase.com)
2. Buka **SQL Editor**
3. Jalankan `supabase/schema.sql` untuk membuat tabel
4. Jalankan `supabase/seed.sql` untuk mengisi data dummy
5. Salin **Project URL** dan **API Keys** dari Settings → API

## Menjalankan Secara Lokal

### Prasyarat

- Node.js v18+
- npm v9+
- Akun Supabase (gratis)
- OpenAI API Key (untuk fitur AI)

### Langkah-langkah

```bash
# 1. Clone / masuk ke folder project
cd cafe-journey

# 2. Install dependencies
cd frontend && npm install
cd ../backend && npm install

# 3. Setup environment variables
cp .env.example backend/.env
cp frontend/.env.example frontend/.env

# 4. Edit backend/.env — isi credentials Supabase, OpenAI, dan admin password
# 5. Edit frontend/.env — pastikan VITE_API_URL=http://localhost:3001/api

# 6. Jalankan backend (terminal 1)
cd backend
npm run dev
# → http://localhost:3001

# 7. Jalankan frontend (terminal 2)
cd frontend
npm run dev
# → http://localhost:5173
```

### Atau jalankan keduanya sekaligus (dari root):

```bash
npm install          # install concurrently
npm run install:all  # install frontend + backend deps
npm run dev          # jalankan frontend & backend bersamaan
```

### Verifikasi

- Buka http://localhost:5173 — homepage harus tampil
- Buka http://localhost:3001/api/health — harus return `{ "status": "ok" }`
- Login admin di `/admin` dengan password dari `ADMIN_PASSWORD`

## Environment Variables

| Variable | Lokasi | Deskripsi |
|----------|--------|-----------|
| `SUPABASE_URL` | backend | URL project Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | backend | Service role key (untuk write) |
| `OPENAI_API_KEY` | backend | API key OpenAI |
| `ADMIN_PASSWORD` | backend | Password login admin |
| `PORT` | backend | Port server (default: 3001) |
| `FRONTEND_URL` | backend | URL frontend untuk CORS |
| `VITE_API_URL` | frontend | URL backend API |

## API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/health` | Health check |
| GET | `/api/stats` | Statistik homepage |
| GET | `/api/cafes` | List cafe (dengan filter) |
| GET | `/api/cafes/:id` | Detail cafe |
| POST | `/api/cafes` | Tambah cafe (admin) |
| PUT | `/api/cafes/:id` | Edit cafe (admin) |
| DELETE | `/api/cafes/:id` | Hapus cafe (admin) |
| GET | `/api/desserts` | List dessert |
| POST | `/api/desserts` | Tambah dessert (admin) |
| GET | `/api/reviews` | List review |
| POST | `/api/ai/recommend` | AI rekomendasi cafe |
| POST | `/api/auth/login` | Admin login |

## Deployment ke Vercel

### 1. Push ke GitHub

```bash
git init
git add .
git commit -m "Initial commit: Cafe Journey full-stack app"
git remote add origin https://github.com/username/cafe-journey.git
git push -u origin main
```

### 2. Import ke Vercel

1. Buka [vercel.com](https://vercel.com) → **Add New Project**
2. Import repository GitHub
3. Konfigurasi build:
   - **Framework Preset**: Other
   - **Build Command**: `npm run vercel-build`
   - **Output Directory**: `frontend/dist`
   - **Install Command**: `npm run install:all`

### 3. Set Environment Variables di Vercel

Di Vercel Dashboard → Settings → Environment Variables, tambahkan:

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
OPENAI_API_KEY=sk-your-openai-api-key
ADMIN_PASSWORD=your-secure-admin-password
VITE_API_URL=https://your-app.vercel.app/api
FRONTEND_URL=https://your-app.vercel.app
NODE_ENV=production
```

> **Penting**: `VITE_API_URL` harus di-set sebelum build agar frontend mengarah ke API production.

### 4. Deploy

Klik **Deploy**. Vercel akan:
- Build frontend React ke `frontend/dist`
- Deploy backend Express sebagai serverless function di `/api`

### 5. Verifikasi Deployment

- Buka URL Vercel → homepage tampil
- Test `/api/health` → return status ok
- Test fitur AI rekomendasi
- Login admin dashboard

## Data Dummy

Project sudah menyertakan seed data:

- **15 cafe** di berbagai lokasi Yogyakarta
- **30 dessert** (Cheesecake, Donut, Croissant, Pastry, Ice Cream, Gelato, Cookies)
- **15 review** pribadi dengan pros & cons
- **15 menu** yang pernah dicoba
- **15 foto galeri** (cafe & makanan)

## Warna & Desain

| Warna | Hex | Penggunaan |
|-------|-----|------------|
| Pastel Pink | `#F8D7E8` | Background, accent |
| Soft Pink | `#FADADD` | Secondary background |
| Cream White | `#FFF8F8` | Base background |
| Beige | `#F8EFEA` | Card accent |
| Rose | `#D4849A` | Primary button, text |

## Lisensi

Project ini dibuat untuk keperluan edukasi mahasiswa.
