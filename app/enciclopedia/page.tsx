import { Suspense } from 'react'
import { CinematicHero } from '@/components/CinematicHero'
import { EnciclopediaBrowser } from '@/components/enciclopedia/EnciclopediaBrowser'
import { getFragranceImage } from '@/lib/images'

export const metadata = {
  title: 'Enciclopedia · Bissoux',
  description: 'Explorá miles de fragancias y marcas en la enciclopedia de Bissoux.',
}

export default function EnciclopediaPage() {
  return (
    <main className="bg-white text-black min-h-screen">
      <CinematicHero
        height="80vh"
        bgColor="white"
        productImage={getFragranceImage("La Nuit de l'Homme", 'YSL', '800x800')}
        productSize={380}
        backdropText="ENCICLOPEDIA"
        overline="EL ARCHIVO BISSOUX"
        headline={'Explorá.\nDescubrí.\nAprendé.'}
        textPosition="left"
        productPosition="right"
      />

      <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16 font-sans text-gray-500">Cargando…</div>}>
        <EnciclopediaBrowser />
      </Suspense>
    </main>
  )
}
