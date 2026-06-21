# 🗞️ Jurnal SMADA – Portal Jurnalistik SMA Negeri 2 Pekalongan

> Portal berita, galeri, dan profil anggota ekstrakurikuler jurnalistik SMAN 2 Pekalongan.

---

## ✅ Tech Stack

| Layer        | Teknologi                                      |
|-------------|-----------------------------------------------|
| Framework   | Next.js 15 (App Router)                        |
| Language    | TypeScript                                     |
| Styling     | TailwindCSS                                    |
| Animation   | Framer Motion                                  |
| Forms       | React Hook Form                                |
| ORM         | Prisma                                         |
| Database    | SQLite (dev) → PostgreSQL (prod)               |
| Auth        | NextAuth / Auth.js v5                          |
| Upload      | Local (dev) / Cloudinary / Vercel Blob (prod)  |
| Icons       | Lucide React                                   |
| Toast       | Sonner                                         |
| Editor      | React Quill (WYSIWYG)                          |

---

## 📁 Struktur Folder

```
jurnal-smada/
├── prisma/
│   ├── schema.prisma          # Skema database
│   └── seed.ts                # Data awal (admin user, sample data)
├── public/
│   └── uploads/               # File upload lokal (dev only)
├── src/
│   ├── app/
│   │   ├── (public)/          # Halaman publik (Navbar + Footer)
│   │   │   ├── page.tsx       # Beranda
│   │   │   ├── berita/        # Daftar & detail artikel
│   │   │   ├── galeri/        # Galeri foto & video
│   │   │   ├── tentang/       # Tentang jurnalistik
│   │   │   ├── organisasi/    # Struktur organisasi
│   │   │   └── anggota/       # Profil anggota + modal
│   │   ├── (admin)/
│   │   │   └── dashboard/     # Panel admin (protected)
│   │   │       ├── page.tsx   # Dashboard utama
│   │   │       ├── artikel/   # CRUD artikel
│   │   │       ├── galeri/    # Upload & kelola media
│   │   │       ├── anggota/   # CRUD profil anggota
│   │   │       ├── divisi/    # Kelola divisi
│   │   │       └── pengaturan/# Pengaturan situs & pengumuman
│   │   ├── smada-admin/       # Halaman login TERSEMBUNYI
│   │   ├── api/               # API Routes
│   │   │   ├── auth/          # NextAuth handler
│   │   │   ├── articles/      # CRUD artikel
│   │   │   ├── gallery/       # CRUD galeri
│   │   │   ├── members/       # CRUD anggota
│   │   │   ├── divisions/     # CRUD divisi
│   │   │   ├── announcements/ # Pengumuman banner
│   │   │   ├── settings/      # Pengaturan situs
│   │   │   ├── stats/         # Statistik portal
│   │   │   └── upload/        # Upload file
│   │   ├── layout.tsx         # Root layout (fonts, providers)
│   │   └── globals.css        # Global styles + Tailwind
│   ├── auth.ts                # NextAuth config
│   ├── middleware.ts           # Route protection
│   ├── components/
│   │   ├── providers.tsx      # ThemeProvider, SessionProvider
│   │   ├── public/            # Komponen halaman publik
│   │   │   ├── navbar.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── hero-section.tsx
│   │   │   ├── article-card.tsx
│   │   │   ├── latest-articles.tsx
│   │   │   ├── popular-articles.tsx
│   │   │   ├── gallery-preview.tsx
│   │   │   ├── announcement-banner.tsx
│   │   │   └── stats-section.tsx
│   │   ├── admin/             # Komponen panel admin
│   │   │   ├── article-editor.tsx
│   │   │   ├── member-form.tsx
│   │   │   └── confirm-modal.tsx
│   │   └── ui/                # Shared UI components
│   │       ├── skeleton.tsx
│   │       ├── back-to-top.tsx
│   │       └── reading-progress.tsx
│   ├── lib/
│   │   ├── prisma.ts          # Prisma client singleton
│   │   ├── upload.ts          # File upload handler
│   │   └── utils.ts           # Helper functions
│   └── types/
│       └── next-auth.d.ts     # Type augmentation
├── .env.local                 # Environment variables (dev)
├── .env.example               # Template env
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
└── package.json
```

