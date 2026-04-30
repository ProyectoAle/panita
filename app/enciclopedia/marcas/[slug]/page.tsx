'use client'

import { useMemo } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { DEMO_FRAGANCIAS, MARCAS_INFO } from '@/lib/demo-data'
import { FragranceCard } from '@/components/ui/FragranceCard'
import { ChevronRight } from 'lucide-react'

export default function MarcaPage() {
  const { slug } = useParams<{ slug: string }>()

  const fragancias = useMemo(() => {
    return DEMO_FRAGANCIAS.filter(f => f.marca.slug === slug)
  }, [slug])

  const marca = fragancias[0]?.marca
  const info = slug ? MARCAS_INFO[slug] : undefined

  if (!marca || !info) {
    return (
      <div className="min-h-screen pt-40 text-center">
        <h1 className="font-serif text-4xl text-black">Marca no encontrada</h1>
        <Link href="/enciclopedia" className="text-gray-500 mt-4 block underline">Volver a la enciclopedia</Link>
      </div>
    )
  }

  return (
    <main className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 pt-32 pb-6">
        <div className="flex items-center gap-2 font-sans text-[11px] tracking-[0.1em] uppercase text-gray-400">
          <Link href="/enciclopedia" className="hover:text-black transition-colors">Enciclopedia</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/enciclopedia" className="hover:text-black transition-colors">Marcas</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-black">{info.nombre}</span>
        </div>
      </div>

      {/* HERO EDITORIAL */}
      <section className="max-w-7xl mx-auto px-4 pt-12 pb-24 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-8">
            <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-gray-400 mb-6">
              CASA PERFUMISTA · DESDE {info.fundacion}
            </p>
            <h1 className="font-serif text-[clamp(64px,10vw,140px)] leading-[0.95] text-black mb-6">
              {info.nombre}
            </h1>
            <p className="font-serif italic text-[20px] text-gray-600 max-w-xl leading-relaxed">
              {info.filosofia}
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="border-t border-black pt-4">
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-400 mb-1">Sede</p>
              <p className="font-serif text-[18px] text-black">{info.sede}</p>
            </div>
            <div className="border-t border-border pt-4">
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-400 mb-1">Fundador</p>
              <p className="font-serif text-[18px] text-black">{info.fundador}</p>
            </div>
            <div className="border-t border-border pt-4">
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-400 mb-1">Origen</p>
              <p className="font-serif text-[18px] text-black">{info.pais}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN HISTORIA */}
      <section className="max-w-7xl mx-auto px-4 py-24 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-gray-400 mb-4">
              01 — Historia
            </p>
            <h2 className="font-serif text-[48px] leading-tight text-black">
              La casa.
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="font-serif text-[22px] leading-[1.7] text-black/80 first-letter:font-bold first-letter:text-[80px] first-letter:float-left first-letter:mr-4 first-letter:leading-[0.9] first-letter:font-serif first-letter:text-black">
              {info.historia}
            </p>
          </div>
        </div>
      </section>

      {/* PERFUMISTAS Y FRAGANCIAS ICÓNICAS */}
      <section className="max-w-7xl mx-auto px-4 py-24 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-gray-400 mb-4">
              02 — Maestros
            </p>
            <h3 className="font-serif text-[36px] leading-tight text-black mb-8">
              Perfumistas icónicos
            </h3>
            <ul className="space-y-3">
              {info.perfumistasIconicos.map((p, i) => (
                <li key={p} className="flex items-baseline gap-4 border-b border-border pb-3">
                  <span className="font-mono text-[10px] text-gray-400">0{i + 1}</span>
                  <span className="font-serif text-[20px] text-black">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-gray-400 mb-4">
              03 — Catálogo
            </p>
            <h3 className="font-serif text-[36px] leading-tight text-black mb-8">
              Fragancias icónicas
            </h3>
            <ul className="space-y-3">
              {info.fragranciasIconicas.map((f, i) => (
                <li key={f} className="flex items-baseline gap-4 border-b border-border pb-3">
                  <span className="font-mono text-[10px] text-gray-400">0{i + 1}</span>
                  <span className="font-serif text-[20px] text-black">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* GRID DE FRAGANCIAS DISPONIBLES */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="flex justify-between items-end border-b border-border pb-6 mb-12">
          <div>
            <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-gray-400 mb-4">
              04 — Colección
            </p>
            <h2 className="font-serif text-[48px] leading-tight text-black">
              En la enciclopedia
            </h2>
          </div>
          <span className="font-sans text-[11px] tracking-widest text-gray-500 uppercase">
            {fragancias.length} {fragancias.length === 1 ? 'fragancia' : 'fragancias'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fragancias.map(f => (
            <FragranceCard key={f.id} fragancia={f} />
          ))}
        </div>
      </section>
    </main>
  )
}
