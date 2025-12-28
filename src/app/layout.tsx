import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Square Face Generator: Best Blocky & Minecraft Style Avatar Makers (2025)',
  description: 'Create your viral square face avatar online for free. Best selection of blocky, Minecraft, and pixel art style face generators.',
  keywords: 'Square Face Generator, Square Face Maker, Blocky Face Creator, Square Avatar Generator, Minecraft avatar maker, Pixel art face generator, Steve style character creator, Picrew square face links',
  authors: [{ name: 'Square Face Generator Team' }],
  creator: 'Square Face Generator Team',
  publisher: 'Square Face Generator',
  metadataBase: new URL('https://squarefacegenerator.com'),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Square Face Generator: Best Blocky & Minecraft Style Avatar Makers (2025)',
    description: 'Create your viral square face avatar online for free. Best selection of blocky, Minecraft, and pixel art style face generators.',
    type: 'website',
    url: '/',
    siteName: 'Square Face Generator',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Square Face Generator',
      },
    ],
  },
  twitter: {
    title: 'Square Face Generator: Best Blocky & Minecraft Style Avatar Makers (2025)',
    description: 'Create your viral square face avatar online for free. Best selection of blocky, Minecraft, and pixel art style face generators.',
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen">
        {children}
        {/* Schema Markup */}
        <script
          type="application/ld+json"
          suppressHydrationWarning
        >
          {
            JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              'itemListElement': [
                {
                  '@type': 'ListItem',
                  'position': 1,
                  'name': 'Minecraft Style Block Maker',
                  'url': '/#minecraft-style'
                },
                {
                  '@type': 'ListItem',
                  'position': 2,
                  'name': 'Retro Pixel Square Face',
                  'url': '/#retro-pixel'
                },
                {
                  '@type': 'ListItem',
                  'position': 3,
                  'name': 'Anime Cube Face Creator',
                  'url': '/#anime-cube'
                },
                {
                  '@type': 'ListItem',
                  'position': 4,
                  'name': 'Gaming Profile Picture Maker',
                  'url': '/#gaming-profile'
                },
                {
                  '@type': 'ListItem',
                  'position': 5,
                  'name': 'Minimalist Blocky Avatar',
                  'url': '/#minimalist-blocky'
                }
              ]
            })
          }
        </script>
      </body>
    </html>
  )
}