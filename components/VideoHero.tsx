'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'

interface VideoHeroProps {
  youtubeId: string
  overline?: string
  headline: string
  subheadline?: string
  ctaText?: string
  ctaHref?: string
}

export function VideoHero({
  youtubeId,
  overline,
  headline,
  subheadline,
  ctaText,
  ctaHref,
}: VideoHeroProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 300)
    return () => clearTimeout(t)
  }, [])

  const lines = headline.split('\n')

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">

      {/* ── YouTube Background ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <iframe
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] min-w-full h-[56.25vw] min-h-full"
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0`}
          title="BISSOUX"
          allow="autoplay; encrypted-media"
          style={{ border: 'none' }}
        />
      </div>

      {/* ── Gradient overlay (bottom vignette + general) ── */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

      {/* ── Backdrop BISSOUX text ── */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        style={{ zIndex: 1 }}
      >
        <span
          className="font-serif font-bold text-white leading-none"
          style={{
            fontSize: 'clamp(80px, 20vw, 240px)',
            opacity: visible ? 0.12 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(60px)',
            transition: 'opacity 2s ease, transform 2s ease',
            transitionDelay: '0.8s',
            letterSpacing: '-0.02em',
          }}
        >
          BISSOUX
        </span>
      </div>

      {/* ── Content ── */}
      <div className="relative h-full flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16" style={{ zIndex: 2 }}>

        {/* Overline */}
        {overline && (
          <p
            className="font-sans text-[11px] tracking-[0.4em] uppercase text-white/60 mb-6"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease',
              transitionDelay: '0.2s',
            }}
          >
            {overline}
          </p>
        )}

        {/* Headline — line by line animation */}
        <h1 className="font-serif font-light text-white/70 leading-[1.05] mb-8" style={{ fontSize: 'clamp(48px, 7vw, 110px)' }}>
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <span
                className="block"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(100%)',
                  transition: 'opacity 0.9s ease, transform 0.9s cubic-bezier(0.16,1,0.3,1)',
                  transitionDelay: `${0.35 + i * 0.12}s`,
                }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        {/* Subheadline */}
        {subheadline && (
          <p
            className="font-sans text-[13px] sm:text-[15px] text-white/60 mb-8 sm:mb-10 max-w-md leading-relaxed"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease',
              transitionDelay: '0.7s',
            }}
          >
            {subheadline}
          </p>
        )}

        {/* Search bar */}
        <div
          className="relative max-w-md w-full sm:w-auto group mb-8 sm:mb-10"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.9s ease, transform 0.9s ease',
            transitionDelay: '0.85s',
          }}
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-white transition-colors" />
          <input
            type="text"
            placeholder="Buscar fragancias, notas, marcas..."
            className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder:text-white/40 px-12 py-3 sm:py-3.5 focus:outline-none focus:border-white/60 transition-all font-sans text-sm rounded-none"
          />
        </div>

        {/* CTA */}
        {ctaText && ctaHref && (
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease',
              transitionDelay: '1s',
            }}
          >
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-4 border border-white/40 text-white font-sans text-[11px] tracking-[0.3em] uppercase px-8 py-4 hover:bg-white hover:text-black transition-all duration-500 group"
            >
              {ctaText}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        )}
      </div>

      {/* ── Scroll indicator ── */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 1s ease',
          transitionDelay: '1.5s',
          zIndex: 2,
        }}
      >
        <span className="font-sans text-[9px] tracking-[0.4em] text-white/30 uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>

    </section>
  )
}
