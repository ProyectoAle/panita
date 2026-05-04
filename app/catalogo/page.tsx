'use client'

import { useState } from 'react'
import { DEMO_FRAGANCIAS } from '@/lib/demo-data'
import { getFragranceImage } from '@/lib/images'
import { CinematicHero } from '@/components/CinematicHero'
import { ProductCard } from '@/components/ui/ProductCard'

const CATEGORIAS = ['Todas', 'Diseñador', 'Nicho', 'Árabe', 'Dupe'] as const
const GENEROS = ['Todos', 'Masculino', 'Femenino', 'Unisex'] as const
type Categoria = (typeof CATEGORIAS)[number]
type Genero = (typeof GENEROS)[number]

const tabStyle: React.CSSProperties = {
  fontFamily: '"Cormorant Garamond", "Cormorant", Georgia, serif',
  letterSpacing: '0.12em',
}

function FilterTab({
  label,
  active,
  onClick,
  showDivider,
}: {
  label: string
  active: boolean
  onClick: () => void
  showDivider?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={tabStyle}
      className={`relative pb-4 pt-1 px-5 text-[11px] uppercase whitespace-nowrap transition-colors duration-300 ${
        active ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-600'
      }`}
    >
      {showDivider && (
        <span
          aria-hidden="true"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-3 bg-neutral-200"
          style={{ marginTop: '-4px' }}
        />
      )}
      {label}
      <span
        aria-hidden="true"
        style={{
          transform: active ? 'scaleX(1)' : 'scaleX(0)',
          transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
          transformOrigin: 'center',
        }}
        className="absolute bottom-0 left-0 right-0 h-px bg-neutral-900"
      />
    </button>
  )
}

export default function CatalogoPage() {
  const [categoria, setCategoria] = useState<Categoria>('Todas')
  const [genero, setGenero] = useState<Genero>('Todos')

  const categoriaMap: Record<Categoria, string | null> = {
    Todas: null,
    Diseñador: 'diseñador',
    Nicho: 'nicho',
    Árabe: 'arabe',
    Dupe: 'dupe',
  }
  const generoMap: Record<Genero, string | null> = {
    Todos: null,
    Masculino: 'masculino',
    Femenino: 'femenino',
    Unisex: 'unisex',
  }

  const productos = DEMO_FRAGANCIAS.filter(f => {
    if (f.precioPYG.bissoux === null) return false
    const catFilter = categoriaMap[categoria]
    if (catFilter !== null && f.categoria !== catFilter) return false
    const genFilter = generoMap[genero]
    if (genFilter !== null && f.genero !== genFilter) return false
    return true
  })

  return (
    <main className="bg-white text-black min-h-screen">

      {/* ── HERO ── */}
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

      {/* ── BARRA DE FILTROS ── */}
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-2">
        <div className="flex justify-center">
          <div className="relative flex items-end flex-wrap justify-center gap-y-0">
            {/* línea base continua */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-neutral-200" />

            {/* Grupo: CATEGORÍA */}
            <span
              className="pb-4 pt-1 text-[10px] uppercase text-neutral-400 mr-3 whitespace-nowrap self-end"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', letterSpacing: '0.2em' }}
            >
              Categoría
            </span>

            {CATEGORIAS.map((cat, i) => (
              <FilterTab
                key={cat}
                label={cat}
                active={categoria === cat}
                onClick={() => setCategoria(cat)}
                showDivider={i > 0}
              />
            ))}

            {/* Separador de grupo */}
            <span aria-hidden="true" className="mx-6 pb-4 self-end text-neutral-300 text-sm select-none">|</span>

            {/* Grupo: GÉNERO */}
            <span
              className="pb-4 pt-1 text-[10px] uppercase text-neutral-400 mr-3 whitespace-nowrap self-end"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', letterSpacing: '0.2em' }}
            >
              Género
            </span>

            {GENEROS.map((gen, i) => (
              <FilterTab
                key={gen}
                label={gen}
                active={genero === gen}
                onClick={() => setGenero(gen)}
                showDivider={i > 0}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── GRID DE PRODUCTOS ── */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {productos.length === 0 ? (
          <p className="text-center text-neutral-400 text-sm tracking-widest uppercase py-24" style={tabStyle}>
            Sin resultados para esta selección
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productos.map(f => (
              <ProductCard key={f.id} fragancia={f} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
