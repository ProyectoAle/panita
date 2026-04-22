'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { DEMO_FRAGANCIAS, DEMO_RESENAS } from '@/lib/demo-data'
import { CinematicHero } from '@/components/CinematicHero'
import { FragranceCard } from '@/components/ui/FragranceCard'
import { ReviewCard } from '@/components/ui/ReviewCard'
import { formatPYG } from '@/lib/utils'
import { getFragranceImage } from '@/lib/images'

function AnimatedBar({ value, label, max = 10 }: { value: number; label: string; max?: number }) {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setWidth((value / max) * 100); obs.disconnect() }
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [value, max])

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between font-sans text-[11px] uppercase tracking-wider mb-2">
        <span className="text-gray-500">{label}</span>
        <span className="text-black font-mono font-bold">{value}/{max}</span>
      </div>
      <div className="h-[2px] bg-[#E8E8E8] w-full overflow-hidden">
        <div
          className="h-full bg-black transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  )
}

function AcordeBar({ nombre, porcentaje }: { nombre: string; porcentaje: number }) {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setWidth(porcentaje); obs.disconnect() }
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [porcentaje])

  return (
    <div ref={ref} className="flex items-center gap-4 mb-4">
      <span className="font-sans text-[12px] tracking-wide text-gray-500 w-28 flex-shrink-0">{nombre}</span>
      <div className="flex-1 h-[1px] bg-[#E8E8E8] overflow-hidden relative">
        <div
          className="absolute top-0 left-0 h-full bg-black transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
      <span className="font-mono text-[11px] text-gray-500 w-8 text-right">{porcentaje}%</span>
    </div>
  )
}

