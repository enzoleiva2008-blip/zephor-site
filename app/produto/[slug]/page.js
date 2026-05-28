import ProductDetail from './ProductDetail'
import { products, getProduct } from '@/data/products'

export async function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const product = getProduct(slug)
  return {
    title: product ? `${product.name} — ZEPHOR` : 'Produto — ZEPHOR',
    description: product?.description,
  }
}

export default async function ProductPage({ params }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return <div className="min-h-screen flex items-center justify-center text-white/40">Produto não encontrado.</div>
  return <ProductDetail product={product} related={products.filter(p => p.slug !== slug).slice(0, 4)} />
}
