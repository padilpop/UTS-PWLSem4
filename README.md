# UTS Pemrograman Web Lanjutan - Semester 4

Proyek ini merupakan tugas **Ujian Tengah Semester (UTS)** mata kuliah **Pemrograman Web Lanjutan** Semester 4. Dibangun menggunakan runtime **Bun** dengan framework **Hono**, template engine **EJS**, styling **Tailwind CSS**, dan database **MySQL** yang dikelola via **Prisma ORM**, mengikuti pola arsitektur **MVC (Model-View-Controller)**.

---

##  Tech Stack

| Teknologi | Keterangan |
|---|---|
| [Bun](https://bun.sh/) | JavaScript runtime & package manager |
| [Hono](https://hono.dev/) | Web framework ringan dan cepat |
| [EJS](https://ejs.co/) | Template engine untuk rendering HTML (View) |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first CSS framework |
| [Prisma ORM](https://www.prisma.io/) | ORM untuk manajemen database (Model) |
| [MySQL](https://www.mysql.com/) | Database relasional |
| [TypeScript](https://www.typescriptlang.org/) | Superset JavaScript dengan static typing |

---

## Arsitektur MVC

Proyek ini menggunakan pola **Model-View-Controller (MVC)** yang memisahkan logika aplikasi menjadi tiga lapisan:

```
┌─────────────────────────────────────────────────────┐
│                    HTTP Request                     │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│                  ROUTES (Hono)                      │
│         Mengarahkan request ke Controller           │
└──────────────────────┬──────────────────────────────┘
                       │
          ┌────────────▼────────────┐
          │                         │
          ▼                         ▼
┌──────────────────┐     ┌──────────────────────────┐
│   CONTROLLER     │     │         MODEL            │
│  Logika bisnis & │◄────│  Prisma ORM + MySQL      │
│  request handler │     │  Akses & manipulasi data │
└────────┬─────────┘     └──────────────────────────┘
         │
         ▼
┌──────────────────┐
│      VIEW        │
│  EJS Templates   │
│  Render HTML ke  │
│     browser      │
└──────────────────┘
```

| Layer | Teknologi | Tanggung Jawab |
|---|---|---|
| **Model** | Prisma ORM + MySQL | Mendefinisikan skema data, query, dan relasi database |
| **View** | EJS + Tailwind CSS | Menampilkan data ke pengguna dalam bentuk HTML |
| **Controller** | Hono (TypeScript) | Menerima request, memproses logika, mengirim response |

---

## Struktur Proyek

```
UTS-PWLSem4/
│
├── .devcontainer/              # Konfigurasi GitHub Codespaces / Dev Container
│
├── prisma/
│   ├── schema.prisma           # ⬅ MODEL: Definisi skema & relasi database
│   └── migrations/             # Riwayat migrasi database
│
├── src/
│   ├── controllers/            # ⬅ CONTROLLER: Logika bisnis & request handler
│   │   └── *.ts
│   │
│   ├── models/                 # ⬅ MODEL: Fungsi query Prisma (repository layer)
│   │   └── *.ts
│   │
│   ├── views/                  # ⬅ VIEW: Template EJS
│   │   ├── layouts/            #   Layout utama halaman
│   │   └── *.ejs               #   Halaman-halaman aplikasi
│   │
│   └── routes/                 # Definisi routing Hono
│       └── *.ts
│
├── index.ts                    # Entry point — inisialisasi server Hono
├── prisma.config.ts            # Konfigurasi koneksi Prisma
├── tailwind.config.js          # Konfigurasi Tailwind CSS
├── postcss.config.js           # Konfigurasi PostCSS
├── tsconfig.json               # Konfigurasi TypeScript
├── package.json                # Dependensi & scripts
└── bun.lock                    # Lock file Bun
```

> **Catatan:** Sesuaikan nama subfolder di dalam `src/` dengan struktur aktual di repo kamu jika berbeda.

---

## Prasyarat

Pastikan sudah terinstall:

- [Bun](https://bun.sh/) versi terbaru
- [MySQL](https://www.mysql.com/) server aktif

---

## Cara Menjalankan

### 1. Clone Repository

```bash
git clone https://github.com/padilpop/UTS-PWLSem4.git
cd UTS-PWLSem4
```

### 2. Install Dependensi

```bash
bun install
```

### 3. Konfigurasi Environment

Buat file `.env` di root proyek:

```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/NAMA_DATABASE"
```

Sesuaikan `USER`, `PASSWORD`, dan `NAMA_DATABASE` dengan konfigurasi MySQL kamu.

### 4. Jalankan Migrasi Database

```bash
bunx prisma migrate dev
```

### 5. Jalankan Aplikasi

```bash
bun run index.ts
```

Aplikasi akan berjalan di `http://localhost:3000` (atau port yang dikonfigurasi).

---

## Alur Request

```
Browser → Route (Hono) → Controller → Model (Prisma) → MySQL
                                ↓
Browser ← View (EJS) ←──────────┘
```

1. **Browser** mengirim HTTP request ke server.
2. **Route** (Hono) mencocokkan URL dan memanggil Controller yang sesuai.
3. **Controller** memproses request dan memanggil Model jika perlu data.
4. **Model** (Prisma) mengambil/memanipulasi data dari **MySQL**.
5. Data dikembalikan ke Controller, lalu di-render oleh **View** (EJS) menjadi HTML.
6. HTML dikirim kembali ke **Browser**.

---

## Dev Container (Opsional)

Proyek ini mendukung **GitHub Codespaces** dan **VS Code Dev Container**. Cukup buka repo di GitHub dan klik **"Open in Codespaces"** untuk langsung mulai tanpa setup manual.


---

> FAHDIL RAIHANDI- H1101241035 - [padilpop](https://github.com/padilpop)
