import Link from 'next/link'
import { getBrandImage } from '@/lib/images'

interface BrandCardProps {
  nombre: string;
  pais: string;
  fraganciasCount: number;
  slug: string;
}

export function BrandCard({ nombre, pais, fraganciasCount, slug }: BrandCardProps) {
  return (
    <Link href={`/enciclopedia/marcas/${slug}`} className="block group">
      <div className="bg-white border border-border transition-all duration-400 ease-out hover:-translate-y-1 hover:border-sapphire hover:shadow-[0_16px_48px_rgba(27,55,96,0.12)] overflow-hidden">
        <div className="aspect-[3/2] relative bg-gray-light overflow-hidden">
          <img 
            src={getBrandImage(nombre)} 
            alt={nombre} 
            className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
        </div>
        <div className="p-5 flex flex-col items-center justify-center text-center bg-white">
          <h3 className="font-serif text-[24px] text-black mb-1">{nombre}</h3>
          <p className="font-sans text-[12px] text-gray-500">
            {pais} · {fraganciasCount} fragancias
          </p>
        </div>
      </div>
    </Link>
  )
}
