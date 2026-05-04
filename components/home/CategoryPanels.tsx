import Link from 'next/link'
import { getFragranceImage, HERO_IMAGES } from '@/lib/images'

interface PanelProps {
  href: string
  ariaLabel: string
  bgImage: string
  bgPosition?: string
  backdrop: string
  label: string
  productImage?: { src: string; alt: string }
  isLast?: boolean
}

function CategoryPanel({ href, ariaLabel, bgImage, bgPosition, backdrop, label, productImage, isLast }: PanelProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={`relative flex-1 group overflow-hidden h-[50vh] sm:h-[60vh] md:h-auto ${isLast ? '' : 'border-r border-b sm:border-b-0 sm:border-r border-white/10'} transition-[flex] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] md:hover:flex-[1.5]`}
    >
      <div
        role="presentation"
        className="absolute inset-0 bg-cover bg-center grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
        style={{ backgroundImage: `url(${bgImage})`, backgroundPosition: bgPosition }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/55 group-hover:bg-black/30 transition-colors duration-500" />
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        <span aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif font-bold text-white/[0.04] text-[8vw] select-none z-10 w-full">
          {backdrop}
        </span>
        {productImage && (
          <img
            src={productImage.src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="w-32 sm:w-40 md:w-48 relative z-20 mb-6 sm:mb-8 transition-transform duration-700 md:group-hover:-translate-y-4 drop-shadow-2xl"
          />
        )}
        <span className="font-sans text-[11px] tracking-[0.3em] text-white border border-white/40 px-6 py-2 uppercase relative z-20">
          {label}
        </span>
      </div>
    </Link>
  )
}

export function CategoryPanels() {
  return (
    <section aria-labelledby="categorias-heading" className="w-full flex flex-col md:flex-row md:h-[70vh] bg-black">
      <h2 id="categorias-heading" className="sr-only">Categorías de fragancias</h2>
      <CategoryPanel
        href="/enciclopedia?categoria=diseñador"
        ariaLabel="Explorar fragancias de diseñador"
        bgImage={HERO_IMAGES[4]}
        backdrop="DISEÑADOR"
        label="Diseñador"
        productImage={{ src: getFragranceImage('Bleu de Chanel', 'Chanel', '600x600'), alt: '' }}
      />
      <CategoryPanel
        href="/enciclopedia?categoria=arabe"
        ariaLabel="Explorar fragancias árabes"
        bgImage="/images/asad-elixir.png"
        bgPosition="center 20%"
        backdrop="ÁRABE"
        label="Árabe"
      />
      <CategoryPanel
        href="/enciclopedia?categoria=nicho"
        ariaLabel="Explorar fragancias de nicho"
        bgImage="/images/creed-rock.png"
        backdrop="NICHO"
        label="Nicho"
        isLast
      />
    </section>
  )
}
