const PILLARS = [
  '37.000+ FRAGANCIAS',
  'COMUNIDAD PARAGUAYA',
  '3 MÉTODOS DE PAGO',
  'ENVÍOS A TODO EL PAÍS',
] as const

export function TrustStrip() {
  return (
    <section aria-label="Pilares de Bissoux" className="bg-white border-b border-border py-4 sm:h-[80px] sm:flex sm:items-center">
      <ul className="w-full grid grid-cols-2 md:grid-cols-4">
        {PILLARS.map((item, i) => (
          <li key={item} className={`flex items-center justify-center h-full py-4 ${i > 0 ? 'border-l border-sapphire/20' : ''}`}>
            <span className="font-sans text-[9px] sm:text-[11px] tracking-[0.2em] uppercase text-black font-medium text-center px-3 sm:px-4">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
