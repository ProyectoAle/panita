import Link from 'next/link'
import { Fragancia } from '@/types/perfume'
import { formatPYG } from '@/lib/utils'
import { Star } from 'lucide-react'

interface FragranceCardProps {
  fragancia: Fragancia;
  matchScore?: number;
}

export function FragranceCard({ fragancia, matchScore }: FragranceCardProps) {
  return (
    <Link href={`/enciclopedia/fragancias/${fragancia.slug}`} className="block h-full group">
      <div className="bg-white border border-border overflow-hidden flex flex-col h-full transition-all duration-400 ease-out hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(27,55,96,0.12)] hover:border-sapphire/30">
        {/* Image Container */}
        <div className="aspect-square relative bg-white flex items-center justify-center p-6 border-b border-border">
          {matchScore && (
            <div className="absolute top-3 right-3 z-20 bg-sapphire px-3 py-1 text-white font-sans text-[10px] tracking-[0.1em] uppercase font-bold">
              Match: {matchScore}%
            </div>
          )}
          <img 
            src={fragancia.imagen} 
            alt={fragancia.nombre} 
            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1 bg-white">
          <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-gray-500 mb-1">{fragancia.marca.nombre}</p>
          <h3 className="font-serif text-[22px] leading-tight text-black mb-1 line-clamp-1">{fragancia.nombre}</h3>
          
          <p className="font-sans text-[12px] text-gray-400 mb-4">
            {fragancia.familia} · {fragancia.concentracion}
          </p>

          <div className="flex items-center gap-1 mb-4">
            <Star className="w-[14px] h-[14px] fill-sapphire text-sapphire" />
            <span className="font-sans text-sm font-medium text-black">{fragancia.metricas.rating}</span>
            <span className="font-sans text-xs text-gray-400">({fragancia.metricas.totalReseñas})</span>
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
            <span className={`font-sans text-[10px] tracking-wider uppercase px-2 py-1 border ${fragancia.disponiblePY ? 'border-sapphire text-sapphire' : 'border-gray-mid text-gray-mid'}`}>
              {fragancia.disponiblePY ? '🇵🇾 EN PY' : 'NO DISPONIBLE'}
            </span>
            <span className="font-mono text-[16px] font-bold text-black">
              {formatPYG(fragancia.precioPYG.min)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
