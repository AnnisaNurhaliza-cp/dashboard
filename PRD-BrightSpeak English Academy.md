# Product Requirements Document (PRD)
# Landing Page — English Lingua Academy

---

| Atribut        | Detail                                      |
|----------------|---------------------------------------------|
| **Versi**      | v1.0.0                                      |
| **Status**     | Draft                                       |
| **Dibuat**     | Mei 2026                                    |
| **Teknologi**  | React · Laravel · MySQL · WhatsApp API      |
| **Platform**   | Web (Desktop & Mobile Responsive)           |

---

## Daftar Isi

1. [Overview](#1-overview)
2. [Requirements](#2-requirements)
3. [Core Features](#3-core-features)
4. [User Flow](#4-user-flow)
5. [Architecture](#5-architecture)
6. [Sequence Diagram](#6-sequence-diagram)
7. [Database Schema](#7-database-schema)
8. [Tech Stack](#8-tech-stack)

---

## 1. Overview

### Latar Belakang

**English Lingua Academy** adalah landing page profesional untuk lembaga kursus Bahasa Inggris yang berfungsi sebagai wajah digital lembaga. Website ini dirancang dengan nuansa edukatif, ramah, dan terpercaya menggunakan kombinasi warna biru, putih, dan aksen kuning agar terlihat fresh dan menarik.

> **Catatan Nama:** "English Lingua Academy" diusulkan sebagai pengganti "English Course Center" karena terdengar lebih premium, internasional, dan mudah diingat. Alternatif lain: **BrightSpeak English**, **LinguaNest Academy**.

### Tujuan Produk

- Menarik calon siswa baru melalui tampilan modern dan informatif
- Memudahkan proses pendaftaran secara online tanpa perlu datang langsung
- Membangun kepercayaan melalui testimoni, profil tutor, dan dokumentasi kegiatan
- Menyederhanakan komunikasi antara admin dan calon siswa via WhatsApp
- Meningkatkan konversi pendaftar melalui UI/UX yang intuitif

### Gambaran Sistem

```
[Calon Siswa] ──akses──► [Landing Page]
                                │
                    ┌───────────┼───────────┐
                    ▼           ▼           ▼
             [Form Daftar] [Program]  [Testimoni]
                    │
                    ▼
             [Backend API]
                    │
              ┌─────┴─────┐
              ▼           ▼
          [Database] [WhatsApp Notif]
                              │
                              ▼
                       [Admin Dashboard]
                              │
                              ▼
                  [Admin hubungi Calon Siswa]
```

### Target Pengguna

| Segmen | Deskripsi |
|--------|-----------|
| **Calon Siswa Kids** | Orang tua yang mencari kursus untuk anak usia 5–12 tahun |
| **Calon Siswa Dewasa** | Pelajar/profesional usia 13+ yang ingin meningkatkan kemampuan Bahasa Inggris |
| **Admin Lembaga** | Staff yang mengelola data pendaftaran dan menghubungi calon siswa |

---

## 2. Requirements

### 2.1 Functional Requirements

| ID | Kebutuhan Fungsional | Prioritas | Keterangan |
|----|---------------------|-----------|------------|
| FR-01 | Tampilkan Hero Section dengan CTA | **Must Have** | Headline, subheadline, 2 tombol CTA, ilustrasi |
| FR-02 | Tampilkan informasi tentang lembaga | **Must Have** | Deskripsi, visi, 4 keunggulan |
| FR-03 | Tampilkan card program kelas | **Must Have** | Kids (L1-L3) dan Dewasa (L4-L6) |
| FR-04 | Form pendaftaran dengan validasi | **Must Have** | 6 field wajib + validasi real-time |
| FR-05 | Integrasi WhatsApp (floating button) | **Must Have** | Deep link WA di pojok kanan bawah |
| FR-06 | Data form tersimpan ke database | **Must Have** | INSERT ke tabel `registrations` |
| FR-07 | Admin panel untuk lihat pendaftar | **Must Have** | Tabel data + tombol buka WA |
| FR-08 | Responsive design | **Must Have** | Mobile, tablet, desktop |
| FR-09 | Gallery foto kegiatan + lightbox | **Should Have** | Grid masonry, hover effect |
| FR-10 | Jadwal kelas (tabel/card) | **Should Have** | Hari, jam, level, mode |
| FR-11 | Profil tutor dengan card | **Should Have** | Foto, nama, spesialisasi, pengalaman |
| FR-12 | Testimoni slider/carousel | **Should Have** | Foto, nama, rating bintang |
| FR-13 | Google Maps embed di footer | **Should Have** | Lokasi lembaga |
| FR-14 | SEO meta tags | **Should Have** | Title, description, OG tags |
| FR-15 | Animasi scroll & smooth scrolling | **Nice to Have** | Intersection Observer API |
| FR-16 | Loading screen | **Nice to Have** | Spinner/skeleton loading |
| FR-17 | Dark mode | **Nice to Have** | Toggle tema |

### 2.2 Non-Functional Requirements

| ID | Kebutuhan | Target |
|----|-----------|--------|
| NFR-01 | **Performa** | Halaman utama load < 3 detik pada koneksi 4G |
| NFR-02 | **Aksesibilitas** | WCAG 2.1 level AA (contrast ratio, alt text) |
| NFR-03 | **Skalabilitas** | Minimal 100 concurrent users |
| NFR-04 | **Keamanan** | HTTPS, input sanitization, CSRF protection |
| NFR-05 | **Kompatibilitas** | Chrome, Firefox, Safari, Edge (versi 2 terakhir) |
| NFR-06 | **SEO** | Google PageSpeed score ≥ 80 (mobile & desktop) |
| NFR-07 | **Uptime** | 99.5% availability |

---

## 3. Core Features

### F-01: Hero Section

**Deskripsi:** Bagian pertama yang dilihat pengunjung. Dirancang untuk membuat kesan pertama yang kuat.

**Komponen:**
- Headline utama: *"Belajar Bahasa Inggris Lebih Mudah & Menyenangkan"*
- Subheadline: Deskripsi singkat kualitas pembelajaran (1–2 kalimat)
- Tombol CTA primer: **"Daftar Sekarang"** → scroll ke section form
- Tombol CTA sekunder: **"Tanya Admin via WhatsApp"** → deep link WA
- Ilustrasi: SVG/Gambar siswa belajar atau suasana kelas modern
- Animasi: fade-in + slide-up saat halaman pertama dibuka

**Acceptance Criteria:**
- [ ] Headline tampil dalam 1 detik setelah halaman dibuka
- [ ] Tombol "Daftar Sekarang" melakukan smooth scroll ke form
- [ ] Tombol WA membuka aplikasi WhatsApp dengan pesan pre-filled
- [ ] Hero section tampil proporsional di mobile (portrait & landscape)

---

### F-02: Tentang Lembaga

**Deskripsi:** Memperkenalkan identitas dan keunggulan lembaga kepada calon siswa.

**Komponen:**
- Foto atau ilustrasi lembaga (kiri)
- Paragraf deskripsi singkat (kanan)
- 4 card keunggulan dengan ikon:
  1. 🏆 Tutor Berpengalaman
  2. 📚 Materi Interaktif
  3. 💻 Kelas Offline & Online
  4. 🎓 Sertifikat Pembelajaran

---

### F-03: Program Kelas

**Deskripsi:** Menampilkan semua program kelas dalam format card modern yang informatif.

**Struktur Program:**

```
Kelas Kids
├── Level 1 — Beginner Kids
│   ├── Fokus: Vocabulary dasar, fun learning
│   ├── Durasi: 3 bulan (12 pertemuan)
│   ├── Harga: Rp 500.000/bulan
│   └── Jadwal: Senin & Rabu / Selasa & Kamis
├── Level 2 — Elementary Kids
│   ├── Fokus: Speaking dasar, listening
│   ├── Durasi: 3 bulan
│   └── Harga: Rp 550.000/bulan
└── Level 3 — Intermediate Kids
    ├── Fokus: Reading, writing dasar
    ├── Durasi: 3 bulan
    └── Harga: Rp 600.000/bulan

Kelas Dewasa
├── Level 4 — Beginner Adult
│   ├── Fokus: Grammar dasar, vocabulary
│   ├── Durasi: 3 bulan
│   └── Harga: Rp 600.000/bulan
├── Level 5 — Intermediate Adult
│   ├── Fokus: Speaking, TOEFL basic
│   ├── Durasi: 3 bulan
│   └── Harga: Rp 700.000/bulan
└── Level 6 — Advanced Adult
    ├── Fokus: Conversation fluency, TOEFL
    ├── Durasi: 3 bulan
    └── Harga: Rp 800.000/bulan
```

**Elemen Card:**
- Badge level (L1–L6)
- Nama program
- Tag kategori (Kids / Dewasa)
- List fokus pembelajaran
- Durasi dan harga
- Mode belajar (Online / Offline / Hybrid)
- Tombol **"Pilih Kelas"** → auto-fill form pendaftaran

---

### F-04: Gallery Foto Kegiatan

**Deskripsi:** Menampilkan dokumentasi kegiatan belajar mengajar secara visual.

**Spesifikasi:**
- Layout: Grid masonry (3 kolom desktop, 2 kolom tablet, 1 kolom mobile)
- Konten foto: Kelas offline, kelas online, presentasi siswa, kegiatan fun learning
- Hover effect: overlay dengan ikon zoom
- Klik foto: Lightbox preview dengan navigasi prev/next
- Lazy loading untuk performa optimal

---

### F-05: Jadwal Kelas

**Deskripsi:** Informasi jadwal lengkap dalam format yang mudah dibaca.

**Format Tampilan (Card/Tabel):**

| Hari | Jam | Level | Mode |
|------|-----|-------|------|
| Senin & Rabu | 08:00–09:30 | L1 Kids | Offline |
| Senin & Rabu | 10:00–11:30 | L2 Kids | Offline |
| Selasa & Kamis | 14:00–15:30 | L3 Kids | Hybrid |
| Selasa & Kamis | 16:00–17:30 | L4 Dewasa | Online |
| Sabtu | 09:00–11:00 | L5 Dewasa | Offline |
| Sabtu | 13:00–15:00 | L6 Dewasa | Hybrid |

---

### F-06: Profil Tutor

**Deskripsi:** Memperkenalkan pengajar untuk membangun kepercayaan calon siswa.

**Elemen Card Tutor:**
- Foto tutor (aspect ratio 1:1, rounded)
- Nama lengkap
- Gelar/sertifikasi (contoh: TOEFL Certified, Cambridge CELTA)
- Spesialisasi (contoh: Kids Education, Business English)
- Pengalaman mengajar (contoh: 5 tahun)
- Progress bar skill Bahasa Inggris (misal: 95%)
- Efek hover: card terangkat dengan shadow

---

### F-07: Testimoni Siswa

**Deskripsi:** Social proof dari siswa yang telah mengikuti kursus.

**Spesifikasi:**
- Carousel otomatis (auto-play 5 detik)
- Navigasi manual: tombol prev/next + dot indicator
- Setiap card berisi:
  - Foto siswa (avatar bulat)
  - Nama siswa
  - Level yang diikuti
  - Rating bintang (1–5)
  - Komentar pengalaman belajar (max 150 karakter)
- Touch/swipe support untuk mobile

---

### F-08: Form Pendaftaran

**Deskripsi:** Form lengkap untuk calon siswa mendaftarkan diri secara online.

**Fields:**

| Field | Tipe | Validasi | Wajib |
|-------|------|----------|-------|
| Nama Lengkap | Text | Min 3 karakter, max 100 karakter | Ya |
| Nomor WhatsApp | Tel | Format: 08xx / +628xx, 10–15 digit | Ya |
| Umur | Number | Min 4, max 60 | Ya |
| Pilihan Kelas | Select | Dari daftar `class_programs` | Ya |
| Jadwal yang Dipilih | Select | Dari daftar `schedules` | Ya |
| Alamat Lengkap | Textarea | Min 10 karakter, max 500 karakter | Ya |

**Behavior:**
- Validasi real-time saat user keluar dari field (onBlur)
- Pesan error spesifik per field (contoh: "Nomor WhatsApp tidak valid")
- Tombol submit disabled saat ada field error atau sedang loading
- Setelah submit berhasil:
  1. Tampilkan modal sukses
  2. Data tersimpan ke database
  3. Notifikasi WA dikirim ke admin
  4. Opsional: buka WA dengan pesan pre-filled

---

### F-09: Integrasi WhatsApp

**Deskripsi:** Memudahkan komunikasi langsung antara calon siswa dan admin.

**Titik Integrasi:**

1. **Floating Button** (pojok kanan bawah)
   - Selalu terlihat saat scroll
   - Ikon WhatsApp hijau dengan animasi pulse
   - Buka WA dengan pesan: *"Halo, saya ingin bertanya tentang kursus Bahasa Inggris di English Lingua Academy"*

2. **Tombol CTA di Hero Section**
   - Deep link dengan nomor admin
   - Pesan pre-filled

3. **Setelah Form Submit**
   - Notifikasi ke admin berisi: Nama, Nomor WA, Kelas yang dipilih, Jadwal
   - Admin bisa klik nomor WA pendaftar di dashboard untuk langsung menghubungi

**Format Pesan WA Admin:**
```
📋 *Pendaftar Baru!*
━━━━━━━━━━━━━━━━
👤 Nama: [nama]
📱 WhatsApp: [nomor]
🎓 Kelas: [nama kelas]
🗓️ Jadwal: [hari & jam]
📍 Alamat: [alamat]
━━━━━━━━━━━━━━━━
Silakan hubungi segera!
```

---

### F-10: Footer

**Deskripsi:** Informasi kontak lengkap dan navigasi tambahan.

**Konten:**
- Logo dan tagline lembaga
- Alamat lengkap dengan ikon peta
- Nomor WhatsApp (klikable)
- Email (mailto link)
- Ikon media sosial: Instagram, Facebook, YouTube, TikTok
- Google Maps embed (iframe)
- Link navigasi cepat (semua section)
- Teks copyright: `© 2026 English Lingua Academy. All rights reserved.`

---

## 4. User Flow

### 4.1 Alur Calon Siswa

```
START
  │
  ▼
Buka website (URL / iklan / rekomendasi)
  │
  ▼
Lihat Hero Section
  │
  ├──[Tertarik langsung]──► Klik "Tanya Admin via WA" ──► Buka WhatsApp
  │
  ▼
Scroll ke bawah — Jelajahi konten:
  • Tentang Lembaga
  • Program Kelas
  • Gallery Foto
  • Jadwal Kelas
  • Profil Tutor
  • Testimoni
  │
  ├──[Ingin daftar]──► Klik "Daftar Sekarang" / "Pilih Kelas"
  │                           │
  │                           ▼
  │                   Isi Form Pendaftaran
  │                           │
  │                    ┌──────┴──────┐
  │                    ▼             ▼
  │              [Ada Error]   [Semua Valid]
  │                    │             │
  │              Tampil pesan   Klik Submit
  │              error per field     │
  │                    │             ▼
  │              User perbaiki  Data dikirim ke server
  │                    │             │
  │                    └──────┐      ▼
  │                           │ Modal sukses tampil
  │                           │      │
  │                           │      ▼
  │                           │ [Opsional] Buka WA
  │                           │
  ▼
Tunggu konfirmasi dari admin (via WhatsApp)
  │
  ▼
END
```

### 4.2 Alur Admin

```
START
  │
  ▼
Login ke Admin Dashboard
  │
  ▼
Lihat tabel daftar pendaftar baru
  │
  ├── Filter berdasarkan: status / kelas / tanggal
  │
  ▼
Klik baris pendaftar untuk lihat detail
  │
  ▼
Klik tombol "Hubungi via WA"
  │
  ▼
Buka WhatsApp — kirim pesan konfirmasi
  │
  ▼
Update status pendaftar:
  • pending → confirmed
  • pending → cancelled
  │
  ▼
END
```

---

## 5. Architecture

### 5.1 Gambaran Arsitektur 3-Tier

```
┌─────────────────────────────────────────────────────┐
│              PRESENTATION LAYER (Frontend)           │
│                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────┐ │
│  │ Landing Page │  │    Admin     │  │  Gallery  │ │
│  │  (React.js)  │  │  Dashboard   │  │ Lightbox  │ │
│  └──────────────┘  └──────────────┘  └───────────┘ │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────┐ │
│  │    Form      │  │  Testimoni   │  │   Navbar  │ │
│  │  Component   │  │   Carousel   │  │  (Sticky) │ │
│  └──────────────┘  └──────────────┘  └───────────┘ │
└────────────────────────┬────────────────────────────┘
                         │ HTTP / REST API (Axios)
                         │
┌────────────────────────▼────────────────────────────┐
│              APPLICATION LAYER (Backend)             │
│                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────┐ │
│  │  API Routes  │  │ Auth Middleware│  │   CORS   │ │
│  │  (Laravel)   │  │  (Sanctum)   │  │  Config  │ │
│  └──────────────┘  └──────────────┘  └───────────┘ │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────┐ │
│  │    Form      │  │  WA Notif.   │  │  Admin    │ │
│  │ Controller   │  │  Queue Job   │  │Controller │ │
│  └──────────────┘  └──────────────┘  └───────────┘ │
└────────────────────────┬────────────────────────────┘
                         │ SQL Query / Eloquent ORM
              ┌──────────┴──────────┐
              │                     │
┌─────────────▼──────┐   ┌──────────▼──────────────────┐
│    DATA LAYER      │   │     EXTERNAL SERVICES        │
│                    │   │                              │
│  MySQL 8.0         │   │  ┌──────────┐ ┌───────────┐ │
│  ┌──────────────┐  │   │  │WhatsApp  │ │  Google   │ │
│  │registrations │  │   │  │Business  │ │  Maps     │ │
│  │class_programs│  │   │  │  API     │ │  Embed    │ │
│  │  schedules   │  │   │  └──────────┘ └───────────┘ │
│  │ admin_users  │  │   │                              │
│  └──────────────┘  │   └──────────────────────────────┘
└────────────────────┘
```

### 5.2 API Endpoints

| Method | Endpoint | Deskripsi | Auth |
|--------|----------|-----------|------|
| GET | `/api/programs` | Ambil semua program kelas | Public |
| GET | `/api/schedules` | Ambil semua jadwal kelas | Public |
| POST | `/api/register` | Kirim form pendaftaran | Public |
| POST | `/api/admin/login` | Login admin | Public |
| GET | `/api/admin/registrations` | Daftar semua pendaftar | Admin |
| GET | `/api/admin/registrations/{id}` | Detail pendaftar | Admin |
| PATCH | `/api/admin/registrations/{id}` | Update status pendaftar | Admin |

---

## 6. Sequence Diagram

### 6.1 Skenario: Calon Siswa Mengisi Form Pendaftaran

```
Browser        Frontend        Backend API      Database     WhatsApp
   │               │                │               │            │
   │──GET /────────►               │               │            │
   │               │──render page──►               │            │
   │◄──────────────│               │               │            │
   │               │               │               │            │
   │──isi form─────►               │               │            │
   │               │──validasi──►  │               │            │
   │               │  (client-side)│               │            │
   │               │               │               │            │
   │──submit────────►              │               │            │
   │               │──POST /api/register──►        │            │
   │               │               │──INSERT────────►           │
   │               │               │◄──success+ID───            │
   │               │               │──send notif────────────────►
   │               │               │◄───────────────────delivered
   │               │◄──201 Created─│               │            │
   │◄──modal sukses│               │               │            │
   │               │               │               │            │
   │──[opsional]────────────────────────────────────────────────►
   │  buka WA chat │               │               │            │
```

### 6.2 Skenario: Admin Memproses Data Pendaftar

```
Admin Browser   Admin Dashboard    Backend API     Database    WA App
      │               │                │               │          │
      │──login─────────►              │               │          │
      │               │──POST /admin/login──►          │          │
      │               │◄──token─────────────           │          │
      │               │               │               │          │
      │──lihat data────►              │               │          │
      │               │──GET /registrations──►        │          │
      │               │◄──data[]──────────────         │          │
      │◄──tabel data───│               │               │          │
      │               │               │               │          │
      │──klik WA───────►              │               │          │
      │               │──open WA deeplink──────────────────────────►
      │◄──WA terbuka──│               │               │          │
      │               │               │               │          │
      │──update status─►              │               │          │
      │               │──PATCH /registrations/{id}──► │          │
      │               │◄──200 OK────────────────────── │          │
      │◄──status updated│              │               │          │
```

---

## 7. Database Schema

### 7.1 Tabel: `registrations`

```sql
CREATE TABLE registrations (
  id                INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name         VARCHAR(100) NOT NULL,
  whatsapp_number   VARCHAR(20) NOT NULL,
  age               TINYINT UNSIGNED NOT NULL,
  class_program_id  INT UNSIGNED NOT NULL,
  schedule_id       INT UNSIGNED NOT NULL,
  address           TEXT NOT NULL,
  status            ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
  notes             TEXT NULL,
  created_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (class_program_id) REFERENCES class_programs(id),
  FOREIGN KEY (schedule_id)      REFERENCES schedules(id)
);
```

**Keterangan Field:**

| Field | Tipe | Keterangan |
|-------|------|------------|
| `id` | INT UNSIGNED | Primary key auto increment |
| `full_name` | VARCHAR(100) | Nama lengkap calon siswa |
| `whatsapp_number` | VARCHAR(20) | Nomor WA format 08xx atau +628xx |
| `age` | TINYINT | Usia calon siswa (4–60 tahun) |
| `class_program_id` | INT FK | Referensi ke tabel `class_programs` |
| `schedule_id` | INT FK | Referensi ke tabel `schedules` |
| `address` | TEXT | Alamat lengkap calon siswa |
| `status` | ENUM | Status pendaftaran: pending/confirmed/cancelled |
| `notes` | TEXT NULL | Catatan tambahan dari admin |

---

### 7.2 Tabel: `class_programs`

```sql
CREATE TABLE class_programs (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name            VARCHAR(100) NOT NULL,
  level           TINYINT UNSIGNED NOT NULL COMMENT '1-6',
  category        ENUM('kids', 'adult') NOT NULL,
  focus_area      TEXT NOT NULL,
  duration_weeks  TINYINT UNSIGNED NOT NULL DEFAULT 12,
  price           DECIMAL(10,2) NOT NULL,
  mode            ENUM('offline', 'online', 'hybrid') NOT NULL,
  is_active       BOOLEAN DEFAULT TRUE,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Contoh Data:**

| id | name | level | category | price | mode |
|----|------|-------|----------|-------|------|
| 1 | Beginner Kids | 1 | kids | 500000 | offline |
| 2 | Elementary Kids | 2 | kids | 550000 | offline |
| 3 | Intermediate Kids | 3 | kids | 600000 | hybrid |
| 4 | Beginner Adult | 4 | adult | 600000 | online |
| 5 | Intermediate Adult | 5 | adult | 700000 | hybrid |
| 6 | Advanced Adult | 6 | adult | 800000 | offline |

---

### 7.3 Tabel: `schedules`

```sql
CREATE TABLE schedules (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  class_program_id INT UNSIGNED NOT NULL,
  day_of_week      VARCHAR(50) NOT NULL COMMENT 'Senin & Rabu',
  start_time       TIME NOT NULL,
  end_time         TIME NOT NULL,
  mode             ENUM('offline', 'online', 'hybrid') NOT NULL,
  max_students     TINYINT UNSIGNED DEFAULT 15,
  created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (class_program_id) REFERENCES class_programs(id)
);
```

---

### 7.4 Tabel: `admin_users`

```sql
CREATE TABLE admin_users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role          ENUM('superadmin', 'admin') DEFAULT 'admin',
  last_login    TIMESTAMP NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 7.5 Entity Relationship Diagram (ERD)

```
class_programs ─────< schedules
      │
      │
registrations >─────── schedules
      │
      │
admin_users (mengelola registrations via dashboard)
```

**Relasi:**
- `class_programs` 1 ─────< `schedules` (satu program punya banyak jadwal)
- `class_programs` 1 ─────< `registrations` (satu program punya banyak pendaftar)
- `schedules` 1 ─────< `registrations` (satu jadwal bisa dipilih banyak pendaftar)

---

## 8. Tech Stack

### 8.1 Stack Utama (Rekomendasi)

| Layer | Teknologi | Versi | Alasan |
|-------|-----------|-------|--------|
| **Frontend Framework** | React.js | 18.x | Component-based, ekosistem besar, reusable |
| **CSS Framework** | Tailwind CSS | 3.x | Utility-first, rapid development, responsive |
| **Build Tool** | Vite | 5.x | Fast HMR, bundling optimal |
| **HTTP Client** | Axios | 1.x | Interceptors, error handling mudah |
| **Carousel** | Swiper.js | 11.x | Touch-friendly, akselerasi hardware |
| **Lightbox** | yet-another-react-lightbox | latest | Ringan, aksesibel |
| **Animasi** | Framer Motion | 11.x | Deklaratif, smooth transitions |
| **Backend** | Laravel | 11.x | MVC terstruktur, Eloquent ORM, Queue |
| **Auth** | Laravel Sanctum | — | Token-based, ringan untuk SPA |
| **Database** | MySQL | 8.0 | Relasional, mature, reliable |
| **Web Server** | Nginx | — | Performa tinggi, reverse proxy |
| **WA Integration** | WhatsApp Deep Link | — | Gratis, tanpa API key untuk basic |
| **WA API (Premium)** | Fonnte / WABLAS | — | Notifikasi otomatis ke admin |
| **Maps** | Google Maps Embed | — | Gratis untuk embed dasar |

### 8.2 Alternatif Stack (Firebase — Deployment Lebih Cepat)

| Layer | Alternatif |
|-------|-----------|
| Backend | Firebase Functions (Node.js) |
| Database | Firebase Firestore (NoSQL) |
| Auth | Firebase Authentication |
| Hosting | Firebase Hosting |
| Storage | Firebase Storage (foto gallery) |

> **Kapan pakai Firebase?** Jika tidak memiliki VPS dan ingin deployment cepat tanpa konfigurasi server. Trade-off: NoSQL lebih sulit untuk query relasional, biaya bisa meningkat seiring traffic.

### 8.3 Struktur Folder Frontend

```
/src
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── ProgramsSection.jsx
│   │   ├── GallerySection.jsx
│   │   ├── ScheduleSection.jsx
│   │   ├── TutorsSection.jsx
│   │   ├── TestimonialsSection.jsx
│   │   └── RegistrationForm.jsx
│   └── ui/
│       ├── ProgramCard.jsx
│       ├── TutorCard.jsx
│       ├── TestimonialCard.jsx
│       └── WhatsAppButton.jsx
├── hooks/
│   ├── useScrollAnimation.js
│   └── useFormValidation.js
├── services/
│   └── api.js
├── utils/
│   └── whatsapp.js
└── App.jsx
```

### 8.4 Struktur Folder Backend (Laravel)

```
/app
├── Http/
│   ├── Controllers/
│   │   ├── RegistrationController.php
│   │   ├── ProgramController.php
│   │   ├── ScheduleController.php
│   │   └── Admin/
│   │       ├── AuthController.php
│   │       └── RegistrationController.php
│   └── Middleware/
│       └── AdminAuth.php
├── Models/
│   ├── Registration.php
│   ├── ClassProgram.php
│   ├── Schedule.php
│   └── AdminUser.php
└── Jobs/
    └── SendWhatsAppNotification.php
/routes
├── api.php
└── web.php
/database
└── migrations/
    ├── create_class_programs_table.php
    ├── create_schedules_table.php
    ├── create_registrations_table.php
    └── create_admin_users_table.php
```

---

## Lampiran

### A. Wireframe Ringkas Section Layout

```
┌──────────────────────────────────────┐
│  NAVBAR  (logo + menu + CTA button)  │
├──────────────────────────────────────┤
│  HERO SECTION                        │
│  [Headline besar]  [Ilustrasi]       │
│  [Sub]             [siswa belajar]   │
│  [CTA1] [CTA2]                       │
├──────────────────────────────────────┤
│  TENTANG LEMBAGA                     │
│  [Gambar] | [Deskripsi + 4 Keunggulan│
├──────────────────────────────────────┤
│  PROGRAM KELAS                       │
│  [Card L1][Card L2][Card L3]         │
│  [Card L4][Card L5][Card L6]         │
├──────────────────────────────────────┤
│  GALLERY FOTO                        │
│  [Img][Img][Img]                     │
│  [Img][  Img  ][Img]                 │
├──────────────────────────────────────┤
│  JADWAL KELAS                        │
│  [Tabel/Card jadwal per level]       │
├──────────────────────────────────────┤
│  TUTOR KAMI                          │
│  [Card][Card][Card][Card]            │
├──────────────────────────────────────┤
│  TESTIMONI                           │
│  ◄ [Card testimoni siswa] ►          │
│  ● ● ○ ○ ○                          │
├──────────────────────────────────────┤
│  FORM PENDAFTARAN                    │
│  [Nama] [WA] [Umur]                  │
│  [Kelas] [Jadwal] [Alamat]           │
│  [  DAFTAR SEKARANG  ]               │
├──────────────────────────────────────┤
│  FOOTER                              │
│  [Logo][Navigasi][Kontak][Maps]      │
│  © 2026 English Lingua Academy       │
└──────────────────────────────────────┘
        [● WA Floating Button]
```

### B. Color Palette

| Warna | Hex | Penggunaan |
|-------|-----|------------|
| Primary Blue | `#2563EB` | Warna utama, tombol, heading |
| Light Blue | `#EFF6FF` | Background section |
| Accent Yellow | `#FBBF24` | CTA button, highlight, badge |
| Dark Yellow | `#D97706` | Hover state kuning |
| White | `#FFFFFF` | Background utama |
| Light Gray | `#F8FAFC` | Background section alternatif |
| Dark Text | `#1E293B` | Teks utama |
| Muted Text | `#64748B` | Teks sekunder/subtitle |
| WA Green | `#25D366` | Tombol WhatsApp |

### C. Typography

| Elemen | Font | Ukuran | Weight |
|--------|------|--------|--------|
| Heading H1 | Plus Jakarta Sans | 48–64px | 700 |
| Heading H2 | Plus Jakarta Sans | 32–40px | 700 |
| Heading H3 | Plus Jakarta Sans | 24px | 600 |
| Body Text | Inter | 16px | 400 |
| Caption | Inter | 14px | 400 |
| Button | Plus Jakarta Sans | 16px | 600 |

### D. Estimasi Waktu Pengerjaan

| Fase | Deskripsi | Durasi |
|------|-----------|--------|
| Setup & Boilerplate | Inisialisasi React + Laravel, database migration | 1–2 hari |
| Frontend — Landing Page | Semua section (tanpa form & admin) | 5–7 hari |
| Frontend — Form & Validasi | Form pendaftaran + validasi | 2 hari |
| Backend — API | Semua endpoint + middleware | 3–4 hari |
| Admin Dashboard | Tabel pendaftar + update status | 2–3 hari |
| WhatsApp Integration | Deep link + notifikasi | 1–2 hari |
| Testing & QA | Fungsional + responsif + performa | 2–3 hari |
| Deployment | Setup VPS/hosting + domain | 1–2 hari |
| **Total** | | **~17–25 hari kerja** |

---

*Dokumen ini dibuat sebagai panduan pengembangan. Semua keputusan teknis dapat disesuaikan dengan kebutuhan tim dan constraint yang ada.*

---

> **English Lingua Academy** — *"Speak with Confidence, Learn with Joy"*
