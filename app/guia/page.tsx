import Link from 'next/link'
import { DEMO_GLOSARIO } from '@/lib/demo-data'
import { GlossaryCard } from '@/components/ui/GlossaryCard'
import { formatPYG } from '@/lib/utils'

const OCASIONES = [
  { label: 'OFICINA', titulo: 'Trabajo & Diario', desc: 'Frescos y amaderados discretos. Acqua di Giò, Bleu de Chanel.', slug: 'trabajo' },
  { label: 'NOCHE', titulo: 'Eventos & Salidas', desc: 'Orientales y florales intensos. Good Girl, Flowerbomb.', slug: 'noche' },
  { label: 'CALOR', titulo: 'Clima Cálido', desc: 'Frescos y acuáticos. Acqua di Giò, versiones EDT.', slug: 'casual' },
  { label: 'REGALO', titulo: 'Opciones Seguras', desc: 'Frascos icónicos y versátiles. Good Girl, Sauvage.', slug: 'formal' },
  { label: 'ÁRABES', titulo: 'Oud & Especias', desc: 'Oud, ámbar, sándalo. Lattafa, Al Haramain.', slug: 'arabe' },
  { label: 'NICHO', titulo: 'Alta Perfumería', desc: 'Exclusividad y arte. Tom Ford, Creed.', slug: 'nicho' },
]

const PRESUPUESTOS = [
  { label: 'ENTRY', tope: 150000, desc: 'Dupes premium, árabes de entrada, minis de diseñador.' },
  { label: 'MID', tope: 300000, desc: 'Diseñadores entrada, árabes premium, minis de nicho.' },
  { label: 'HIGH', tope: 600000, desc: 'Diseñadores top, parfums, frascos full de nicho.' },
  { label: 'LUXURY', tope: null, desc: 'El mundo sin límites: Creed, Tom Ford, Amouage.' },
]

const TIPS = [
  { num: '01', titulo: 'Cómo aplicar', desc: 'Aplicá en los puntos de pulso: cuello, muñecas, detrás de las orejas. No frotés — dejá que el calor de tu piel lo desarrolle naturalmente.' },
  { num: '02', titulo: 'Layering básico', desc: 'Combiná dos perfumes: uno fresco como base y uno oriental encima. El resultado es tuyo y único. Muy popular en la cultura árabe.' },
  { num: '03', titulo: 'Dónde guardar', desc: 'Lejos del sol, el calor y la humedad. No en el baño. El lugar ideal es un cajón oscuro o una caja. El frío preserva la fragancia.' },
]

