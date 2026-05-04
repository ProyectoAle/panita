'use client'

import { useMemo, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Search } from 'lucide-react'
import { DEMO_FRAGANCIAS } from '@/lib/demo-data'
import { FragranceCard } from '@/components/ui/FragranceCard'
import { BrandIndexCard } from '@/components/ui/BrandIndexCard'
import { Fragancia } from '@/types/perfume'

const GENEROS = ['Masculino', 'Femenino', 'Unisex'] as const
const CATEGORIAS = ['Diseñador', 'Nicho', 'Árabe', 'Dupe'] as const

type Vista = 'fragancias' | 'marcas'

export function EnciclopediaBrowser() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const vista: Vista = searchParams.get('vista') === 'marcas' ? 'marcas' : 'fragancias'
  const search = searchParams.get('q') ?? ''
  const categoria = searchParams.get('categoria') ?? 'Todas'
  const genero = searchParams.get('genero') ?? 'Todos'

  const updateParam = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value === null || value === '' || value === 'Todas' || value === 'Todos') {
        params.delete(key)
      } else {
        params.set(key, value)
      }
      router.replace(`?${params.toString()}`, { scroll: false })
    },
    [router, searchParams]
  )

  const setVista = (next: Vista) => {
    const params = new URLSearchParams()
    if (next === 'marcas') params.set('vista', 'marcas')
    router.replace(`?${params.toString()}`, { scroll: false })
  }

  const clearFilters = () => router.replace('?', { scroll: false })

  const fragancias = useMemo<Fragancia[]>(() => {
    let list = [...DEMO_FRAGANCIAS]

    if (search) {
      const q = search.toLowerCase()
      list = list.filter(
        f => f.nombre.toLowerCase().includes(q) || f.marca.nombre.toLowerCase().includes(q)
      )
    }

    if (categoria !== 'Todas') {
      list = list.filter(f => f.categoria.toLowerCase() === categoria.toLowerCase())
    }

    if (genero !== 'Todos') {
      list = list.filter(f => f.genero.toLowerCase() === genero.toLowerCase())
    }

    return list
  }, [search, categoria, genero])

  const marcas = useMemo(() => {
    const map = new Map<string, { slug: string; nombre: string; total: number }>()
    DEMO_FRAGANCIAS.forEach(f => {
      const existing = map.get(f.marca.slug)
      if (existing) {
        existing.total++
      } else {
        map.set(f.marca.slug, { slug: f.marca.slug, nombre: f.marca.nombre, total: 1 })
      }
    })
    return Array.from(map.values()).sort((a, b) => a.nombre.localeCompare(b.nombre))
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Tabs */}
      <div role="tablist" aria-label="Vista de la enciclopedia" className="flex gap-8 mb-12 border-b border-border">
        <button
          type="button"
          role="tab"
          aria-selected={vista === 'fragancias'}
          onClick={() => setVista('fragancias')}
          className={`pb-4 font-sans text-[13px] font-medium tracking-[0.1em] uppercase transition-colors relative ${
            vista === 'fragancias' ? 'text-black' : 'text-gray-400 hover:text-black'
          }`}
        >
          Fragancias
          {vista === 'fragancias' && <span aria-hidden="true" className="absolute bottom-0 left-0 w-full h-px bg-black" />}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={vista === 'marcas'}
          onClick={() => setVista('marcas')}
          className={`pb-4 font-sans text-[13px] font-medium tracking-[0.1em] uppercase transition-colors relative ${
            vista === 'marcas' ? 'text-black' : 'text-gray-400 hover:text-black'
          }`}
        >
          Marcas
          {vista === 'marcas' && <span aria-hidden="true" className="absolute bottom-0 left-0 w-full h-px bg-black" />}
        </button>
      </div>

      {vista === 'fragancias' && (
        <>
          {/* Search */}
          <div className="mb-16 group relative">
            <label htmlFor="search-fragancia" className="block font-sans text-[10px] tracking-[0.3em] uppercase text-gray-mid mb-4">
              Buscar
            </label>
            <div className="relative flex items-center">
              <Search
                aria-hidden="true"
                className="absolute left-0 w-5 h-5 text-black/30 group-focus-within:text-sapphire transition-colors duration-300"
              />
              <input
                id="search-fragancia"
                type="search"
                placeholder="Nombre, marca o nota..."
                className="w-full font-serif text-[28px] md:text-[42px] placeholder:text-black/20 text-black border-none focus:outline-none focus:ring-0 pl-10 pr-4 py-3 bg-transparent"
                value={search}
                onChange={e => updateParam('q', e.target.value)}
              />
            </div>
            {/* Animated underline */}
            <div className="relative h-px mt-2">
              <div className="absolute inset-0 bg-border" />
              <div
                className="absolute inset-0 bg-sapphire origin-left transition-transform duration-500 ease-out"
                style={{ transform: search ? 'scaleX(1)' : 'scaleX(0)' }}
              />
              <div className="absolute inset-0 bg-sapphire origin-left scale-x-0 group-focus-within:scale-x-100 transition-transform duration-500 ease-out" />
            </div>
          </div>

          {/* Filtros */}
          <div className="flex flex-col items-center mb-16">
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

              {(['Todas', ...CATEGORIAS] as const).map((cat, i) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => updateParam('categoria', cat)}
                  aria-pressed={categoria === cat}
                  style={{
                    fontFamily: '"Cormorant Garamond", "Cormorant", Georgia, serif',
                    letterSpacing: '0.12em',
                  }}
                  className={`relative pb-4 pt-1 px-5 text-[11px] uppercase whitespace-nowrap transition-colors duration-300 ${
                    categoria === cat ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-600'
                  }`}
                >
                  {i > 0 && (
                    <span aria-hidden="true" className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-3 bg-neutral-200" style={{ marginTop: '-4px' }} />
                  )}
                  {cat}
                  <span
                    aria-hidden="true"
                    style={{
                      transform: categoria === cat ? 'scaleX(1)' : 'scaleX(0)',
                      transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
                      transformOrigin: 'center',
                    }}
                    className="absolute bottom-0 left-0 right-0 h-px bg-neutral-900"
                  />
                </button>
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

              {(['Todos', ...GENEROS] as const).map((gen, i) => (
                <button
                  key={gen}
                  type="button"
                  onClick={() => updateParam('genero', gen)}
                  aria-pressed={genero === gen}
                  style={{
                    fontFamily: '"Cormorant Garamond", "Cormorant", Georgia, serif',
                    letterSpacing: '0.12em',
                  }}
                  className={`relative pb-4 pt-1 px-5 text-[11px] uppercase whitespace-nowrap transition-colors duration-300 ${
                    genero === gen ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-600'
                  }`}
                >
                  {i > 0 && (
                    <span aria-hidden="true" className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-3 bg-neutral-200" style={{ marginTop: '-4px' }} />
                  )}
                  {gen}
                  <span
                    aria-hidden="true"
                    style={{
                      transform: genero === gen ? 'scaleX(1)' : 'scaleX(0)',
                      transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
                      transformOrigin: 'center',
                    }}
                    className="absolute bottom-0 left-0 right-0 h-px bg-neutral-900"
                  />
                </button>
              ))}
            </div>

            <span aria-live="polite" className="mt-6 font-sans text-[11px] tracking-widest uppercase text-neutral-400">
              {fragancias.length} resultados
            </span>
          </div>

          {fragancias.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-serif text-[40px] text-black mb-4">No encontramos nada.</p>
              <p className="font-sans text-gray-500">Probá con otra búsqueda o limpiá los filtros.</p>
              <button
                type="button"
                onClick={clearFilters}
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
        </>
      )}

      {vista === 'marcas' && (
        <>
          <div className="mb-12 pb-6 border-b border-border">
            <span className="font-sans text-[13px] text-gray-500">{marcas.length} marcas</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {marcas.map((marca, idx) => (
              <BrandIndexCard
                key={marca.slug}
                slug={marca.slug}
                nombre={marca.nombre}
                totalFragancias={marca.total}
                index={idx}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
