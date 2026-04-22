'use client'

import { useMemo } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { DEMO_FRAGANCIAS } from '@/lib/demo-data'
import { CinematicHero } from '@/components/CinematicHero'
import { FragranceCard } from '@/components/ui/FragranceCard'

export default function MarcaPage() {
  const { slug } = useParams<{ slug: string }>()

  const fragancias = useMemo(() => {
    return DEMO_FRAGANCIAS.filter(f => f.marca.slug === slug)
  }, [slug])

  const marca = fragancias[0]?.marca

  if (!marca) {
    return (
      <div className="min-h-screen pt-40 text-center">
        <h1 className="font-serif text-4xl text-black">Marca no encontrada</h1>
        <Link href="/enciclopedia" className="text-gray-500 mt-4 block underline">Volver a la enciclopedia</Link>
      </div>
    )
  }

  return (
    <main className="bg-white min-h-screen">
      <CinematicHero
        height="60vh"
        bgColor="black"
        productImage=""
        backdropText={marca.nombre.toUpperCase()}
        overline="CASA PERFUMISTA"
        headline={marca.nombre}
        textPosition="center"
      >
        <p className="mt-4 font-sans text-[11px] tracking-[0.2em] uppercase text-gray-400">
          Origen: {marca.pais}
        </p>
      </CinematicHero>

      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="flex justify-between items-end border-b border-[#E8E8E8] pb-6 mb-12">
          <h2 className="font-serif text-[32px] text-black">Colección</h2>
          <span className="font-sans text-[11px] tracking-widest text-gray-500 uppercase">
            {fragancias.length} fragancias
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fragancias.map(f => (
            <FragranceCard key={f.id} fragancia={f} />
          ))}
        </div>
      </div>
    </main>
  )
}
