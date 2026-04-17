export interface Product {
  id: number
  name: string
  size: string
  price: number
  condition: 'Good' | 'Very Good' | 'Excellent'
  category: string
  bg: string
  image: string
  collection: string
  isNew?: boolean
}

function px(id: number) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop`
}

export const products: Product[] = [
  // ── Streetwear ──────────────────────────────────────────
  {
    id: 1,
    name: 'Oversized Flannel',
    size: 'XL',
    price: 150000,
    condition: 'Good',
    category: 'Tops',
    bg: '#C84B31',
    image: px(5333281),
    collection: 'streetwear',
    isNew: true,
  },
  {
    id: 2,
    name: 'Band Tee Archive',
    size: 'M',
    price: 130000,
    condition: 'Good',
    category: 'Tops',
    bg: '#1C1208',
    image: px(19461553),
    collection: 'streetwear',
  },
  {
    id: 3,
    name: 'Hoodie Oversized',
    size: 'L',
    price: 210000,
    condition: 'Excellent',
    category: 'Tops',
    bg: '#3D3530',
    image: px(19461558),
    collection: 'streetwear',
    isNew: true,
  },
  {
    id: 4,
    name: 'Cargo Shorts 90s',
    size: '32',
    price: 165000,
    condition: 'Very Good',
    category: 'Bottoms',
    bg: '#4A3728',
    image: px(17037339),
    collection: 'streetwear',
  },
  {
    id: 5,
    name: 'Graphic Long Sleeve',
    size: 'M',
    price: 145000,
    condition: 'Very Good',
    category: 'Tops',
    bg: '#2C2416',
    image: px(33735112),
    collection: 'streetwear',
    isNew: true,
  },

  // ── Vintage ──────────────────────────────────────────────
  {
    id: 6,
    name: "Vintage Levi's 501",
    size: 'M',
    price: 185000,
    condition: 'Very Good',
    category: 'Denim',
    bg: '#8B7355',
    image: px(2815417),
    collection: 'vintage',
    isNew: true,
  },
  {
    id: 7,
    name: 'Knit Sweater Vintage',
    size: 'S',
    price: 175000,
    condition: 'Very Good',
    category: 'Knitwear',
    bg: '#7B3F00',
    image: px(2908870),
    collection: 'vintage',
  },
  {
    id: 8,
    name: 'Corduroy Jacket',
    size: 'L',
    price: 250000,
    condition: 'Excellent',
    category: 'Outerwear',
    bg: '#6B5344',
    image: px(12317767),
    collection: 'vintage',
    isNew: true,
  },
  {
    id: 9,
    name: 'Polo Shirt Archive',
    size: 'M',
    price: 120000,
    condition: 'Good',
    category: 'Tops',
    bg: '#9E8060',
    image: px(141651),
    collection: 'vintage',
  },
  {
    id: 10,
    name: 'Denim Jacket 90s',
    size: 'M',
    price: 230000,
    condition: 'Excellent',
    category: 'Outerwear',
    bg: '#A0784A',
    image: px(29346779),
    collection: 'vintage',
    isNew: true,
  },

  // ── Y2K Era ───────────────────────────────────────────────
  {
    id: 11,
    name: 'Y2K Windbreaker',
    size: 'L',
    price: 220000,
    condition: 'Excellent',
    category: 'Outerwear',
    bg: '#4A5240',
    image: px(8497715),
    collection: 'y2k-era',
    isNew: true,
  },
  {
    id: 12,
    name: '90s Cargo Pants',
    size: '32',
    price: 195000,
    condition: 'Excellent',
    category: 'Bottoms',
    bg: '#2D4A2D',
    image: px(19220710),
    collection: 'y2k-era',
  },
  {
    id: 13,
    name: 'Baby Tee Archive',
    size: 'S',
    price: 110000,
    condition: 'Very Good',
    category: 'Tops',
    bg: '#5D3754',
    image: px(6274493),
    collection: 'y2k-era',
    isNew: true,
  },
  {
    id: 14,
    name: 'Y2K Crop Jacket',
    size: 'M',
    price: 240000,
    condition: 'Excellent',
    category: 'Outerwear',
    bg: '#3A5F5A',
    image: px(10392373),
    collection: 'y2k-era',
    isNew: true,
  },
  {
    id: 15,
    name: 'Butterfly Print Tee',
    size: 'S',
    price: 125000,
    condition: 'Good',
    category: 'Tops',
    bg: '#8B5E3C',
    image: px(1766665),
    collection: 'y2k-era',
  },
]
