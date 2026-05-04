"use client"

import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface CinematicHeroProps {
  height: '100vh' | '90vh' | '80vh' | '70vh' | '60vh' | '50vh'
  bgColor: 'white' | 'black'
  bgImage?: string          // URL Unsplash ambiente
  bgImageOverlay?: number   // opacity 0-1, default 0.4
  productImage?: string      // URL frasco perfume
  productSize?: number      // px, default 420
  backdropText?: string      // texto gigante detrás del frasco
  overline?: string         // label pequeño arriba
  headline: string          // H1 principal
  subheadline?: string      // subtítulo
  ctaText?: string
  ctaHref?: string
  ctaStyle?: 'black' | 'white' | 'outline-black' | 'outline-white'
  textPosition?: 'left' | 'center' | 'right'
  productPosition?: 'left' | 'center' | 'right' | 'none'
  animateProduct?: boolean  // floating animation, default true
  children?: React.ReactNode // Extra elements below CTA
}

export function CinematicHero({
  height,
  bgColor,
  bgImage,
  bgImageOverlay = 0.4,
  productImage,
  productSize = 420,
  backdropText,
  overline,
  headline,
  subheadline,
  ctaText,
  ctaHref,
  ctaStyle = 'outline-white',
  textPosition = 'left',
  productPosition = 'right',
  animateProduct = true,
  children
}: CinematicHeroProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [responsiveProductSize, setResponsiveProductSize] = useState(productSize)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleResize = () => {
      const viewport = typeof window !== 'undefined' ? window.innerWidth : productSize
      const size = Math.min(productSize, Math.max(260, viewport * 0.8))
      setResponsiveProductSize(size)
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [productSize])

  const isDark = bgColor === 'black'
  
  const heightClasses = {
    '100vh': 'min-h-screen',
    '90vh': 'min-h-[90vh]',
    '80vh': 'min-h-[80vh]',
    '70vh': 'min-h-[70vh]',
    '60vh': 'min-h-[60vh]',
    '50vh': 'min-h-[50vh]',
  }

  const ctaClasses = {
    'black': 'bg-black text-white hover:bg-gray-dark',
    'white': 'bg-white text-black hover:bg-gray-100',
    'outline-black': 'border border-black text-black hover:bg-black hover:text-white',
    'outline-white': 'border border-white text-white hover:bg-white hover:text-black',
  }

  const containerLayout = () => {
    if (textPosition === 'center' && (productPosition === 'center' || productPosition === 'none')) {
      return 'flex-col justify-center text-center'
    }
    if (textPosition === 'left' && productPosition === 'right') {
      return 'flex-col md:flex-row justify-between items-center text-left'
    }
    if (textPosition === 'right' && productPosition === 'left') {
      return 'flex-col md:flex-row-reverse justify-between items-center text-left'
    }
    return 'flex-col justify-center items-start text-left' // Fallback
  }

  return (
    <div
      ref={heroRef}
      className={cn(
        "relative w-full flex items-center overflow-x-hidden transition-all duration-[800ms] ease-in-out",
        heightClasses[height],
        isDark ? "bg-black text-white" : "bg-white text-black",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      {/* Background Image & Overlay */}
      {bgImage && (
        <>
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `url(${bgImage})`,
              // Simple parallax effect could be added here via inline style if hooked to scroll
            }}
          />
          <div 
            className="absolute inset-0"
            style={{ 
              backgroundColor: isDark ? 'black' : 'white',
              opacity: bgImageOverlay 
            }}
          />
        </>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-1 pt-20 sm:pt-24 md:pt-[72px] pb-8 sm:pb-12">
        <div className={cn("w-full h-full flex gap-6 sm:gap-8 md:gap-12", containerLayout())}>
          
          {/* Text Content Area */}
          <div className="flex flex-col z-30 max-w-2xl relative w-full md:w-auto">
            {overline && (
              <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase mb-3 sm:mb-4 opacity-80">
                {overline}
              </span>
            )}
            <h1 className="font-serif text-[clamp(32px,6vw,96px)] leading-[1.1] font-light whitespace-pre-line mb-4 sm:mb-6">
              {headline}
            </h1>
            {subheadline && (
              <p className="font-sans text-[14px] sm:text-[16px] leading-[1.7] opacity-80 whitespace-pre-line mb-6 sm:mb-8 max-w-lg">
                {subheadline}
              </p>
            )}
            {ctaText && ctaHref && (
              <div className="mt-4">
                <Link 
                  href={ctaHref}
                  className={cn(
                    "inline-flex items-center justify-center px-[28px] py-[12px] font-sans text-xs tracking-[0.1em] uppercase transition-colors rounded-none",
                    ctaClasses[ctaStyle]
                  )}
                >
                  {ctaText}
                </Link>
              </div>
            )}
            {children && (
              <div className="mt-8">
                {children}
              </div>
            )}
          </div>

          {/* Product Image & Backdrop Area */}
          {productPosition !== 'none' && productImage && (
            <div className={cn(
              "relative flex items-center justify-center w-full md:w-1/2 pointer-events-none z-20",
              productPosition === 'center' ? 'absolute inset-0' : ''
            )}>
              {/* Backdrop Text */}
              {backdropText && (
                <div 
                  className={cn(
                    "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif font-bold text-center leading-none select-none z-10 w-full",
                    isDark ? "text-white/[0.06]" : "text-black/[0.06]"
                  )}
                  style={{ fontSize: 'clamp(12vw, 18vw, 22vw)' }}
                >
                  {backdropText}
                </div>
              )}
              
              {/* Product Image */}
              <div
                className={cn(
                  "relative z-20 transition-transform duration-700",
                  animateProduct && "animate-float"
                )}
                style={{
                  width: productPosition === 'center' ? 'auto' : '100%',
                  maxWidth: `${responsiveProductSize}px`
                }}
              >
                <img 
                  src={productImage} 
                  alt={headline} 
                  className="w-full h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)] mix-blend-normal"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
