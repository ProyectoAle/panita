'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { DEMO_FRAGANCIAS, BISSOUX_BRAND } from '@/lib/demo-data'
import { formatPYG } from '@/lib/utils'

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
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">

        {/* Breadcrumb */}
        <nav className="text-xs text-[#606060] mb-8 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
          <span>/</span>
          <Link href="/tienda" className="hover:text-white transition-colors">Tienda</Link>
          <span>/</span>
          <span className="text-white">{fragancia.nombre}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Izquierda: imagen */}
          <div className="relative">
            <div className="aspect-square bg-[#111111] rounded-3xl border border-white/5 flex items-center justify-center p-12">
              <img
                src={fragancia.imagen}
                alt={fragancia.nombre}
                className="w-full h-full object-contain filter drop-shadow-2xl"
              />
              <div className="absolute top-5 left-5 glass-gold px-3 py-1 rounded-full text-xs font-bold text-[#C9A96E]">
                {esDupe ? 'Dupe Premium' : 'Original'}
              </div>
            </div>
          </div>

          {/* Derecha: info */}
          <div className="space-y-6">
            <div>
              <p className="text-[#C9A96E] text-sm font-bold uppercase tracking-wider mb-1">{fragancia.marca.nombre}</p>
              <h1 className="font-serif text-4xl font-bold text-white">{fragancia.nombre}</h1>
              <div className="flex gap-2 mt-3">
                <span className="glass px-3 py-1 text-xs rounded-full text-[#A0A0A0]">{fragancia.concentracion}</span>
                <span className="glass px-3 py-1 text-xs rounded-full text-[#A0A0A0]">100ml</span>
              </div>
            </div>

            {/* Precio */}
            <div>
              <p className="font-mono text-[#C9A96E] text-4xl font-bold">{formatPYG(precio)}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-green-400 text-xs">✓</span>
                <span className="text-xs text-[#A0A0A0]">
                  {esDupe ? 'Dupe Premium seleccionado por Bissoux' : 'Original garantizado'}
                </span>
              </div>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-green-400 text-sm font-medium">En stock</span>
            </div>

            {/* Cantidad */}
            <div>
              <p className="text-xs text-[#606060] uppercase tracking-wider mb-3">Cantidad</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-white/10 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setCantidad(q => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 transition-colors text-lg"
                  >
                    −
                  </button>
                  <span className="w-10 text-center text-white font-medium">{cantidad}</span>
                  <button
                    onClick={() => setCantidad(q => q + 1)}
                    className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 transition-colors text-lg"
                  >
                    +
                  </button>
                </div>
                <span className="text-[#606060] text-sm">
                  Total: <span className="text-[#C9A96E] font-mono">{formatPYG(precio * cantidad)}</span>
                </span>
              </div>
            </div>

            {/* Botones */}
            <div className="space-y-3">
              <button
                onClick={agregarCarrito}
                className={`w-full py-4 font-bold rounded-2xl transition-all text-sm ${
                  agregado
                    ? 'bg-green-500 text-white'
                    : 'bg-[#C9A96E] hover:bg-[#E2C99A] text-black'
                }`}
              >
                {agregado ? '✓ Agregado al carrito' : 'Agregar al carrito'}
              </button>
              <button
                disabled
                className="w-full py-4 border border-white/10 text-[#606060] font-medium rounded-2xl text-sm cursor-not-allowed"
                title="Disponible próximamente"
              >
                Consultar por WhatsApp (demo)
              </button>
            </div>

            {/* Envíos */}
            <div className="glass rounded-2xl p-5 space-y-3">
              <p className="text-xs text-[#606060] uppercase tracking-wider">Opciones de envío</p>
              {[
                { icon: '📍', label: 'Retiro en local CDE', precio: 'Gratis' },
                { icon: '🚚', label: 'Asunción y Central', precio: BISSOUX_BRAND.envios.asuncion },
                { icon: '📦', label: 'Interior Paraguay', precio: BISSOUX_BRAND.envios.interior },
              ].map(e => (
                <div key={e.label} className="flex items-center justify-between text-sm">
                  <span className="text-[#A0A0A0] flex items-center gap-2">
                    <span>{e.icon}</span> {e.label}
                  </span>
                  <span className="text-white font-medium">{e.precio}</span>
                </div>
              ))}
            </div>

            {/* Métodos de pago */}
            <div>
              <p className="text-xs text-[#606060] uppercase tracking-wider mb-3">Métodos de pago</p>
              <div className="flex gap-3">
                {[
                  { icon: '💳', label: 'Tarjeta' },
                  { icon: '🏦', label: 'Transferencia' },
                  { icon: '💵', label: 'Efectivo' },
                ].map(m => (
                  <span key={m.label} className="glass px-3 py-2 rounded-xl text-xs text-[#A0A0A0] flex items-center gap-1.5">
                    {m.icon} {m.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Link a ficha */}
            <Link
              href={`/fragancias/${fragancia.slug}`}
              className="text-sm text-[#C9A96E] hover:text-[#E2C99A] transition-colors flex items-center gap-1"
            >
              Ver ficha completa de esta fragancia →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
