export interface Collection {
  id: number
  slug: string
  title: string
  description: string
  count: string
  bg: string
  text: string
  accent: string
  heroBg: string
  heroDescription: string
}

export const collections: Collection[] = [
  {
    id: 1,
    slug: 'streetwear',
    title: 'Streetwear',
    description: 'Pilihan urban untuk yang berani dan percaya diri.',
    count: '40+ item',
    bg: 'bg-espresso',
    text: 'text-cream',
    accent: 'text-rust',
    heroBg: '#1C1208',
    heroDescription:
      'Dari hoodie oversized hingga cargo pants iconic — kami bawa street style terbaik langsung ke lemari kamu.',
  },
  {
    id: 2,
    slug: 'vintage',
    title: 'Vintage',
    description: 'Item timeless yang hidup kembali.',
    count: '60+ item',
    bg: 'bg-rust',
    text: 'text-cream',
    accent: 'text-cream/80',
    heroBg: '#C84B31',
    heroDescription:
      'Setiap item vintage punya karakter tersendiri. Kami kurasi yang terbaik supaya kamu tampil beda.',
  },
  {
    id: 3,
    slug: 'y2k-era',
    title: 'Y2K Era',
    description: 'Nostalgia awal 2000-an, dihadirkan dengan tepat.',
    count: '30+ item',
    bg: 'bg-forest',
    text: 'text-cream',
    accent: 'text-cream/80',
    heroBg: '#2D4A2D',
    heroDescription:
      'Low-rise jeans, windbreaker glossy, baby tee — semua vibes Y2K yang kamu rindukan ada di sini.',
  },
]
