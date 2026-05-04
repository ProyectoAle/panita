interface GlossaryCardProps {
  termino: string;
  pronunciacion?: string;
  definicion: string;
  ejemplo?: string;
}

export function GlossaryCard({ termino, pronunciacion, definicion, ejemplo }: GlossaryCardProps) {
  return (
    <div className="bg-gray-light p-8 h-full transition-all duration-300 hover:bg-black group cursor-default">
      <div className="flex items-baseline gap-3 mb-3">
        <h3 className="font-serif text-[28px] text-black group-hover:text-white transition-colors">
          {termino}
        </h3>
        {pronunciacion && (
          <span className="font-sans text-[12px] text-gray-500 italic group-hover:text-gray-400 transition-colors">
            {pronunciacion}
          </span>
        )}
      </div>
      
      <p className="font-sans text-[15px] leading-relaxed text-gray-800 group-hover:text-white transition-colors">
        {definicion}
      </p>
      
      {ejemplo && (
        <p className="mt-4 font-sans text-[13px] text-gray-500 italic group-hover:text-gray-400 transition-colors">
          Ej: "{ejemplo}"
        </p>
      )}
    </div>
  )
}