---

## 🚀 Setup Lokal (Development)

### 1. Clone / Buka Project di VS Code

```bash
# Buka folder project di VS Code
code jurnal-smada
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment

Copy file `.env.example` menjadi `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="buat-secret-minimal-32-karakter-acak"
NEXTAUTH_URL="http://localhost:3000"
ADMIN_EMAIL="jurnalsmada99@gmail.com"
ADMIN_PASSWORD="password_kuat_kamu"
STORAGE_TYPE="local"
```

### 4. Setup Database

```bash
# Push skema ke database SQLite
npm run db:push

# Isi data awal (admin user, divisi, contoh artikel)
npm run db:seed
```

### 5. Jalankan Dev Server

```bash
npm run dev
```

Buka browser: **http://localhost:3000**

---

## 🔐 Akses Admin

### URL Tersembunyi
Langsung ke: **http://localhost:3000/smada-admin**

### Shortcut Keyboard
Di halaman mana pun tekan: **Ctrl + Shift + J**

### Klik Logo 5x
Klik logo "Jurnal SMADA" di navbar 5 kali berturut-turut dalam 3 detik.

### Default Login (sesuai .env.local)
```
Email:    jurnalsmada99@gmail.com
Password: JURNALSMADA21_
```

> ⚠️ **Ganti password sebelum deploy ke production!**

---

## 🗄️ Database GUI (Opsional)

```bash
npm run db:studio
```

Buka **http://localhost:5555** untuk melihat & edit data langsung.

---

## ☁️ Deploy ke Vercel (GRATIS)

### Langkah 1 – Persiapkan Database PostgreSQL Gratis

Pilih salah satu:

**Opsi A: Neon (Rekomendasi)**
1. Daftar di https://neon.tech (gratis, tidak butuh kartu kredit)
2. Buat project baru
3. Copy **Connection String** format:
   ```
   postgresql://user:password@host/dbname?sslmode=require
   ```

**Opsi B: Supabase**
1. Daftar di https://supabase.com
2. Buat project baru
3. Settings → Database → URI

### Langkah 2 – Ubah Prisma ke PostgreSQL

Edit `prisma/schema.prisma`, ganti:
```prisma
datasource db {
  provider = "postgresql"    # ← ubah dari "sqlite"
  url      = env("DATABASE_URL")
}
```

### Langkah 3 – Push ke GitHub

```bash
git init
git add .
git commit -m "feat: initial commit Jurnal SMADA"
git branch -M main
git remote add origin https://github.com/username/jurnal-smada.git
git push -u origin main
```

### Langkah 4 – Deploy di Vercel

1. Buka https://vercel.com → **New Project**
2. Import repo GitHub kamu
3. **Framework**: Next.js (auto-detect)
4. Masuk ke **Environment Variables**, tambahkan:

| Key | Value |
|-----|-------|
| `DATABASE_URL` | postgresql://... (dari Neon/Supabase) |
| `NEXTAUTH_SECRET` | hasil `openssl rand -base64 32` |
| `NEXTAUTH_URL` | https://nama-project.vercel.app |
| `ADMIN_EMAIL` | email admin kamu |
| `ADMIN_PASSWORD` | password kuat |
| `STORAGE_TYPE` | `local` (atau `cloudinary` / `vercel-blob`) |

5. Klik **Deploy**

### Langkah 5 – Seed Database Production

Setelah deploy berhasil, jalankan seed via Vercel CLI:

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Jalankan seed di environment production
vercel env pull .env.production.local
DATABASE_URL="postgresql://..." npm run db:seed
```

Atau gunakan Neon/Supabase dashboard untuk jalankan SQL seed manual.

---

## 📸 Setup Storage File (Upload)

### Opsi A: Cloudinary (Gratis 25GB)

1. Daftar di https://cloudinary.com
2. Copy Cloud Name, API Key, API Secret dari dashboard
3. Tambah ke `.env.local`:
   ```env
   STORAGE_TYPE="cloudinary"
   CLOUDINARY_CLOUD_NAME="xxx"
   CLOUDINARY_API_KEY="xxx"
   CLOUDINARY_API_SECRET="xxx"
   ```
