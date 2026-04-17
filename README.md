# Beruang Thrift

Landing page untuk toko thrift online berbasis Jakarta. Dibangun dengan Next.js 14, Tailwind CSS, dan Framer Motion.

---

## Tech Stack

| Tool | Versi | Kegunaan |
|------|-------|----------|
| Next.js | 14.2 | Framework (App Router) |
| React | 18.3 | UI library |
| TypeScript | 5.4 | Type safety |
| Tailwind CSS | 3.4 | Styling |
| Framer Motion | 11.3 | Animasi |

---

## Struktur Proyek

```
beruang-thrift/
├── app/
│   ├── globals.css          # Global styles, custom utilities
│   ├── layout.tsx           # Root layout, font config, viewport meta
│   ├── page.tsx             # Homepage
│   └── koleksi/
│       └── [slug]/
│           └── page.tsx     # Halaman detail koleksi (SSG)
│
├── components/
│   ├── LoadingScreen.tsx    # Intro animation saat halaman dimuat
│   ├── Navbar.tsx           # Navigasi (hamburger menu mobile)
│   ├── Hero.tsx             # Section hero utama
│   ├── Marquee.tsx          # Banner teks berjalan
│   ├── Collections.tsx      # Grid 3 koleksi → link ke /koleksi/[slug]
│   ├── NewArrivals.tsx      # Grid produk terbaru
│   ├── HowItWorks.tsx       # 3 langkah pembelian
│   ├── BrandStory.tsx       # Cerita brand + statistik
│   ├── CollectionDetail.tsx # Detail koleksi (filter + grid produk)
│   └── Footer.tsx           # Footer + link sosial media
│
├── data/
│   ├── collections.ts       # Data 3 koleksi (Streetwear, Vintage, Y2K Era)
│   └── products.ts          # 15 produk dengan field collection & isNew
│
├── public/                  # Aset statis
├── tailwind.config.ts       # Custom colors, fonts, animasi marquee
├── next.config.js
└── tsconfig.json
```

---

## Memulai

### Instalasi

```bash
npm install
```

### Development

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## Halaman & Routing

| Route | Keterangan |
|-------|------------|
| `/` | Homepage (semua section) |
| `/koleksi/streetwear` | Detail koleksi Streetwear |
| `/koleksi/vintage` | Detail koleksi Vintage |
| `/koleksi/y2k-era` | Detail koleksi Y2K Era |

Semua halaman `/koleksi/[slug]` di-generate secara statis via `generateStaticParams`.

---

## Koleksi & Produk

### Koleksi

| Slug | Nama | Warna BG |
|------|------|----------|
| `streetwear` | Streetwear | Espresso `#1C1208` |
| `vintage` | Vintage | Rust `#C84B31` |
| `y2k-era` | Y2K Era | Forest `#2D4A2D` |

### Produk

15 produk total, 5 per koleksi. Field di `data/products.ts`:

```ts
interface Product {
  id: number
  name: string
  size: string
  price: number
  condition: 'Good' | 'Very Good' | 'Excellent'
  category: string
  bg: string        // warna placeholder produk (hex)
  collection: string // slug koleksi
  isNew?: boolean
}
```

---

## Warna Brand

Didefinisikan di `tailwind.config.ts`:

```ts
colors: {
  rust:     '#C84B31',  // aksen utama
  cream:    '#F5F0E8',  // background
  forest:   '#2D4A2D',  // hijau gelap
  espresso: '#1C1208',  // teks utama / dark bg
}
```

---

## Font

| Variable | Font | Penggunaan |
|----------|------|------------|
| `--font-syne` | Syne | Heading, display (`font-display`) |
| `--font-dm-sans` | DM Sans | Body text (`font-body`) |

Dimuat via `next/font/google` di `app/layout.tsx`.

---

## Animasi

- **Loading screen** — huruf "BERUANG" drop-in stagger, "THRIFT" letter-spacing expand, progress bar, layar slide ke atas (2.8 detik)
- **Scroll animations** — `whileInView` + `once: true` di setiap section
- **Marquee** — CSS keyframe `translateX(-50%)` infinite loop
- **Hover** — card collection `y: -8`, product card overlay

---

## Kontak & Pemesanan

Semua tombol CTA mengarah ke WhatsApp:

```
https://wa.me/62895360103563
```

Ganti nomor ini di semua komponen sebelum deploy.

---

## Menambah Produk

Edit `data/products.ts`, tambahkan objek baru:

```ts
{
  id: 16,                     // id unik
  name: 'Nama Produk',
  size: 'M',
  price: 150000,              // dalam Rupiah
  condition: 'Very Good',     // 'Good' | 'Very Good' | 'Excellent'
  category: 'Tops',
  bg: '#hexcolor',            // warna placeholder
  collection: 'streetwear',  // 'streetwear' | 'vintage' | 'y2k-era'
  isNew: true,                // opsional
}
```

---

## Menambah Koleksi

1. Tambah entry baru di `data/collections.ts`
2. Tambah `slug` baru di `generateStaticParams` (otomatis terbaca)
3. Tambah kartu di `components/Collections.tsx`

---

## Deploy

Direkomendasikan deploy ke **Vercel**:

```bash
npx vercel
```

Atau connect repo ke [vercel.com](https://vercel.com) untuk auto-deploy.
