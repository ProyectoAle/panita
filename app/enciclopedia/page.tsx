'use client'

import { useState, useMemo } from 'react'
import { DEMO_FRAGANCIAS } from '@/lib/demo-data'
import { getFragranceImage, HERO_IMAGES } from '@/lib/images'
import { CinematicHero } from '@/components/CinematicHero'
import { FragranceCard } from '@/components/ui/FragranceCard'
import { Fragancia } from '@/types/perfume'
import { Search } from 'lucide-react'

const GENEROS = ['Masculino', 'Femenino', 'Unisex']
const CATEGORIAS_CHECK = ['Diseñador', 'Nicho', 'Árabe', 'Dupe']

export default function EnciclopediaPage() {
  const [search, setSearch] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const [genero, setGenero] = useState('Todos')

  const fragancias = useMemo<Fragancia[]>(() => {
    let list = [...DEMO_FRAGANCIAS]
    
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(f => f.nombre.toLowerCase().includes(q) || f.marca.nombre.toLowerCase().includes(q))
    }

    if (categoria !== 'Todas') {
      list = list.filter(f => f.categoria.toLowerCase() === categoria.toLowerCase())
    }

    if (genero !== 'Todos') {
      list = list.filter(f => f.genero.toLowerCase() === genero.toLowerCase())
    }

    return list
  }, [search, categoria, genero])

  return (
    <main className="bg-white min-h-screen">
      
      {/* ── HERO 1 ── */}
      <CinematicHero
        height="80vh"
        bgColor="white"
        productImage={getFragranceImage("La Nuit de l'Homme", "YSL", "800x800")}
        productSize={380}
        backdropText="ENCICLOPEDIA"
        overline="EL ARCHIVO BISSOUX"
        headline={"Explorá.\nDescubrí.\nAprendé."}
        textPosition="left"
        productPosition="right"
      />

      <div className="max-w-7xl mx-auto px-4 py-16">
        
        {/* Search Bar */}
        <div className="mb-16 border-b border-black flex items-center group relative overflow-hidden">
          <Search className="w-8 h-8 text-black opacity-50 group-focus-within:opacity-100 transition-opacity" />
          <input 
            type="text" 
            placeholder="Buscar por nombre, marca o nota..."
            className="w-full font-serif text-[32px] md:text-[48px] placeholder:text-black/30 text-black border-none focus:outline-none focus:ring-0 px-6 py-4 bg-transparent"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Horizontal Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16 pb-8 border-b border-[#E8E8E8]">
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-4">
              <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-gray-500">Categoría:</span>
              <div className="flex gap-4">
                {['Todas', ...CATEGORIAS_CHECK].map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setCategoria(cat)}
                    className={`font-sans text-[13px] ${categoria === cat ? 'text-black font-medium border-b border-black' : 'text-gray-400 hover:text-black'} transition-colors`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="w-px h-5 bg-[#E8E8E8] hidden md:block"></div>
            
            <div className="flex items-center gap-4">
              <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-gray-500">Género:</span>
              <div className="flex gap-4">
                {['Todos', ...GENEROS].map(gen => (
                  <button 
                    key={gen}
                    onClick={() => setGenero(gen)}
                    className={`font-sans text-[13px] ${genero === gen ? 'text-black font-medium border-b border-black' : 'text-gray-400 hover:text-black'} transition-colors`}
                  >
                    {gen}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <span className="font-sans text-[13px] text-gray-500">
            {fragancias.length} resultados
          </span>
        </div>

        {/* Grid */}
        {fragancias.length === 0 ? (
           <div className="text-center py-20">
             <p className="font-serif text-[40px] text-black mb-4">No encontramos nada.</p>
             <p className="font-sans text-gray-500">Probá con otra búsqueda o limpiá los filtros.</p>
             <button 
                onClick={() => { setSearch(''); setCategoria('Todas'); setGenero('Todos'); }}
                className="mt-8 border border-black px-8 py-3 font-sans text-[11px] tracking-[0.2em] uppercase text-black hover:bg-black hover:text-white transition-colors"
             >
               Limpiar Filtros
             </button>
           </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {fragancias.map(f => (
              <FragranceCard key={f.id} fragancia={f} />
            ))}
          </div>
        )}

      </div>
    </main>
  )
}
