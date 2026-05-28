import Hero from '@/components/Hero'
import Categories from '@/components/Categories'
import NewArrivals from '@/components/NewArrivals'
import BrandSection from '@/components/BrandSection'
import StyleCarousel from '@/components/StyleCarousel'
import Newsletter from '@/components/Newsletter'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <NewArrivals />
      <BrandSection />
      <StyleCarousel />
      <Newsletter />
      <Footer />
    </main>
  )
}