export default function GuiaPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">

        <div className="text-center mb-24 border-b border-[#E8E8E8] pb-16">
          <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-black border border-black px-4 py-2 mb-8 inline-block">
            Educación Olfativa
          </span>
          <h1 className="font-serif text-[48px] md:text-[64px] text-black mb-6">Guía de Perfumería</h1>
          <p className="font-sans text-[13px] text-gray-500 uppercase tracking-widest max-w-2xl mx-auto">
            El archivo definitivo para elegir tu próxima fragancia
          </p>
        </div>

        {/* Intro card */}
        <div className="bg-[#F5F5F5] border border-[#E8E8E8] p-12 mb-24 text-center">
          <p className="font-serif text-[24px] italic text-black leading-relaxed max-w-3xl mx-auto">
            "¿Alguna vez leíste 'sillage amaderado con acuerdo ámbar y fondo de oud' y no entendiste nada?"
          </p>
          <p className="font-sans text-[11px] tracking-widest uppercase text-gray-500 mt-6">
            Te lo explicamos todo, sin pretensiones.
          </p>
        </div>

        {/* Glosario preview */}
        <section className="mb-24">
          <div className="flex items-end justify-between border-b border-black pb-4 mb-8">
            <h2 className="font-serif text-[32px] text-black">Términos Clave</h2>
            <Link href="/guia/glosario" className="font-sans text-[10px] tracking-[0.2em] uppercase text-black hover:underline transition-colors">
              Glosario Completo →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-0 mb-12 border-t border-l border-[#E8E8E8]">
            {DEMO_GLOSARIO.slice(0, 4).map(e => (
              <div key={e.slug} className="border-r border-b border-[#E8E8E8]">
                <GlossaryCard termino={e.termino} pronunciacion={e.pronunciacion} definicion={e.definicion} ejemplo={e.ejemplo} />
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/guia/glosario"
              className="inline-block px-10 py-4 border border-black text-black font-sans text-[11px] tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-colors"
            >
              Explorar el Glosario Completo
            </Link>
          </div>
        </section>

        {/* Por ocasión */}
        <section className="mb-24">
          <div className="border-b border-black pb-4 mb-8">
            <h2 className="font-serif text-[32px] text-black">Por Ocasión</h2>
            <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-500 mt-2">Encuentra la firma olfativa correcta para cada momento</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-[#E8E8E8]">
            {OCASIONES.map(oc => (
              <Link
                key={oc.slug}
                href={`/enciclopedia/fragancias?ocasion=${oc.slug}`}
                className="block border-r border-b border-[#E8E8E8] p-8 hover:bg-[#F5F5F5] transition-colors group"
              >
                <span className="font-mono text-[10px] text-gray-400 block mb-4">{oc.label}</span>
                <h3 className="font-serif text-[24px] text-black mb-2">{oc.titulo}</h3>
                <p className="font-sans text-[12px] text-gray-600 leading-relaxed">{oc.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Por presupuesto */}
        <section className="mb-24">
          <div className="border-b border-black pb-4 mb-8">
            <h2 className="font-serif text-[32px] text-black">Por Presupuesto</h2>
            <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-500 mt-2">Opciones curadas en todos los rangos</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border-t border-l border-[#E8E8E8]">
            {PRESUPUESTOS.map(p => (
              <Link
                key={p.label}
                href={p.tope ? `/enciclopedia/fragancias?precioMax=${p.tope}` : '/enciclopedia/fragancias'}
                className="block border-r border-b border-[#E8E8E8] p-8 text-center hover:bg-black hover:text-white transition-colors group"
              >
                <span className="font-mono text-[10px] text-gray-400 group-hover:text-gray-500 block mb-4">{p.label}</span>
                <p className="font-sans text-[13px] tracking-wide uppercase text-black font-bold mb-4 group-hover:text-white transition-colors">
                  {p.tope ? `HASTA ${formatPYG(p.tope)}` : 'SIN LÍMITE'}
                </p>
                <p className="font-sans text-[11px] text-gray-500 group-hover:text-gray-400 leading-relaxed">{p.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Dupes */}
        <section className="mb-24">
          <div className="border border-black p-12 flex flex-col md:flex-row items-center gap-12 bg-[#F5F5F5]">
            <div className="w-16 h-16 bg-black text-white flex items-center justify-center font-serif text-[32px] flex-shrink-0">D</div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="font-serif text-[32px] text-black mb-4">La Cultura del Dupe Premium</h2>
              <p className="font-sans text-[13px] text-gray-600 leading-relaxed mb-8 max-w-2xl">
                Un dupe es una fragancia inspirada en otra de diseñador, elaborada con sus propias materias primas de alta calidad.
                No es una copia ilegal ni una imitación — es una obra independiente con un perfil olfativo similar.
                Nuestros dupes están estrictamente seleccionados para garantizar una experiencia fiel y duradera.
              </p>
              <Link
                href="/catalogo?categoria=dupe"
                className="inline-flex px-10 py-4 bg-black text-white font-sans text-[11px] tracking-[0.2em] uppercase hover:bg-[#1A1A1A] transition-colors"
              >
                Explorar Colección de Dupes
              </Link>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section>
          <div className="border-b border-black pb-4 mb-8">
            <h2 className="font-serif text-[32px] text-black">Manual de Uso</h2>
            <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-500 mt-2">Protocolos para maximizar tu experiencia</p>
          </div>
          <div className="grid md:grid-cols-3 gap-0 border-t border-l border-[#E8E8E8]">
            {TIPS.map(tip => (
              <div key={tip.num} className="border-r border-b border-[#E8E8E8] p-8 bg-white">
                <span className="font-mono text-[24px] text-gray-300 block mb-6">{tip.num}</span>
                <h3 className="font-serif text-[24px] text-black mb-4">{tip.titulo}</h3>
                <p className="font-sans text-[13px] text-gray-600 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}
