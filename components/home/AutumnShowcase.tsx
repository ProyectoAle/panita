import Link from 'next/link'
import { Star } from 'lucide-react'
import { Fragancia } from '@/types/perfume'
import { formatPYG } from '@/lib/utils'

interface AutumnShowcaseProps {
  fragancias: Fragancia[]
}

export function AutumnShowcase({ fragancias }: AutumnShowcaseProps) {
  return (
    <section className="py-20 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 sm:gap-0 mb-8">
          <div>
            <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-gray-mid mb-2">
              Paraguay · Otoño 2025
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-black leading-tight">
              La estación del ámbar.
            </h2>
            <p className="font-sans text-[12px] text-gray-mid mt-2">
              Notas cálidas para los primeros fríos — oud, cedro, especias y resinas.
            </p>
          </div>
          <Link
            href="/enciclopedia"
            className="font-sans text-xs text-sapphire border-b border-sapphire pb-0.5 hover:text-sapphire-mid transition-colors shrink-0 w-fit"
          >
            Ver catálogo
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fragancias.map(f => (
            <Link
              key={f.id}
              href={`/enciclopedia/fragancias/${f.slug}`}
              className="block h-full group"
            >
              <div className="bg-white border border-border overflow-hidden flex flex-col h-full transition-all duration-400 ease-out hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(27,55,96,0.12)] hover:border-sapphire/30">

                {/* Image */}
                <div className="aspect-square relative bg-white flex items-center justify-center p-6 border-b border-border">
                  <img
                    src={f.imagen}
                    alt={f.nombre}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1 bg-white">
                  <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-gray-500 mb-1">{f.marca.nombre}</p>
                  <h3 className="font-serif text-[22px] leading-tight text-black mb-1 line-clamp-1">{f.nombre}</h3>
                  <p className="font-sans text-[12px] text-gray-400 mb-4">{f.familia} · {f.concentracion}</p>

                  <div className="flex items-center gap-1 mb-4">
                    <Star className="w-[14px] h-[14px] fill-sapphire text-sapphire" />
                    <span className="font-sans text-sm font-medium text-black">{f.metricas.rating}</span>
                    <span className="font-sans text-xs text-gray-400">({f.metricas.totalReseñas})</span>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                    <span className="font-sans text-[10px] tracking-wider uppercase border border-sapphire px-2 py-1 text-sapphire">
                      🍂 OTOÑO 2025
                    </span>
                    <span className="font-mono text-[16px] font-bold text-black">
                      {formatPYG(f.precioPYG.min)}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
