import { products } from '@/data/products'
import CategoryClient from './CategoryClient'

const categoryMeta = {
  tenis: { title: 'Tênis', description: 'Os melhores tênis do streetwear premium.' },
  camisetas: { title: 'Camisetas', description: 'Camisetas oversized e premium da ZEPHOR.' },
  moletons: { title: 'Moletons', description: 'Moletons pesados para o inverno urbano.' },
  shorts: { title: 'Shorts', description: 'Shorts técnicos para o dia a dia.' },
}

export async function generateStaticParams() {
  return ['tenis', 'camisetas', 'moletons', 'shorts', 'acessorios'].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const meta = categoryMeta[slug]
  const title = meta ? `${meta.title} — ZEPHOR` : 'Categoria — ZEPHOR'
  return { title }
}

export default async function CategoryPage({ params }) {
  const { slug } = await params
  const filtered = slug === 'todos' ? products : products.filter((p) => p.category === slug)

  const labels = {
    tenis: 'Tênis',
    camisetas: 'Camisetas',
    moletons: 'Moletons',
    shorts: 'Shorts',
    acessorios: 'Acessórios',
  }

  return <CategoryClient products={filtered} label={labels[slug] || slug} slug={slug} />
}