export default function FragranciaPage() {
  const { slug } = useParams<{ slug: string }>()
  const [ratingForm, setRatingForm] = useState(0)
  
  const fragancia = DEMO_FRAGANCIAS.find(f => f.slug === slug) ?? DEMO_FRAGANCIAS[0]
  const similares = DEMO_FRAGANCIAS.filter(f => f.slug !== fragancia.slug && f.familia === fragancia.familia).slice(0, 4)
  const reseñas = DEMO_RESENAS.filter(r => r.fragancia.slug === fragancia.slug)
  const esTienda = fragancia.precioPYG.bissoux !== null

  return (
    <main className="bg-white min-h-screen">
      
      {/* ── HERO 1 ── */}
      <CinematicHero
        height="90vh"
        bgColor="white"
        productImage={fragancia.imagen}
        productSize={400}
        backdropText={fragancia.marca.nombre.toUpperCase()}
        overline={`${fragancia.familia.toUpperCase()} · ${fragancia.concentracion.toUpperCase()}`}
        headline={fragancia.nombre}
        textPosition="right"
        productPosition="left"
      >
        <div className="mt-8">
           <p className="font-sans text-[14px] leading-relaxed text-gray-600 max-w-md">
             {fragancia.descripcion}
           </p>
           {esTienda && fragancia.precioPYG.bissoux && (
             <div className="mt-8 flex gap-4">
                <Link href={`/catalogo/${fragancia.slug}`} className="bg-black text-white px-8 py-4 font-sans text-[11px] tracking-[0.2em] uppercase hover:bg-[#1A1A1A] transition-colors rounded-none">
                  Comprar en Bissoux
                </Link>
                <span className="font-mono text-[24px] font-bold text-black flex items-center">
                  {formatPYG(fragancia.precioPYG.bissoux)}
                </span>
             </div>
           )}
        </div>
      </CinematicHero>

      <div className="max-w-7xl mx-auto px-4 py-24">
        
        {/* 3 columnas */}
        <div className="grid lg:grid-cols-[1fr_2fr_1fr] gap-12 items-start">
          
          {/* ── COL IZQUIERDA ── */}
          <div className="space-y-12">
            <div>
              <h2 className="font-serif text-[28px] text-black mb-6">Detalles</h2>
              <ul className="space-y-4 border-t border-[#E8E8E8] pt-4">
                {[
                  { label: 'Marca', val: fragancia.marca.nombre },
                  { label: 'Familia', val: fragancia.familia },
                  { label: 'Género', val: fragancia.genero },
                  { label: 'Lanzamiento', val: fragancia.año },
                  { label: 'Perfumista', val: fragancia.perfumista ?? 'Desconocido' }
                ].map(({ label, val }) => (
                  <li key={label} className="flex justify-between items-baseline">
                    <span className="font-sans text-[11px] tracking-[0.1em] uppercase text-gray-500">{label}</span>
                    <span className="font-sans text-[13px] text-black">{val}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h2 className="font-serif text-[28px] text-black mb-6">Uso Sugerido</h2>
              <div className="flex flex-wrap gap-2">
                 {[...fragancia.temporadas, ...fragancia.ocasiones].map(tag => (
                   <span key={tag} className="border border-black px-4 py-2 font-sans text-[10px] tracking-[0.2em] uppercase text-black">
                     {tag}
                   </span>
                 ))}
              </div>
            </div>
          </div>

          {/* ── COL CENTRAL ── */}
          <div className="space-y-16">
            
            {/* Pirámide */}
            <div>
              <h2 className="font-serif text-[32px] text-black mb-8 text-center">Pirámide Olfativa</h2>
              <div className="space-y-8">
                {[
                  { key: 'salida', label: 'Notas de Salida' },
                  { key: 'corazon', label: 'Notas de Corazón' },
                  { key: 'fondo', label: 'Notas de Fondo' },
                ].map(({ key, label }) => {
                  const notas = fragancia.piramide[key as keyof typeof fragancia.piramide]
                  return (
                    <div key={key} className="text-center">
                      <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-500 mb-3">{label}</p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {notas.map(n => (
                          <span key={n.slug} className="font-sans text-[15px] text-black bg-[#F5F5F5] px-4 py-2">
                            {n.nombre}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Acordes */}
            <div className="border-t border-[#E8E8E8] pt-16">
              <h2 className="font-serif text-[32px] text-black mb-8">Acordes Principales</h2>
              <div>
                {fragancia.acordes.map(a => (
                  <AcordeBar key={a.nombre} nombre={a.nombre} porcentaje={a.porcentaje} />
                ))}
              </div>
            </div>
            
            {/* Métricas */}
            <div className="border-t border-[#E8E8E8] pt-16">
              <h2 className="font-serif text-[32px] text-black mb-8">Rendimiento</h2>
              <div className="grid sm:grid-cols-3 gap-8">
                <AnimatedBar value={fragancia.metricas.longevidad} label="Longevidad" />
                <AnimatedBar value={fragancia.metricas.sillage} label="Sillage" />
                <AnimatedBar value={fragancia.metricas.precioCalidad} label="Precio/Calidad" />
              </div>
            </div>
          </div>

          {/* ── COL DERECHA ── */}
          <div className="space-y-12">
            
            {/* Comunidad */}
            <div className="bg-[#F5F5F5] p-8 text-center">
              <div className="text-[48px] font-serif text-black mb-2">{fragancia.metricas.rating}</div>
              <div className="flex justify-center gap-1 mb-4">
                 {Array.from({ length: 5 }).map((_, i) => (
                   <span key={i} className={`text-sm ${i < Math.round(fragancia.metricas.rating) ? 'text-black' : 'text-gray-300'}`}>★</span>
                 ))}
              </div>
              <p className="font-sans text-[11px] tracking-widest uppercase text-gray-500">
                Basado en {fragancia.metricas.totalVotos} votos
              </p>
            </div>

            {/* Form Reseña */}
            <div>
              <h3 className="font-serif text-[24px] text-black mb-4">Dejar una Reseña</h3>
              <div className="flex gap-2 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setRatingForm(i + 1)}
                    className={`text-xl transition-transform ${i < ratingForm ? 'text-black' : 'text-gray-200'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <textarea
                placeholder="Escribe tu experiencia..."
                rows={3}
                className="w-full border border-[#E8E8E8] p-4 font-sans text-[13px] text-black placeholder:text-gray-400 focus:outline-none focus:border-black resize-none mb-4 bg-transparent rounded-none"
              />
              <button className="w-full border border-black py-3 font-sans text-[11px] tracking-[0.2em] uppercase text-black hover:bg-black hover:text-white transition-colors rounded-none">
                Enviar Reseña
              </button>
            </div>

          </div>
        </div>

        {/* Reseñas Lista */}
        {reseñas.length > 0 && (
          <div className="mt-32 pt-16 border-t border-[#E8E8E8]">
            <h2 className="font-serif text-[32px] text-black mb-12">Comunidad</h2>
            <div className="grid md:grid-cols-2 gap-12">
              {reseñas.map(r => (
                <ReviewCard 
                   key={r.id} 
                   username={r.usuario.username} 
                   ciudad={r.usuario.ciudad || "Paraguay"}
                   rating={r.rating}
                   texto={r.texto}
                />
              ))}
            </div>
          </div>
        )}

        {/* Similares */}
        {similares.length > 0 && (
          <div className="mt-32 pt-16 border-t border-[#E8E8E8]">
            <h2 className="font-serif text-[32px] text-black mb-12 text-center">Explorar Similares</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similares.map(f => <FragranceCard key={f.id} fragancia={f} />)}
            </div>
          </div>
        )}

      </div>
    </main>
  )
}
