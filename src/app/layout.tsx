import './globals.css'
import { Inter, Playfair_Display, Libre_Baskerville } from 'next/font/google'
import { Metadata } from 'next'

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap'
})

const playfair = Playfair_Display({ 
  subsets: ['latin'], 
  variable: '--font-playfair',
  display: 'swap'
})

const baskerville = Libre_Baskerville({ 
  weight: ['400', '700'],
  subsets: ['latin'], 
  variable: '--font-baskerville',
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'Georgie Kelsey | Exploring community, faith, and what it means to truly belong',
  description: 'Writer and community builder, co-founder of FOUNT Church NYC with Josh Kelsey.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${baskerville.variable}`}>
      <body className="bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  )
}
