'use client'

import { useState, useMemo } from 'react'
import { DEMO_FRAGANCIAS } from '@/lib/demo-data'
import { FragranceCard } from '@/components/ui/FragranceCard'

const TRENDING_TABS = ['Populares', 'Árabe', 'Nicho', 'En Bissoux'] as const
type TrendingTab = (typeof TRENDING_TABS)[number]

export function TrendingSection() {
  const [activeTab, setActiveTab] = useState<TrendingTab>('Populares')

  const trending = useMemo(() => {
    switch (activeTab) {
      case 'Árabe':
        return DEMO_FRAGANCIAS.filter(f => f.categoria === 'arabe')
      case 'Nicho':
        return DEMO_FRAGANCIAS.filter(f => f.categoria === 'nicho')
      case 'En Bissoux':
        return DEMO_FRAGANCIAS.filter(f => f.precioPYG.bissoux !== null)
      default:
        return [...DEMO_FRAGANCIAS].sort((a, b) => b.metricas.rating - a.metricas.rating)
    }
  }, [activeTab])

  return (
    <section aria-labelledby="trending-heading" className="bg-white pb-24 pt-4">
      <h2 id="trending-heading" className="sr-only">Fragancias en tendencia</h2>
      <div className="max-w-7xl mx-auto px-4">

        {/* Tab bar — centrado y refinado */}
        <div className="flex flex-col items-center mb-14">
          <div
            role="tablist"
            aria-label="Filtrar tendencias por categoría"
            className="flex items-end gap-0 relative"
          >
            {/* línea base continua */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-neutral-200" />

            {TRENDING_TABS.map((tab, i) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  fontFamily: '"Cormorant Garamond", "Cormorant", Georgia, serif',
                  letterSpacing: '0.12em',
                  paddingLeft: i === 0 ? '0' : '2.5rem',
                  paddingRight: i === TRENDING_TABS.length - 1 ? '0' : '2.5rem',
                  transition: 'color 0.35s ease, opacity 0.35s ease',
                }}
                className={`relative pb-5 pt-1 text-[11px] uppercase whitespace-nowrap group ${
                  activeTab === tab
                    ? 'text-neutral-900'
                    : 'text-neutral-400 hover:text-neutral-600'
                }`}
              >
                {/* separador vertical entre tabs */}
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-3 bg-neutral-300"
                    style={{ marginTop: '-4px' }}
                  />
                )}

                {tab}

                {/* indicador activo */}
                <span
                  aria-hidden="true"
                  style={{
                    transform: activeTab === tab ? 'scaleX(1)' : 'scaleX(0)',
                    transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
                    transformOrigin: 'center',
                  }}
                  className="absolute bottom-0 left-0 right-0 h-px bg-neutral-900"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trending.slice(0, 4).map(f => (
            <FragranceCard key={f.id} fragancia={f} />
          ))}
        </div>
      </div>
    </section>
  )
}
