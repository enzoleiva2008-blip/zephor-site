import { Inter } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import Navbar from '@/components/Navbar'
import CartSidebar from '@/components/CartSidebar'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata = {
  title: 'ZEPHOR — Beyond Ordinary',
  description: 'Streetwear premium para quem nasceu para sair do comum. Tênis, camisetas, moletons e acessórios.',
  keywords: 'zephor, streetwear, tênis, camisetas, moda urbana, beyond ordinary',
  openGraph: {
    title: 'ZEPHOR — Beyond Ordinary',
    description: 'Streetwear premium para quem nasceu para sair do comum.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body suppressHydrationWarning>
        <CartProvider>
          <Navbar />
          <CartSidebar />
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
