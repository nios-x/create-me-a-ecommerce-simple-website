export interface ProductVariant {
  name: string
  colorClass: string
  image: string
}

export interface CatalogProduct {
  id: string
  title: string
  category: "lighting" | "ceramics" | "textiles"
  material: "Stoneware" | "Cast Brass" | "Linen" | "Smoked Glass" | "Brushed Aluminum"
  price: number
  inStock: boolean
  popularity: number
  dimensions: string
  description: string
  variants: ProductVariant[]
}

export const PRODUCTS: CatalogProduct[] = [
  {
    id: "brut-table-lamp",
    title: "Brut Column Lamp",
    category: "lighting",
    material: "Cast Brass",
    price: 340,
    inStock: true,
    popularity: 98,
    dimensions: "18 × 18 × 42 cm",
    description: "Sand-cast weighted brass base with warm diffuse frosted halogen sphere.",
    variants: [
      {
        name: "Antiqued Brass",
        colorClass: "bg-[#bfa76f]",
        image: "https://picsum.photos/seed/brass-column-lamp-sculptural/700/840",
      },
      {
        name: "Blackened Bronze",
        colorClass: "bg-[#2e2b2a]",
        image: "https://picsum.photos/seed/blackened-bronze-table-lamp/700/840",
      },
    ],
  },
  {
    id: "pedestal-stoneware-vessel",
    title: "Channeled Pedestal Urn",
    category: "ceramics",
    material: "Stoneware",
    price: 195,
    inStock: true,
    popularity: 92,
    dimensions: "24 × 24 × 30 cm",
    description: "Hand-thrown coarse grogged stoneware finished in unglazed bone slip.",
    variants: [
      {
        name: "Bone Slip",
        colorClass: "bg-[#ded6ca]",
        image: "https://picsum.photos/seed/stoneware-fluted-pedestal-vase/700/840",
      },
      {
        name: "Charcoal Terra",
        colorClass: "bg-[#423c39]",
        image: "https://picsum.photos/seed/dark-clay-ceramic-vessel/700/840",
      },
    ],
  },
  {
    id: "waffle-belgian-throw",
    title: "Heavy Loom Linen Blanket",
    category: "textiles",
    material: "Linen",
    price: 240,
    inStock: true,
    popularity: 88,
    dimensions: "150 × 220 cm",
    description: "440gsm stonewashed flax from Flanders with deep honeycomb structure.",
    variants: [
      {
        name: "Oatmeal",
        colorClass: "bg-[#d8cfbe]",
        image: "https://picsum.photos/seed/draped-linen-throw-blanket/700/840",
      },
      {
        name: "Umber",
        colorClass: "bg-[#7c5f49]",
        image: "https://picsum.photos/seed/folded-textured-linen-textile/700/840",
      },
    ],
  },
  {
    id: "halo-pendant-light",
    title: "Discoid Sconce & Pendant",
    category: "lighting",
    material: "Smoked Glass",
    price: 420,
    inStock: false,
    popularity: 76,
    dimensions: "35 × 12 × 35 cm",
    description: "Mouth-blown grey glass disk reflecting an integrated dim-to-warm module.",
    variants: [
      {
        name: "Smoke Grey",
        colorClass: "bg-[#717375]",
        image: "https://picsum.photos/seed/mouth-blown-glass-pendant-lamp/700/840",
      },
      {
        name: "Amber Veil",
        colorClass: "bg-[#a67c52]",
        image: "https://picsum.photos/seed/amber-glass-modern-lamp/700/840",
      },
    ],
  },
  {
    id: "kyoto-matcha-bowl",
    title: "Faceted Chawan Bowl",
    category: "ceramics",
    material: "Stoneware",
    price: 110,
    inStock: true,
    popularity: 84,
    dimensions: "12 × 12 × 8 cm",
    description: "Carved faceted perimeter fired in an anagama kiln for subtle wood-ash flash.",
    variants: [
      {
        name: "Ash Grey",
        colorClass: "bg-[#b8b3a8]",
        image: "https://picsum.photos/seed/faceted-ceramic-chawan-tea-bowl/700/840",
      },
      {
        name: "Burnt Ochre",
        colorClass: "bg-[#8a4e32]",
        image: "https://picsum.photos/seed/wood-fired-clay-tea-bowl/700/840",
      },
    ],
  },
  {
    id: "raw-spun-cushion",
    title: "Handspun Wool & Linen Pillow",
    category: "textiles",
    material: "Linen",
    price: 135,
    inStock: true,
    popularity: 81,
    dimensions: "50 × 50 cm",
    description: "Woven on manual shuttle looms with organic down feather insert included.",
    variants: [
      {
        name: "Natural Flax",
        colorClass: "bg-[#cfc6b5]",
        image: "https://picsum.photos/seed/woven-linen-cushion-interior/700/840",
      },
      {
        name: "Raw Indigo",
        colorClass: "bg-[#3e4f59]",
        image: "https://picsum.photos/seed/linen-cushion-natural-texture/700/840",
      },
    ],
  },
  {
    id: "machined-brass-candlestick",
    title: "Monolith Candlestick Pair",
    category: "lighting",
    material: "Cast Brass",
    price: 180,
    inStock: true,
    popularity: 90,
    dimensions: "7 × 7 × 19 cm",
    description: "Turned from solid unlacquered brass alloy designed to develop natural patination.",
    variants: [
      {
        name: "Raw Brass",
        colorClass: "bg-[#c5ab6d]",
        image: "https://picsum.photos/seed/solid-brass-candle-holders/700/840",
      },
    ],
  },
  {
    id: "slab-stoneware-tray",
    title: "Architectural Catchall Slab",
    category: "ceramics",
    material: "Stoneware",
    price: 125,
    inStock: true,
    popularity: 74,
    dimensions: "32 × 18 × 3 cm",
    description: "Pressed stoneware dish with stepped bevels for entry tables or washroom essentials.",
    variants: [
      {
        name: "Chalk Matte",
        colorClass: "bg-[#e5dfd5]",
        image: "https://picsum.photos/seed/ceramic-tray-catchall-minimal/700/840",
      },
      {
        name: "Basalt",
        colorClass: "bg-[#302f2d]",
        image: "https://picsum.photos/seed/dark-slate-ceramic-dish/700/840",
      },
    ],
  },
  {
    id: "merino-crepe-throw",
    title: "Highland Merino Crepe Wrap",
    category: "textiles",
    material: "Linen",
    price: 285,
    inStock: false,
    popularity: 69,
    dimensions: "135 × 190 cm",
    description: "Superfine worsted wool yarn blended with crisp dry-twist linen cord.",
    variants: [
      {
        name: "Dune",
        colorClass: "bg-[#cebfac]",
        image: "https://picsum.photos/seed/folded-wool-textile-tactile/700/840",
      },
    ],
  },
]
