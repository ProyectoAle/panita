'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DEMO_GLOSARIO } from '@/lib/demo-data'
import { GlossaryCard } from '@/components/ui/GlossaryCard'

const TABS = ['Todos', 'estructura', 'intensidad', 'familias', 'arabe', 'mercado']

export default function GlosarioPage() {
  const [tabActiva, setTabActiva] = useState('Todos')

  const entradas = tabActiva === 'Todos'
    ? DEMO_GLOSARIO
    : DEMO_GLOSARIO.filter(e => e.categoria === tabActiva)

  return (
    <div className="min-h-screen pt-32 pb-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">

        <nav className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-400 mb-12 flex items-center gap-3">
          <Link href="/" className="hover:text-black transition-colors">Inicio</Link>
          <span>/</span>
          <Link href="/guia" className="hover:text-black transition-colors">Guía</Link>
          <span>/</span>
          <span className="text-black">Glosario</span>
        </nav>

        <div className="text-center mb-24 border-b border-[#E8E8E8] pb-16">
          <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-black border border-black px-4 py-2 mb-8 inline-block">
            Términos Técnicos
          </span>
          <h1 className="font-serif text-[48px] md:text-[64px] text-black mb-6">El Lenguaje Bissoux</h1>
          <p className="font-sans text-[13px] text-gray-500 uppercase tracking-widest max-w-2xl mx-auto">
            El vocabulario de la alta perfumería, sin pretensiones.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-16 justify-center">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setTabActiva(tab)}
              className={`px-6 py-3 font-sans text-[11px] tracking-[0.2em] uppercase transition-all border ${
                tabActiva === tab
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-gray-400 border-[#E8E8E8] hover:border-black hover:text-black'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-0 border-t border-l border-[#E8E8E8]">
          {entradas.map(e => (
            <div key={e.slug} className="border-r border-b border-[#E8E8E8]">
              <GlossaryCard termino={e.termino} pronunciacion={e.pronunciacion} definicion={e.definicion} ejemplo={e.ejemplo} />
            </div>
          ))}
        </div>

        {entradas.length === 0 && (
          <div className="text-center py-32 border border-[#E8E8E8] bg-[#F5F5F5] mt-8">
            <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-gray-400">Términos no encontrados.</p>
          </div>
        )}

        <div className="mt-24 text-center">
          <Link href="/guia" className="inline-block px-10 py-4 border border-black text-black font-sans text-[11px] tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-colors">
            Volver a la Guía
          </Link>
        </div>
      </div>
    </div>
  )
}
