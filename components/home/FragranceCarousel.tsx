'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Star } from 'lucide-react'
import { Fragancia } from '@/types/perfume'
import { formatPYG } from '@/lib/utils'

interface FragranceCarouselProps {
  fragancias: Fragancia[]
  title?: string
  viewAllHref?: string
}

// Responsive card width: mobile 200px, tablet 240px, desktop 280px
const getCardWidth = () => {
  if (typeof window === 'undefined') return 280
  const width = window.innerWidth
  if (width < 640) return 200 // mobile
  if (width < 1024) return 240 // tablet
  return 280 // desktop
}

const CARD_WIDTH = 280
const GAP = 16
const SPEED = 0.6 // px por frame

export function FragranceCarousel({ fragancias, title = 'Últimos Ingresos', viewAllHref = '/enciclopedia' }: FragranceCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const posRef = useRef(0)
  const rafRef = useRef(0)
  const pausedRef = useRef(false)
  const [cardWidth, setCardWidth] = useState(CARD_WIDTH)

  // Duplicar items para loop infinito
  const items = [...fragancias, ...fragancias, ...fragancias]

  useEffect(() => {
    const handleResize = () => {
      setCardWidth(getCardWidth())
    }

    // Set initial value
    setCardWidth(getCardWidth())

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const totalWidth = fragancias.length * (cardWidth + GAP)

    const tick = () => {
      if (!pausedRef.current) {
        posRef.current += SPEED
        if (posRef.current >= totalWidth) {
          posRef.current -= totalWidth
        }
        track.style.transform = `translateX(-${posRef.current}px)`
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [fragancias.length, cardWidth])

  return (
    <section className="py-12 sm:py-16 bg-bg-soft border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-8 sm:mb-10">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 sm:gap-0">
          <div>
            <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-gray-mid mb-2">{title}</p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-black leading-tight">
              El arte de oler bien.
            </h2>
            <p className="font-sans text-[12px] text-gray-mid mt-2">
              Las fragancias más buscadas — de nicho, diseñador y árabe.
            </p>
          </div>
          <Link
            href={viewAllHref}
            className="font-sans text-xs text-sapphire border-b border-sapphire pb-0.5 hover:text-sapphire-mid transition-colors shrink-0 w-fit"
          >
            Ver todos
          </Link>
        </div>
      </div>

      <div
        className="relative"
        onMouseEnter={() => { pausedRef.current = true }}
        onMouseLeave={() => { pausedRef.current = false }}
      >
        <div
          ref={trackRef}
          className="flex will-change-transform"
          style={{ gap: `${GAP}px`, width: 'max-content' }}
        >
          {items.map((f, i) => (
            <CarouselCard key={`${f.id}-${i}`} fragancia={f} cardWidth={cardWidth} />
          ))}
        </div>

        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#FAFAFA] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#FAFAFA] to-transparent z-10" />
      </div>
    </section>
  )
}

function CarouselCard({ fragancia, cardWidth }: { fragancia: Fragancia; cardWidth: number }) {
  return (
    <Link
      href={`/enciclopedia/fragancias/${fragancia.slug}`}
      className="group block shrink-0 bg-white border border-border hover:border-sapphire/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(27,55,96,0.10)]"
      style={{ width: `${cardWidth}px` }}
    >
      <div className="aspect-square relative bg-white flex items-center justify-center p-5 border-b border-border">
        <img
          src={fragancia.imagen}
          alt={fragancia.nombre}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          draggable={false}
        />
      </div>
      <div className="p-4 flex flex-col gap-1">
        <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-500">{fragancia.marca.nombre}</p>
        <h3 className="font-serif text-[18px] leading-tight text-black line-clamp-1">{fragancia.nombre}</h3>
        <p className="font-sans text-[11px] text-gray-400">{fragancia.familia} · {fragancia.concentracion}</p>
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-border">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-sapphire text-sapphire" />
            <span className="font-sans text-xs font-medium text-black">{fragancia.metricas.rating}</span>
          </div>
          <span className="font-mono text-[14px] font-bold text-black">{formatPYG(fragancia.precioPYG.min)}</span>
        </div>
      </div>
    </Link>
  )
}
