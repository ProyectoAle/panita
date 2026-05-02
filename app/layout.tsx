import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { BeamsBackground } from '@/components/ui/beams-background'

export const metadata: Metadata = {
  title: 'BISSOUX — Una fragancia para cada historia.',
  description: 'La referencia de perfumería en Paraguay',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning style={{ background: '#F8F8F8' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap" rel="stylesheet" />
      </head>
      <body
        suppressHydrationWarning
        style={{
          background: 'linear-gradient(135deg, #F8F8F8 0%, #E8E8E8 50%, #D8D8D8 100%)',
          margin: 0,
          padding: 0,
          minHeight: '100vh',
          color: '#1A1A1A',
        }}
      >
        <BeamsBackground />
        <CustomCursor />
        <Navbar />
        <main style={{ position: 'relative', zIndex: 10 }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

