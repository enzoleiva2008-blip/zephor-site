import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Products from './components/Products'
import About from './components/About'
import Drops from './components/Drops'
import Instagram from './components/Instagram'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-black min-h-screen noise">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Products />
        <About />
        <Drops />
        <Instagram />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
