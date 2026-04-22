import Link from 'next/link'

interface CategoryCardProps {
  icon: string
  nombre: string
  slug: string
  count?: number
}

export function CategoryCard({ icon, nombre, slug, count }: CategoryCardProps) {
  return (
    <Link href={`/fragancias?familia=${slug}`} className="block group">
      <div className="card-surface card-hover rounded-2xl p-6 text-center flex flex-col items-center gap-3">
        <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{icon}</span>
        <div>
          <p className="font-medium text-white group-hover:text-[#C9A96E] transition-colors text-sm">{nombre}</p>
          {count !== undefined && (
            <p className="text-xs text-[#606060] mt-0.5">{count} fragancias</p>
          )}
        </div>
      </div>
    </Link>
  )
}
