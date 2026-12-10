import type { Metadata, Viewport } from 'next'
import './globals.css'

const siteUrl = 'https://www.nicolaedogotaru.com/'
const title = 'Nicolae Dogotaru | Ingénieur logiciel IA'
const description =
  'Nicolae Dogotaru, ingénieur logiciel IA. Je conçois des produits web et des systèmes d’IA, du développement à l’infrastructure en production.'
const socialImage = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: 'Nicolae Dogotaru — Ingénieur logiciel IA, produit, IA appliquée et infrastructure',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: siteUrl,
    siteName: 'Nicolae Dogotaru',
    locale: 'fr_FR',
    images: [socialImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [socialImage.url],
  },
}

export const viewport: Viewport = { themeColor: '#10100f' }

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
