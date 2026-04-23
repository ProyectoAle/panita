'use client'

import { useState } from 'react'
import { DEMO_FRAGANCIAS } from '@/lib/demo-data'
import { getFragranceImage, HERO_IMAGES } from '@/lib/images'
import { CinematicHero } from '@/components/CinematicHero'
import { ProductCard } from '@/components/ui/ProductCard'

export default function CatalogoPage() {
  const [categoria, setCategoria] = useState('Todas')
  const productos = DEMO_FRAGANCIAS.filter(f => f.precioPYG.bissoux !== null)

  const categorias = ['Todas', 'Diseñador', 'Nicho', 'Árabe', 'Dupe']
  
  // Dividimos para poner el banner en el medio
  const firstHalf = productos.slice(0, 4)
  const secondHalf = productos.slice(4)

  return (
    <main className="bg-white min-h-screen">
      
      {/* ── HERO 1 ── */}
      <CinematicHero
        height="80vh"
        bgColor="white"
        productImage={getFragranceImage('Bleu de Chanel', 'Chanel', '800x800')}
        productSize={420}
        backdropText="CATÁLOGO"
        overline="TIENDA BISSOUX"
        headline={"Todos nuestros\nperfumes."}
        textPosition="left"
        productPosition="right"
      />

      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row gap-12">
        {/* Sidebar Sticky */}
        <aside className="w-full md:w-[280px] shrink-0 md:sticky md:top-[100px] h-fit">
          <h3 className="font-serif text-[24px] text-black mb-6 border-b border-[#E8E8E8] pb-4">Filtros</h3>
          
          <div className="mb-8">
            <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-gray-500 mb-4">Categoría</h4>
            <div className="space-y-3 font-sans text-[13px] text-black">
              {categorias.map(cat => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="categoria" 
                    className="w-4 h-4 accent-black" 
                    checked={categoria === cat}
                    onChange={() => setCategoria(cat)}
                  />
                  <span className="group-hover:text-gray-500 transition-colors">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-8">
             <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase text-gray-500 mb-4">Género</h4>
             <div className="space-y-3 font-sans text-[13px] text-black">
               {['Masculino', 'Femenino', 'Unisex'].map(gen => (
                 <label key={gen} className="flex items-center gap-3 cursor-pointer group">
                   <input type="checkbox" className="w-4 h-4 accent-black" />
                   <span className="group-hover:text-gray-500 transition-colors">{gen}</span>
                 </label>
               ))}
             </div>
          </div>

          <button className="w-full bg-black text-white font-sans text-[11px] tracking-[0.1em] uppercase py-3 hover:bg-[#1A1A1A] transition-colors rounded-none">
            Aplicar Filtros
          </button>
        </aside>

        {/* Main Area */}
        <div className="flex-1 flex flex-col gap-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {firstHalf.map(f => (
              <ProductCard key={f.id} fragancia={f} />
            ))}
          </div>

          {/* ── BANNER INTERMEDIO ── */}
          <div className="my-8">
            <CinematicHero
              height="50vh"
              bgColor="white"
              productImage={getFragranceImage('Good Girl', 'Carolina Herrera', '800x800')}
              productSize={300}
              backdropText="BISSOUX"
              overline="CIUDAD DEL ESTE · PARAGUAY"
              headline={"Originales\ngarantizados."}
              ctaText="Sobre nosotros"
              ctaHref="/sobre-nosotros"
              ctaStyle="outline-black"
              textPosition="left"
              productPosition="right"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {secondHalf.map(f => (
              <ProductCard key={f.id} fragancia={f} />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
