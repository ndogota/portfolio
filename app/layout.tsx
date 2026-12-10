import type { Metadata, Viewport } from 'next'
import './globals.css'

const siteUrl = 'https://www.nicolaedogotaru.com/'
const description = 'Nicolae Dogotaru, ingénieur logiciel IA. Je construis des outils d’IA pour les produits et les équipes, du besoin à la mise en production.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Nicolae Dogotaru | Ingénieur logiciel IA',
  description,
  openGraph: {
    title: 'Nicolae Dogotaru | Ingénieur logiciel IA',
    description,
    type: 'website',
    url: siteUrl,
    siteName: 'Nicolae Dogotaru',
    locale: 'fr_FR',
  },
}

export const viewport: Viewport = { themeColor: '#10100f' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>
}
