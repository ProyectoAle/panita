'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 w-full z-50 h-[72px] transition-all duration-300 ease-in-out",
          scrolled
            ? "bg-white text-black border-b border-border"
            : "bg-black/40 backdrop-blur-md text-white border-transparent"
        )}
      >
        <nav aria-label="Navegación principal" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex justify-between items-center">
          {/* Logo */}
          <Link href="/" aria-label="Bissoux — Inicio" className="flex flex-col items-start justify-center group">
            <span className="font-serif text-2xl font-normal tracking-[0.35em] uppercase">
              BISSOUX
            </span>
            <span className={cn(
              "font-sans text-[9px] tracking-[0.2em] mt-0.5",
              scrolled ? "text-gray-mid" : "text-white/70"
            )}>
              Una fragancia para cada historia.
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center space-x-8">
            <li><NavLink href="/">INICIO</NavLink></li>
            <li><NavLink href="/catalogo">CATÁLOGO</NavLink></li>
            <li><NavLink href="/enciclopedia">ENCICLOPEDIA</NavLink></li>
            <li><NavLink href="/asistente">ASISTENTE</NavLink></li>
            <li><NavLink href="/finder">FINDER</NavLink></li>
            <li><NavLink href="/guia">GUÍA</NavLink></li>
            <li>
              <Link
                href="/catalogo"
                className={cn(
                  "px-[28px] py-[12px] text-xs tracking-[0.1em] uppercase font-medium transition-colors",
                  scrolled
                    ? "bg-sapphire text-white hover:bg-sapphire-mid"
                    : "bg-white text-black hover:bg-gray-100"
                )}
              >
                Comprar
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-drawer"
              className="p-2 -mr-2 transition-colors hover:opacity-70"
            >
              <Menu className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación móvil"
        className={cn(
          "fixed inset-0 z-50 bg-black text-white transition-opacity duration-500 ease-in-out",
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="absolute top-0 right-0 p-4">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Cerrar menú"
            className="p-4 hover:opacity-70 transition-opacity"
          >
            <X className="h-8 w-8" strokeWidth={1} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Navegación móvil" className="h-full flex flex-col items-center justify-center space-y-8">
          <MobileNavLink href="/catalogo" onClick={() => setIsMobileMenuOpen(false)}>Catálogo</MobileNavLink>
          <MobileNavLink href="/enciclopedia" onClick={() => setIsMobileMenuOpen(false)}>Enciclopedia</MobileNavLink>
          <MobileNavLink href="/asistente" onClick={() => setIsMobileMenuOpen(false)}>Asistente</MobileNavLink>
          <MobileNavLink href="/finder" onClick={() => setIsMobileMenuOpen(false)}>Finder</MobileNavLink>
          <MobileNavLink href="/guia" onClick={() => setIsMobileMenuOpen(false)}>Guía</MobileNavLink>
        </nav>
      </div>
    </>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="font-sans text-[12px] tracking-[0.15em] uppercase hover:opacity-60 transition-opacity"
    >
      {children}
    </Link>
  )
}

function MobileNavLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <Link
      onClick={onClick}
      href={href}
      className="font-serif text-[48px] lowercase hover:opacity-60 transition-opacity"
    >
      {children}
    </Link>
  )
}
