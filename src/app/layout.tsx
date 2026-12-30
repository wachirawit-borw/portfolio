import './globals.css'
import type { ReactNode } from 'react'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'ZURFRK | Wachirawit Borwonsuk',
  description: 'Wachirawit Borwonsuk | AI Evaluation & Content Quality Assurance in Bangkok, Thailand.',
  keywords: ['Wachirawit Borwonsuk', 'AI evaluation', 'content moderation', 'ad quality review', 'portfolio', 'content quality assurance', 'ZURFRK'],
  openGraph: {
    title: 'ZURFRK | Wachirawit Borwonsuk',
    description: 'Explore my work in Thai content moderation, ad quality review and AI response evaluation, along with my personal web projects.',
    url: 'https://zurfrk.vercel.app',
    siteName: 'Wachirawit Borwonsuk Portfolio',
    images: [
      {
        url: '/pictures/og-image.webp',
        width: 1200,
        height: 524,
        alt: 'Wachirawit Borwonsuk Portfolio Website',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/pictures/favicon.ico',
    shortcut: '/pictures/favicon.ico',
    apple: '/pictures/favicon.ico',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="!scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
