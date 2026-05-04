import Link from 'next/link'
import { DEMO_FRAGANCIAS } from '@/lib/demo-data'
import { getFragranceImage } from '@/lib/images'
import { CinematicHero } from '@/components/CinematicHero'
import { VideoHero } from '@/components/VideoHero'
import { TrustStrip } from '@/components/home/TrustStrip'
import { FragranceCarousel } from '@/components/home/FragranceCarousel'
import { AutumnShowcase } from '@/components/home/AutumnShowcase'
import { CategoryPanels } from '@/components/home/CategoryPanels'
import { InstagramGrid } from '@/components/home/InstagramGrid'

export default function Home() {
  const disponiblesPY = DEMO_FRAGANCIAS.filter(f => f.disponiblePY).slice(0, 4)

  return (
    <main className="overflow-x-hidden bg-white selection:bg-black selection:text-white">

      {/* HERO 1 — VIDEO */}
      <VideoHero
        youtubeId="W0Cxdr63hQQ"
        overline="LA REFERENCIA DE PERFUMERÍA EN PARAGUAY"
        headline={"Una fragancia\npara cada historia."}
        ctaText="Explorar catálogo"
        ctaHref="/enciclopedia"
      />

      <TrustStrip />

      {/* SEPARADOR 1: CITA EDITORIAL */}
      <section className="py-16 sm:py-20 md:py-24 bg-white text-center px-4">
        <p className="font-serif italic text-xl sm:text-2xl md:text-4xl text-black max-w-3xl mx-auto leading-relaxed">
          "El perfume es la forma más intensa del recuerdo."
        </p>
        <span className="block mt-4 sm:mt-6 font-sans text-xs uppercase tracking-widest text-gray-mid">
          — Jean Paul Guerlain
        </span>
      </section>

      <CategoryPanels />

      <FragranceCarousel fragancias={DEMO_FRAGANCIAS.slice(0, 12)} title="Últimos Ingresos" viewAllHref="/enciclopedia" />

      {/* HERO 4 — DISPONIBLES PY */}
      <CinematicHero
        height="80vh"
        bgColor="black"
        bgImage="/images/perfumes-group.png"
        bgImageOverlay={0.4}
        backdropText="PARAGUAY"
        overline="STOCK CONFIRMADO"
        headline="Conseguilos ahora."
        subheadline="Envíos desde Ciudad del Este a todo el país"
        textPosition="right"
        productPosition="left"
      />

      <AutumnShowcase fragancias={disponiblesPY} />


      {/* FINDER */}
      <CinematicHero
        height="90vh"
        bgColor="black"
        bgImage="/images/bleu-chanel-silk.png"
        bgImageOverlay={0.35}
        backdropText="FINDER"
        overline="¿NO SABÉS QUÉ ELEGIR?"
        headline={"Encontrá tu perfume\nideal en 5 preguntas."}
        ctaText="Iniciar quiz"
        ctaHref="/finder"
        ctaStyle="outline-white"
        textPosition="center"
        productPosition="center"
      >
        <div className="flex justify-center mt-6">
          <Link href="/asistente" className="font-sans text-[12px] tracking-wide text-white/60 hover:text-white border-b border-white/30 hover:border-white pb-1 transition-all">
            O hablar con el asistente de IA →
          </Link>
        </div>
      </CinematicHero>

      {/* HERO 7 — TIENDA */}
      <CinematicHero
        height="100vh"
        bgColor="white"
        productImage={getFragranceImage('Sauvage', 'Dior', '800x800')}
        productSize={460}
        backdropText="TIENDA"
        overline="TIENDA OFICIAL BISSOUX"
        headline={"Originales y dupes\npremium."}
        subheadline={"Perfumes de nicho, diseñador y árabe.\nEnvíos a todo Paraguay."}
        ctaText="Ver tienda"
        ctaHref="/tienda"
        ctaStyle="outline-black"
        textPosition="left"
        productPosition="right"
      >
        <ul className="mt-8 space-y-3 font-sans text-[13px] text-black/60">
          <li className="flex items-center gap-3"><span aria-hidden="true" className="text-sapphire">✦</span> Originales garantizados</li>
          <li className="flex items-center gap-3"><span aria-hidden="true" className="text-sapphire">✦</span> Dupes premium seleccionados</li>
          <li className="flex items-center gap-3"><span aria-hidden="true" className="text-sapphire">✦</span> Tarjeta · Transferencia · Efectivo</li>
        </ul>
      </CinematicHero>

      <InstagramGrid />
    </main>
  )
}
