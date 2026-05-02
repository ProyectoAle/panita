import Link from 'next/link'
import { DEMO_FRAGANCIAS } from '@/lib/demo-data'
import { getFragranceImage } from '@/lib/images'
import { VideoHero } from '@/components/VideoHero'
import { EtherealShadow } from '@/components/ui/etheral-shadow'
import { FragranceCarousel } from '@/components/home/FragranceCarousel'
import { CategoryPanels } from '@/components/home/CategoryPanels'
import { InstagramGrid } from '@/components/home/InstagramGrid'

export default function Home() {
  return (
    <>
      {/* HERO — VIDEO */}
      <VideoHero
        youtubeId="dQw4w9WgXcQ"
        headline="Una fragancia\npara cada historia."
        subheadline="Descubre aromas que capturan tus momentos únicos"
        ctaText="Explorar"
        ctaHref="/enciclopedia"
      />

      {/* RESTO DE SECCIONES */}
      <section className="py-20 bg-white text-center px-4 border-y border-border">
        <p className="font-serif italic text-2xl md:text-3xl text-black max-w-2xl mx-auto leading-relaxed">
          "El perfume es la forma más intensa del recuerdo."
        </p>
        <span className="block mt-4 font-sans text-xs uppercase tracking-widest text-gray-mid">
          — Jean Paul Guerlain
        </span>
      </section>

      {/* CATEGORÍAS */}
      <CategoryPanels />

      {/* ÚLTIMOS INGRESOS */}
      <FragranceCarousel fragancias={DEMO_FRAGANCIAS.slice(0, 12)} title="Últimos Ingresos" viewAllHref="/enciclopedia" />

      {/* FINDER + ASISTENTE */}
      <section className="relative py-32 px-4 bg-white">
        <EtherealShadow
          color="rgba(200, 200, 200, 1)"
          animation={{ scale: 60, speed: 70 }}
          noise={{ opacity: 0.3, scale: 1.2 }}
          sizing="fill"
          className="absolute inset-0"
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-gray-mid mb-4">
            FINDER
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-black leading-tight mb-4">
            Encontrá tu perfume<br />ideal en 5 preguntas.
          </h2>
          <p className="font-sans text-sm text-gray-mid mb-8 max-w-md mx-auto">
            Un quiz rápido que te ayuda a descubrir fragancias que se adaptan a tu estilo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/finder"
              className="font-sans text-[13px] tracking-wide text-white bg-black px-8 py-3 hover:bg-black/90 transition-all"
            >
              Iniciar quiz
            </Link>
            <Link
              href="/asistente"
              className="font-sans text-[12px] tracking-wide text-gray-mid hover:text-black border-b border-gray-mid hover:border-black pb-1 transition-all"
            >
              O hablar con el asistente de IA →
            </Link>
          </div>
        </div>
      </section>

      {/* TIENDA */}
      <section className="relative py-32 px-4 md:px-8 bg-white border-y border-border">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-gray-mid mb-4">
              TIENDA OFICIAL BISSOUX
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-black leading-tight mb-4">
              Originales y dupes<br />premium.
            </h2>
            <p className="font-sans text-sm text-gray-mid mb-8 max-w-md">
              Perfumes de nicho, diseñador y árabe.
              Envíos a todo Paraguay.
            </p>
            <Link
              href="/tienda"
              className="inline-block font-sans text-[13px] tracking-wide text-white bg-black px-8 py-3 hover:bg-black/80 transition-all"
            >
              Ver tienda
            </Link>
            <ul className="mt-10 space-y-3 font-sans text-[13px] text-gray-mid">
              <li className="flex items-center gap-3"><span aria-hidden="true" className="text-sapphire">✦</span> Originales garantizados</li>
              <li className="flex items-center gap-3"><span aria-hidden="true" className="text-sapphire">✦</span> Dupes premium seleccionados</li>
              <li className="flex items-center gap-3"><span aria-hidden="true" className="text-sapphire">✦</span> Tarjeta · Transferencia · Efectivo</li>
            </ul>
          </div>
          <div className="flex justify-center">
            <img
              src={getFragranceImage('Sauvage', 'Dior', '800x800')}
              alt="Perfume destacado"
              className="w-full max-w-md object-contain"
            />
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <InstagramGrid />
    </>
  )
}
