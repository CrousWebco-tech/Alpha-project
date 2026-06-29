import type { Metadata } from 'next'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://alphaprojects.co.za'),
  title: 'Alpha Projects — Mechanical, Electrical, Plumbing & Construction',
  description:
    'Alpha Projects delivers professional, reliable and affordable mechanical, electrical, plumbing and construction solutions for industrial, commercial and residential needs across South Africa. 15+ years experience.',
  keywords:
    'mechanical, welding, electrical, plumbing, construction, vibracrete, aluminium, glass, rubbish removal, moving, South Africa, Alpha Projects',
  openGraph: {
    title: 'Alpha Projects — Serve With Excellence',
    description:
      'One team. Complete solutions. Mechanical, electrical, plumbing, construction & more.',
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Alpha Projects',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alpha Projects — Serve With Excellence',
    description: 'Mechanical, electrical, plumbing, construction & more.',
    images: ['/images/og-image.jpg'],
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
  maximumScale: 5.0,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="author" content="Alpha Projects" />
      </head>
      <body className="bg-alpha-navy text-alpha-white">
        <Navbar />
        <main className="relative overflow-hidden">{children}</main>
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  )
}
