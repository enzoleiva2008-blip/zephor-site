export const products = [
  {
    id: 1,
    slug: 'nike-air-force-1-07',
    name: "Tênis Nike Air Force 1 '07",
    brand: 'Nike',
    category: 'tenis',
    categoryLabel: 'Tênis',
    price: 699,
    originalPrice: 899,
    discount: 22,
    badge: 'Novo',
    badgeColor: 'white',
    images: ['/af1-1.webp', '/af1-2.webp', '/af1-3.webp', '/af1-4.webp', '/af1-5.webp'],
    sizes: [36, 36.5, 37.5, 38, 38.5, 39, 40, 40.5, 41, 42, 42.5, 43, 44, 44.5, 45],
    description: 'O ícone que nunca sai de moda. O Nike Air Force 1 \'07 combina o estilo clássico com conforto moderno. Com couro premium e amortecimento Air, este tênis é perfeito para quem quer elegância no dia a dia.',
    details: ['Couro premium no cabedal', 'Amortecimento Nike Air', 'Sola de borracha durável', 'Ilhós metálicos', 'Palmilha removível'],
    tags: ['streetwear', 'casual', 'classic', 'limited'],
    featured: true,
    inStock: true,
    rating: 4.9,
    reviews: 2847,
  },
  {
    id: 2,
    slug: 'oversized-tee-black',
    name: 'Oversized Tee',
    brand: 'Zephor',
    category: 'camisetas',
    categoryLabel: 'Camisetas',
    price: 189,
    originalPrice: null,
    badge: 'Mais Vendido',
    badgeColor: 'red',
    images: [null, null],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    description: 'A camiseta que define o streetwear moderno. Corte oversized com algodão 100% premium, lavagem especial e acabamento impecável.',
    details: ['100% algodão premium', 'Corte oversized', 'Lavagem especial', 'Acabamento costuras reforçadas'],
    tags: ['streetwear', 'casual', 'oversized'],
    featured: true,
    inStock: true,
    rating: 4.7,
    reviews: 1234,
    color: '#1a1a1a',
  },
  {
    id: 3,
    slug: 'heavy-hoodie-white',
    name: 'Heavy Hoodie',
    brand: 'Zephor',
    category: 'moletons',
    categoryLabel: 'Moletons',
    price: 349,
    originalPrice: 449,
    discount: 22,
    badge: 'Limitado',
    badgeColor: 'purple',
    images: [null, null],
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    description: 'Moletom pesado de alta qualidade. Tecido 400g com forro interno macio, perfeito para o inverno urbano.',
    details: ['Tecido 400g premium', 'Forro interno macio', 'Bolso canguru', 'Cordão ajustável', 'Punhos canelados'],
    tags: ['streetwear', 'winter', 'premium'],
    featured: true,
    inStock: true,
    rating: 4.8,
    reviews: 892,
    color: '#e8e8e8',
  },
  {
    id: 4,
    slug: 'tech-short-graphite',
    name: 'Tech Short',
    brand: 'Zephor',
    category: 'shorts',
    categoryLabel: 'Shorts',
    price: 229,
    originalPrice: null,
    badge: 'Novo',
    badgeColor: 'white',
    images: [null, null],
    sizes: ['P', 'M', 'G', 'GG'],
    description: 'Short técnico para o dia a dia urbano. Tecido performance com elastano, bolsos laterais e cintura ajustável.',
    details: ['Tecido performance com elastano', 'Bolsos laterais', 'Cintura ajustável', 'Secagem rápida'],
    tags: ['performance', 'urban', 'comfort'],
    featured: false,
    inStock: true,
    rating: 4.6,
    reviews: 567,
    color: '#555',
  },
]

export const categories = [
  { id: 1, name: 'Camisetas', slug: 'camisetas', count: 24, bg: 'from-zinc-900 to-zinc-800' },
  { id: 2, name: 'Moletons', slug: 'moletons', count: 18, bg: 'from-neutral-900 to-stone-800' },
  { id: 3, name: 'Tênis', slug: 'tenis', count: 12, bg: 'from-slate-900 to-slate-800' },
  { id: 4, name: 'Shorts', slug: 'shorts', count: 15, bg: 'from-zinc-800 to-zinc-700' },
  { id: 5, name: 'Acessórios', slug: 'acessorios', count: 30, bg: 'from-neutral-800 to-neutral-700' },
]

export function getProduct(slug) {
  return products.find(p => p.slug === slug)
}

export function getProductsByCategory(category) {
  if (category === 'todos') return products
  return products.filter(p => p.category === category)
}

export function getFeatured() {
  return products.filter(p => p.featured)
}
