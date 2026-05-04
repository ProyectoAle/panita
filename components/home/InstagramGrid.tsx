import { HERO_IMAGES } from '@/lib/images'

export function InstagramGrid() {
  return (
    <section aria-labelledby="instagram-heading" className="bg-white min-h-[60vh] sm:min-h-[70vh] flex flex-col items-center justify-center py-12 sm:py-20 px-4">
      <header className="text-center mb-10 sm:mb-16">
        <h2 id="instagram-heading" className="font-serif text-4xl sm:text-6xl md:text-[80px] leading-none text-black mb-4 hover:opacity-70 transition-opacity">
          <a href="https://instagram.com/bissoux.py" target="_blank" rel="noopener noreferrer">@bissoux.py</a>
        </h2>
        <p className="font-sans text-[13px] sm:text-[15px] text-gray-500 tracking-wide">
          Seguinos para inspiración diaria
        </p>
      </header>

      <ul className="w-full max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0 border border-border">
        {Array.from({ length: 6 }).map((_, i) => (
          <li key={i}>
            <a
              href="https://instagram.com/bissoux.py"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver post ${i + 1} en Instagram de @bissoux.py`}
              className="block aspect-square relative group overflow-hidden bg-gray-light border-[0.5px] border-border"
            >
              <img
                src={HERO_IMAGES[i % HERO_IMAGES.length]}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-sans text-xs tracking-widest uppercase border border-white px-4 py-2">
                  Ver en IG
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
