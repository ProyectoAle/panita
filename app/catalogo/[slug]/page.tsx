'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { DEMO_FRAGANCIAS, BISSOUX_BRAND } from '@/lib/demo-data'
import { formatPYG } from '@/lib/utils'

const fadeIn = (delay: number): React.CSSProperties => ({
  animation: `fadeInUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms both`,
})

export default function ProductoPage() {
  const { slug } = useParams<{ slug: string }>()
  const [cantidad, setCantidad] = useState(1)
  const [agregado, setAgregar] = useState(false)

  const fragancia = DEMO_FRAGANCIAS.find(f => f.slug === slug) ?? DEMO_FRAGANCIAS[0]
  const esDupe = fragancia.categoria === 'dupe'
  const precio = fragancia.precioPYG.bissoux ?? fragancia.precioPYG.min

  function agregarCarrito() {
    setAgregar(true)
    setTimeout(() => setAgregar(false), 2000)
  }

  return (
    <div className="min-h-screen bg-white pt-[72px]">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <nav className="editorial-label flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-black transition-colors" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' }}>
            Inicio
          </Link>
          <span className="text-border opacity-60">/</span>
          <Link href="/tienda" className="hover:text-black transition-colors" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' }}>
            Tienda
          </Link>
          <span className="text-border opacity-60">/</span>
          <span className="text-black">{fragancia.nombre}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-start">

          {/* Izquierda: imagen */}
          <div style={fadeIn(0)}>
            <div className="relative bg-black aspect-square flex items-center justify-center p-14">
              {/* Decorative backdrop text */}
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center font-serif text-[140px] leading-none font-bold text-white/[0.03] select-none pointer-events-none overflow-hidden"
              >
                {fragancia.marca.nombre}
              </span>

              {/* Badge */}
              <div className="absolute top-5 left-5 border border-white/20 px-3 py-1.5">
                <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-white">
                  {esDupe ? 'Dupe Premium' : 'Original'}
                </span>
              </div>

              <img
                src={fragancia.imagen}
                alt={fragancia.nombre}
                className="w-full h-full object-contain drop-shadow-2xl animate-float"
              />
            </div>
          </div>

          {/* Derecha: info */}
          <div className="space-y-8">

            {/* Encabezado */}
            <div style={fadeIn(100)}>
              <p className="editorial-label mb-3">{fragancia.marca.nombre}</p>
              <h1 className="font-serif text-5xl lg:text-6xl leading-[1.05] text-black mb-5">
                {fragancia.nombre}
              </h1>
              <div className="flex gap-2 flex-wrap">
                <span className="border border-border px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] text-gray-mid">
                  {fragancia.concentracion}
                </span>
                <span className="border border-border px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] text-gray-mid">
                  100ml
                </span>
              </div>
            </div>

            {/* Precio */}
            <div style={fadeIn(180)} className="border-t border-b border-border py-6">
              <p className="text-price text-4xl text-black mb-2">{formatPYG(precio)}</p>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 shrink-0" />
                <span className="text-[11px] uppercase tracking-[0.12em] text-gray-mid">
                  {esDupe ? 'Dupe Premium seleccionado por Bissoux' : 'Original garantizado'}
                </span>
              </div>
            </div>

            {/* Stock */}
            <div style={fadeIn(240)} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 shrink-0" />
              <span className="editorial-label">En stock</span>
            </div>

            {/* Cantidad */}
            <div style={fadeIn(300)}>
              <p className="editorial-label mb-4">Cantidad</p>
              <div className="flex items-center gap-6">
                <div className="flex items-center border border-border">
                  <button
                    onClick={() => setCantidad(q => Math.max(1, q - 1))}
                    className="w-11 h-11 flex items-center justify-center text-black hover:bg-gray-light transition-colors text-lg leading-none"
                    style={{ transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' }}
                  >
                    −
                  </button>
                  <span className="w-11 h-11 flex items-center justify-center font-mono font-bold text-black border-x border-border">
                    {cantidad}
                  </span>
                  <button
                    onClick={() => setCantidad(q => q + 1)}
                    className="w-11 h-11 flex items-center justify-center text-black hover:bg-gray-light transition-colors text-lg leading-none"
                    style={{ transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' }}
                  >
                    +
                  </button>
                </div>
                <span className="text-[13px] text-gray-mid">
                  Total:{' '}
                  <span className="text-price text-black">{formatPYG(precio * cantidad)}</span>
                </span>
              </div>
            </div>

            {/* Botones */}
            <div style={fadeIn(360)} className="space-y-3">
              <button
                onClick={agregarCarrito}
                className="w-full py-4 font-sans font-bold text-[11px] uppercase tracking-[0.15em] text-white transition-all duration-300"
                style={{
                  backgroundColor: agregado ? '#16a34a' : 'var(--color-sapphire)',
                  boxShadow: agregado ? 'none' : 'var(--shadow-blue)',
                  transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)',
                }}
                onMouseEnter={e => { if (!agregado) (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-sapphire-mid)' }}
                onMouseLeave={e => { if (!agregado) (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-sapphire)' }}
              >
                {agregado ? '✓ Agregado al carrito' : 'Agregar al carrito'}
              </button>

              <button
                disabled
                className="w-full py-4 border border-border text-gray-mid font-sans text-[11px] uppercase tracking-[0.15em] cursor-not-allowed"
                title="Disponible próximamente"
              >
                Consultar por WhatsApp (demo)
              </button>
            </div>

            {/* Envíos */}
            <div style={fadeIn(420)} className="bg-bg-soft border border-border p-6 space-y-4">
              <p className="editorial-label">Opciones de envío</p>
              {[
                { icon: '📍', label: 'Retiro en local CDE', valor: 'Gratis' },
                { icon: '🚚', label: 'Asunción y Central', valor: BISSOUX_BRAND.envios.asuncion },
                { icon: '📦', label: 'Interior Paraguay', valor: BISSOUX_BRAND.envios.interior },
              ].map(e => (
                <div key={e.label} className="flex items-center justify-between">
                  <span className="text-[13px] text-gray-mid flex items-center gap-2">
                    <span>{e.icon}</span>
                    {e.label}
                  </span>
                  <span className="text-[13px] text-black font-medium">{e.valor}</span>
                </div>
              ))}
            </div>

            {/* Métodos de pago */}
            <div style={fadeIn(480)}>
              <p className="editorial-label mb-4">Métodos de pago</p>
              <div className="flex gap-2 flex-wrap">
                {[
                  { icon: '💳', label: 'Tarjeta' },
                  { icon: '🏦', label: 'Transferencia' },
                  { icon: '💵', label: 'Efectivo' },
                ].map(m => (
                  <span
                    key={m.label}
                    className="border border-border px-3 py-2 text-[11px] uppercase tracking-[0.1em] text-gray-mid flex items-center gap-1.5"
                  >
                    {m.icon} {m.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Link ficha completa */}
            <div style={fadeIn(540)}>
              <Link
                href={`/fragancias/${fragancia.slug}`}
                className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.15em] text-gray-mid hover:text-black transition-colors border-b border-border hover:border-black pb-0.5"
                style={{ transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' }}
              >
                Ver ficha completa de esta fragancia →
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
