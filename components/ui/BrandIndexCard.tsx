'use client'

import Link from 'next/link'

interface BrandIndexCardProps {
  slug: string
  nombre: string
  totalFragancias: number
  index: number
}

export function BrandIndexCard({ slug, nombre, totalFragancias, index }: BrandIndexCardProps) {
  return (
    <Link
      href={`/enciclopedia/marcas/${slug}`}
      style={{
        animation: `fadeInUp 0.5s ease-out forwards`,
        animationDelay: `${index * 0.04}s`,
        opacity: 0,
      }}
      className="group relative bg-white border border-border overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-black hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)]"
    >
      {/* Badge count */}
      <div className="absolute top-3 right-3 z-10 bg-black text-white px-3 py-1 flex items-center justify-center">
        <span className="font-mono text-[11px] font-bold tracking-widest">
          {totalFragancias}
        </span>
      </div>

      {/* Contenido */}
      <div className="aspect-square flex flex-col items-center justify-center p-6 text-center relative">
        {/* Efecto background de fondo */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.02)_0%,rgba(0,0,0,0)_100%)] group-hover:bg-[linear-gradient(135deg,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0)_100%)] transition-all duration-300" />

        {/* Texto */}
        <div className="relative z-10">
          <h3 className="font-serif text-[32px] leading-tight text-black group-hover:text-gray-700 transition-colors duration-300 mb-4">
            {nombre}
          </h3>
          <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-gray-400 group-hover:text-black transition-colors duration-300">
            Explorar
          </p>
        </div>

        {/* Línea decorativa inferior */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-0 h-px bg-black group-hover:w-12 transition-all duration-300" />
      </div>
    </Link>
  )
}