4. Install package:
   ```bash
   npm install cloudinary
   ```

### Opsi B: Vercel Blob (Gratis 1GB)

1. Di Vercel dashboard → Storage → Create → Blob
2. Copy token
3. Tambah ke env:
   ```env
   STORAGE_TYPE="vercel-blob"
   BLOB_READ_WRITE_TOKEN="vercel_blob_..."
   ```
4. Install:
   ```bash
   npm install @vercel/blob
   ```

---

## 🌐 Fitur Halaman Publik

| Halaman | URL | Deskripsi |
|---------|-----|-----------|
| Beranda | `/` | Hero, berita terbaru, populer, galeri, statistik |
| Berita | `/berita` | Daftar artikel dengan filter & pencarian real-time |
| Detail Artikel | `/berita/[slug]` | Reading progress bar, artikel terkait |
| Galeri | `/galeri` | Grid foto + video + lightbox |
| Tentang | `/tentang` | Visi, misi, program, nilai |
| Organisasi | `/organisasi` | Struktur org berjenjang |
| Anggota | `/anggota` | Grid profil + modal detail |

## 🔧 Fitur Admin

| Halaman | URL | Deskripsi |
|---------|-----|-----------|
| Login | `/smada-admin` | Halaman login tersembunyi |
| Dashboard | `/dashboard` | Statistik & aktivitas terbaru |
| Artikel | `/dashboard/artikel` | CRUD + toggle publish/draft |
| Editor | `/dashboard/artikel/baru` | WYSIWYG editor dengan upload thumbnail |
| Galeri | `/dashboard/galeri` | Drag & drop upload foto/video |
| Anggota | `/dashboard/anggota` | CRUD profil + upload foto |
| Divisi | `/dashboard/divisi` | Kelola divisi |
| Pengaturan | `/dashboard/pengaturan` | Info situs + pengumuman banner |

---

## 🎨 Fitur UX

- ✅ Dark mode toggle
- ✅ Reading progress bar (artikel)
- ✅ Skeleton loading
- ✅ Back to top button
- ✅ Real-time search
- ✅ Pagination
- ✅ Lightbox galeri
- ✅ Modal profil anggota
- ✅ Announcement scrolling banner
- ✅ Animasi halus (Framer Motion)
- ✅ Responsive (mobile-first)
- ✅ Glassmorphism navbar
- ✅ Confirm modal sebelum hapus
- ✅ Toast notification
- ✅ Protected routes (middleware)
- ✅ Admin login tersembunyi (3 cara akses)

---

## 🔑 Environment Variables Lengkap

```env
# WAJIB
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="min-32-karakter-random"
NEXTAUTH_URL="http://localhost:3000"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="strong_password"

# Storage (pilih salah satu)
STORAGE_TYPE="local"           # dev
# STORAGE_TYPE="cloudinary"    # prod opsi 1
# STORAGE_TYPE="vercel-blob"   # prod opsi 2

# Cloudinary (jika STORAGE_TYPE=cloudinary)
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""

# Vercel Blob (jika STORAGE_TYPE=vercel-blob)
BLOB_READ_WRITE_TOKEN=""
```

---

## 🛠️ Scripts

```bash
npm run dev          # Jalankan development server
npm run build        # Build production
npm run start        # Jalankan production server
npm run db:push      # Sync schema ke database
npm run db:seed      # Isi data awal
npm run db:studio    # Buka Prisma Studio (GUI database)
npm run lint         # Cek linting
```

---

## 🤝 Kontribusi & Kustomisasi

- Untuk menambah kategori artikel: edit array `CATEGORIES` di `src/app/(public)/berita/page.tsx`
- Untuk menambah posisi anggota: edit array `POSITIONS` di `src/components/admin/member-form.tsx`
- Untuk mengubah warna tema: edit `tailwind.config.ts` bagian `colors.brand`
- Untuk menambah halaman baru: buat file di `src/app/(public)/[nama]/page.tsx`

---

Dibuat dengan ❤️ untuk Ekstrakurikuler Jurnalistik SMA Negeri 2 Pekalongan
