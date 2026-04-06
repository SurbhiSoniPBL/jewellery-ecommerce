import type { Metadata } from 'next'
import { Cormorant_Garamond, Geist } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/context/AuthContext'
import { CartProvider } from '@/context/CartContext'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-heading'
})

const geist = Geist({ 
  subsets: ['latin'],
  variable: '--font-body'
})

export const metadata: Metadata = {
  title: 'The Legacy Lathe | Premium Indian Jewellery',
  description: 'Discover exquisite handcrafted gold, silver and diamond jewellery. Custom designs, traditional craftsmanship, modern elegance.',
  keywords: 'jewellery, gold, silver, diamond, custom jewellery, Indian jewellery, wedding jewellery',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${geist.variable} font-body antialiased`}>
        <AuthProvider>
          <CartProvider>
            {children}
            <Toaster position="top-right" richColors />
          </CartProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
