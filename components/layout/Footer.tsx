import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-dark pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Col 1 */}
          <div className="flex flex-col items-start space-y-4">
            <Link href="/" className="flex flex-col items-start group">
              <span className="font-serif text-[32px] font-normal tracking-[0.35em] uppercase">
                BISSOUX
              </span>
              <span className="font-sans text-[12px] text-gray-mid tracking-[0.05em] mt-2">
                Una fragancia para cada historia.
              </span>
            </Link>
            <div className="flex space-x-4 pt-4 font-sans text-[13px] tracking-wide text-gray-400">
              <a href="https://instagram.com/bissoux.py" className="hover:text-white transition-colors">@bissoux.py IG</a>
              <a href="https://tiktok.com/@bissoux.py" className="hover:text-white transition-colors">TikTok</a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-sans text-[11px] tracking-[0.2em] text-gray-mid uppercase mb-2">Explorar</h4>
            <Link href="/enciclopedia" className="font-sans text-[13px] text-gray-400 hover:text-white transition-colors">Enciclopedia</Link>
            <Link href="/enciclopedia/marcas" className="font-sans text-[13px] text-gray-400 hover:text-white transition-colors">Marcas</Link>
            <Link href="/guia/glosario" className="font-sans text-[13px] text-gray-400 hover:text-white transition-colors">Notas y Familias</Link>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-sans text-[11px] tracking-[0.2em] text-gray-mid uppercase mb-2">Comunidad</h4>
            <Link href="/comunidad" className="font-sans text-[13px] text-gray-400 hover:text-white transition-colors">Reseñas</Link>
            <Link href="/comunidad" className="font-sans text-[13px] text-gray-400 hover:text-white transition-colors">Colecciones</Link>
            <Link href="/guia" className="font-sans text-[13px] text-gray-400 hover:text-white transition-colors">Guía</Link>
            <Link href="/guia/glosario" className="font-sans text-[13px] text-gray-400 hover:text-white transition-colors">Glosario</Link>
          </div>

          {/* Col 4 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-sans text-[11px] tracking-[0.2em] text-gray-mid uppercase mb-2">Tienda</h4>
            <Link href="/catalogo" className="font-sans text-[13px] text-gray-400 hover:text-white transition-colors">Catálogo</Link>
            <Link href="/perfil/pedidos" className="font-sans text-[13px] text-gray-400 hover:text-white transition-colors">Mis pedidos</Link>
            <Link href="/contacto" className="font-sans text-[13px] text-gray-400 hover:text-white transition-colors">Contacto</Link>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-dark pt-12 pb-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h4 className="font-sans text-[11px] tracking-[0.2em] uppercase mb-2">Novedades y Lanzamientos</h4>
            <p className="font-sans text-[13px] text-gray-400">Suscribite para enterarte antes que nadie.</p>
          </div>
          <div className="flex w-full md:w-auto">
            <input 
              type="email" 
              placeholder="Tu email" 
              className="bg-transparent border-b border-white text-white px-0 py-2 w-full md:w-64 focus:outline-none focus:border-gray-400 transition-colors font-sans text-sm rounded-none"
            />
            <button className="ml-4 px-6 py-2 border border-white text-xs tracking-[0.1em] uppercase hover:bg-sapphire hover:border-sapphire hover:text-white transition-colors rounded-none">
              Suscribirse
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-dark pt-8 flex flex-col md:flex-row justify-between items-center font-sans text-[11px] text-gray-500 tracking-wider">
          <p>© 2025 Bissoux · Ciudad del Este, Paraguay</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/terminos" className="hover:text-white transition-colors">Términos</Link>
            <Link href="/privacidad" className="hover:text-white transition-colors">Privacidad</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
