import Link from 'next/link'
import { Fragancia } from '@/types/perfume'
import { formatPYG } from '@/lib/utils'
import { Star } from 'lucide-react'

interface ProductCardProps {
  fragancia: Fragancia;
}

export function ProductCard({ fragancia }: ProductCardProps) {
  // Determine if it's original or dupe based on category or logic. For demo, we'll randomize or use category.
  const isDupe = fragancia.categoria.toLowerCase() === 'dupe';
  const badgeText = isDupe ? 'DUPE PREMIUM' : 'ORIGINAL';

  return (
    <div className="bg-white border border-[#E8E8E8] overflow-hidden flex flex-col h-full transition-all duration-400 ease-out hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] group">
      <Link href={`/catalogo/${fragancia.slug}`} className="block relative">
        {/* Image Container */}
        <div className="aspect-square relative bg-white flex items-center justify-center p-6 border-b border-[#E8E8E8]">
           <div className="absolute top-3 left-3 z-20 border border-black bg-white px-2 py-1 text-black font-sans text-[9px] tracking-[0.1em] uppercase font-bold">
            {badgeText}
          </div>
          <img 
            src={fragancia.imagen} 
            alt={fragancia.nombre} 
            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 bg-white">
        <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-gray-500 mb-1">{fragancia.marca.nombre}</p>
        <Link href={`/catalogo/${fragancia.slug}`}>
          <h3 className="font-serif text-[22px] leading-tight text-black mb-1 line-clamp-1 hover:opacity-70 transition-opacity">{fragancia.nombre}</h3>
        </Link>
        
        <p className="font-sans text-[12px] text-gray-400 mb-4">
          {fragancia.familia} · {fragancia.concentracion}
        </p>

        <div className="mt-auto mb-4 flex flex-col gap-2">
           <span className="font-mono text-[18px] font-bold text-black">
            {formatPYG(fragancia.precioPYG.bissoux || fragancia.precioPYG.min)}
          </span>
          <span className="font-sans text-[12px] text-gray-500">
            {fragancia.disponiblePY ? '✓ En stock' : '⚡ Últimas unidades'}
          </span>
        </div>

        <button className="w-full bg-black text-white py-3 font-sans text-[11px] tracking-[0.1em] uppercase font-medium hover:bg-[#1A1A1A] transition-colors rounded-none">
          Agregar al Carrito
        </button>
      </div>
    </div>
  )
}
