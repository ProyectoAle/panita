'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DEMO_FRAGANCIAS, DEMO_RESENAS } from '@/lib/demo-data'
import { getFragranceImage, getHeroBackground } from '@/lib/images'
import { CinematicHero } from '@/components/CinematicHero'
import { FragranceCard } from '@/components/ui/FragranceCard'
import { ReviewCard } from '@/components/ui/ReviewCard'
import { Search } from 'lucide-react'

const TRENDING_TABS = ['Populares', 'Árabe', 'Nicho', 'En Bissoux']

export default function Home() {
  const [activeTab, setActiveTab] = useState('Populares')

  const trendingFragancias = (() => {
    switch (activeTab) {
      case 'Árabe': return DEMO_FRAGANCIAS.filter(f => f.categoria === 'arabe')
      case 'Nicho': return DEMO_FRAGANCIAS.filter(f => f.categoria === 'nicho')
      case 'En Bissoux': return DEMO_FRAGANCIAS.filter(f => f.precioPYG.bissoux !== null)
      default: return [...DEMO_FRAGANCIAS].sort((a, b) => b.metricas.rating - a.metricas.rating)
    }
  })()

  const disponiblesPY = DEMO_FRAGANCIAS.filter(f => f.disponiblePY).slice(0, 4)

  return (
    <main className="overflow-x-hidden bg-white selection:bg-black selection:text-white">

      {/* ── HERO 1 — PRINCIPAL ── */}
      <CinematicHero
        height="100vh"
        bgColor="black"
        bgImage={getHeroBackground('dark luxury perfume night')}
        bgImageOverlay={0.5}
        productImage={getFragranceImage('Sauvage', 'Dior', '800x800')}
        productSize={480}
        backdropText="BISSOUX"
        overline="LA REFERENCIA DE PERFUMERÍA EN PARAGUAY"
        headline={"Una fragancia\npara cada historia."}
        subheadline={"37.000+ fragancias · Comunidad paraguaya ·\nTienda oficial"}
        ctaText="Explorar catálogo"
        ctaHref="/enciclopedia"
        ctaStyle="outline-white"
        textPosition="left"
        productPosition="right"
      >
        <div className="relative max-w-md mt-6 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 group-focus-within:text-white transition-colors" />
          <input 
            type="text" 
            placeholder="Buscar fragancias, notas, marcas..."
            className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder:text-white/50 px-12 py-3 focus:outline-none focus:border-white transition-all font-sans text-sm rounded-none"
          />
        </div>
      </CinematicHero>

      {/* ── STRIP DE CONFIANZA ── */}
      <div className="bg-white border-b border-[#E8E8E8] h-[80px] flex items-center">
        <div className="max-w-7xl mx-auto px-4 w-full flex flex-col md:flex-row justify-between items-center gap-4">
          {['37.000+ FRAGANCIAS', 'COMUNIDAD PARAGUAYA', '3 MÉTODOS DE PAGO', 'ENVÍOS A TODO EL PAÍS'].map((item, i) => (
            <div key={item} className="flex items-center">
              <span className="font-sans text-[12px] tracking-[0.2em] uppercase text-black font-medium">{item}</span>
              {i < 3 && <div className="hidden md:block w-px h-4 bg-[#E8E8E8] mx-8" />}
            </div>
          ))}
        </div>
      </div>

      {/* ── HERO 2 — FRAGANCIAS DESTACADAS ── */}
      <CinematicHero
        height="80vh"
        bgColor="white"
        productImage={getFragranceImage('Good Girl', 'Carolina Herrera', '800x800')}
        productSize={380}
        backdropText="TENDENCIAS"
        overline="ESTA SEMANA EN PARAGUAY"
        headline="Las más buscadas."
        textPosition="left"
        productPosition="right"
      />
      
      <section className="bg-white pb-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-4 mb-10 overflow-x-auto pb-2 border-b border-[#E8E8E8]">
            {TRENDING_TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-sans tracking-wide transition-all relative whitespace-nowrap ${
                  activeTab === tab ? 'text-black font-medium' : 'text-gray-400 hover:text-black'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 w-full h-px bg-black"></span>
                )}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingFragancias.slice(0, 4).map(f => (
              <FragranceCard key={f.id} fragancia={f} />
            ))}
          </div>
        </div>
      </section>

      {/* ── HERO 3 — FINDER CTA ── */}
      <CinematicHero
        height="90vh"
        bgColor="black"
        bgImage={getHeroBackground('perfume mist fog elegant')}
        bgImageOverlay={0.6}
        productImage={getFragranceImage('Flowerbomb', 'Viktor Rolf', '800x800')}
        productSize={360}
        backdropText="FINDER"
        overline="¿NO SABÉS QUÉ ELEGIR?"
        headline={"Encontrá tu perfume\nideal en 5 preguntas."}
        ctaText="Iniciar quiz"
        ctaHref="/finder"
        ctaStyle="outline-white"
        textPosition="center"
        productPosition="center"
      >
        <div className="flex justify-center mt-6">
          <Link href="/asistente" className="font-sans text-[12px] tracking-wide text-white/70 hover:text-white border-b border-white/30 hover:border-white pb-1 transition-all">
            O hablar con el asistente de IA →
          </Link>
        </div>
      </CinematicHero>

      {/* ── HERO 4 — DISPONIBLES EN PARAGUAY ── */}
      <CinematicHero
        height="80vh"
        bgColor="white"
        productImage={getFragranceImage('Oud for Glory', 'Lattafa', '800x800')}
        productSize={340}
        backdropText="PARAGUAY"
        overline="STOCK CONFIRMADO"
        headline="Conseguilos ahora."
        subheadline="Envíos desde Ciudad del Este a todo el país"
        textPosition="right"
        productPosition="left"
      />
      
      <section className="bg-white pb-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {disponiblesPY.map(f => (
              <FragranceCard key={f.id} fragancia={f} />
            ))}
          </div>
        </div>
      </section>

      {/* ── HERO 5 — CATEGORÍAS (3 paneles) ── */}
      <section className="h-screen w-full flex flex-col md:flex-row bg-black">
        {/* Panel Diseñador */}
        <Link href="/enciclopedia?categoria=diseñador" className="relative flex-1 group overflow-hidden border-r border-[#2A2A2A] transition-[flex] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:flex-[1.5]">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${getHeroBackground('designer perfume luxury')})` }} />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif font-bold text-white/[0.04] text-[8vw] select-none z-10 w-full">DISEÑADOR</div>
             <img src={getFragranceImage('Bleu de Chanel', 'Chanel', '600x600')} alt="Diseñador" className="w-48 relative z-20 mb-8 transition-transform duration-700 group-hover:-translate-y-4" />
             <span className="font-sans text-[11px] tracking-[0.3em] text-white border border-white/30 px-6 py-2 uppercase relative z-20">Diseñador</span>
          </div>
        </Link>
        {/* Panel Árabe */}
        <Link href="/enciclopedia?categoria=arabe" className="relative flex-1 group overflow-hidden border-r border-[#2A2A2A] transition-[flex] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:flex-[1.5]">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${getHeroBackground('arabic oud perfume')})` }} />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif font-bold text-white/[0.04] text-[8vw] select-none z-10 w-full">ÁRABE</div>
             <img src={getFragranceImage('Amber Oud', 'Al Haramain', '600x600')} alt="Árabe" className="w-48 relative z-20 mb-8 transition-transform duration-700 group-hover:-translate-y-4" />
             <span className="font-sans text-[11px] tracking-[0.3em] text-white border border-white/30 px-6 py-2 uppercase relative z-20">Árabe</span>
          </div>
        </Link>
        {/* Panel Nicho */}
        <Link href="/enciclopedia?categoria=nicho" className="relative flex-1 group overflow-hidden transition-[flex] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:flex-[1.5]">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${getHeroBackground('niche perfume artisan')})` }} />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif font-bold text-white/[0.04] text-[8vw] select-none z-10 w-full">NICHO</div>
             <img src={getFragranceImage('Aventus', 'Creed', '600x600')} alt="Nicho" className="w-48 relative z-20 mb-8 transition-transform duration-700 group-hover:-translate-y-4" />
             <span className="font-sans text-[11px] tracking-[0.3em] text-white border border-white/30 px-6 py-2 uppercase relative z-20">Nicho</span>
          </div>
        </Link>
      </section>

      {/* ── HERO 6 — RESEÑAS COMUNIDAD ── */}
      <CinematicHero
        height="80vh"
        bgColor="white"
        productImage={getFragranceImage('Black Opium', 'YSL', '800x800')}
        productSize={320}
        backdropText="COMUNIDAD"
        overline="LO QUE DICE PARAGUAY"
        headline={"Reseñas reales,\nde tu comunidad."}
        textPosition="left"
        productPosition="right"
      />

      <section className="bg-white pb-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#E8E8E8]">
          {DEMO_RESENAS.slice(0,3).map(r => (
            <ReviewCard 
              key={r.id} 
              username={r.usuario.username} 
              ciudad={r.usuario.ciudad || "Asunción"} 
              rating={r.rating} 
              texto={r.texto} 
            />
          ))}
        </div>
      </section>

      {/* ── HERO 7 — TIENDA BISSOUX CTA ── */}
      <CinematicHero
        height="100vh"
        bgColor="black"
        bgImage={getHeroBackground('perfume store luxury dark')}
        bgImageOverlay={0.55}
        productImage={getFragranceImage('Sauvage', 'Dior', '800x800')}
        productSize={460}
        backdropText="TIENDA"
        overline="TIENDA OFICIAL BISSOUX"
        headline={"Originales y dupes\npremium."}
        subheadline={"Perfumes de nicho, diseñador y árabe.\nEnvíos a todo Paraguay."}
        ctaText="Ver tienda"
        ctaHref="/tienda"
        ctaStyle="outline-white"
        textPosition="left"
        productPosition="right"
      >
        <ul className="mt-8 space-y-3 font-sans text-[13px] text-white/80">
          <li className="flex items-center gap-3"><span className="text-white">✦</span> Originales garantizados</li>
          <li className="flex items-center gap-3"><span className="text-white">✦</span> Dupes premium seleccionados</li>
          <li className="flex items-center gap-3"><span className="text-white">✦</span> Tarjeta · Transferencia · Efectivo</li>
        </ul>
      </CinematicHero>

      {/* ── HERO 8 — INSTAGRAM ── */}
      <section className="bg-white min-h-[70vh] flex flex-col items-center justify-center py-20 px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-[80px] leading-none text-black mb-4 hover:opacity-70 transition-opacity">
            <a href="https://instagram.com/bissoux.py" target="_blank" rel="noreferrer">@bissoux.py</a>
          </h2>
          <p className="font-sans text-[15px] text-gray-500 tracking-wide">
            Seguinos para inspiración diaria
          </p>
        </div>
        
        <div className="w-full max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0 border border-[#E8E8E8]">
          {Array.from({ length: 6 }).map((_, i) => (
            <a key={i} href="https://instagram.com/bissoux.py" target="_blank" rel="noreferrer" className="aspect-square relative group overflow-hidden bg-[#F5F5F5] border-[0.5px] border-[#E8E8E8]">
              <img 
                src={getHeroBackground('perfume flatlay')} 
                alt="Instagram post" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-sans text-xs tracking-widest uppercase border border-white px-4 py-2">
                  Ver en IG
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

    </main>
  )
}
