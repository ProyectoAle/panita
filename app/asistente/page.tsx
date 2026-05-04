'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DEMO_FRAGANCIAS } from '@/lib/demo-data'
import { formatPYG } from '@/lib/utils'

interface Message {
  role: 'bot' | 'user'
  text: string
  cards?: typeof DEMO_FRAGANCIAS
}

const SUGERENCIAS = [
  'Perfume árabe potente y duradero',
  'Algo similar al Sauvage pero más accesible',
  `Tengo ${formatPYG(200000)} ¿qué me recomendás?`,
  'Un dupe premium de calidad',
  'Perfume para regalar a una mujer',
]

const MSG_INICIAL: Message = {
  role: 'bot',
  text: 'Bienvenido al Asistente Bissoux.\n\nSoy especialista en alta perfumería. Contame qué buscás — una ocasión especial, un presupuesto en guaraníes, algo similar a un perfume que ya usás, o simplemente cómo querés sentirte — y te recomendaré lo mejor de nuestro catálogo.',
}

function getRecomendaciones(query: string) {
  const q = query.toLowerCase()
  if (q.includes('árabe') || q.includes('arabe') || q.includes('oud')) {
    return DEMO_FRAGANCIAS.filter(f => f.categoria === 'arabe').slice(0, 3)
  }
  if (q.includes('sauvage') || q.includes('dupe') || q.includes('barato') || q.includes('accesible')) {
    return DEMO_FRAGANCIAS.filter(f => f.categoria === 'dupe' || f.precioPYG.min < 150000).slice(0, 3)
  }
  if (q.includes('mujer') || q.includes('femenino') || q.includes('regalo')) {
    return DEMO_FRAGANCIAS.filter(f => f.genero === 'femenino').slice(0, 3)
  }
  if (q.includes('200') || q.includes('150') || q.includes('presupuesto')) {
    return DEMO_FRAGANCIAS.filter(f => f.precioPYG.min <= 200000).slice(0, 3)
  }
  return [...DEMO_FRAGANCIAS].sort((a, b) => b.metricas.rating - a.metricas.rating).slice(0, 3)
}

interface ChatPanelProps {
  messages: Message[]
  input: string
  setInput: (value: string) => void
  typing: boolean
  enviar: (texto: string) => void
}

function ChatPanel({ messages, input, setInput, typing, enviar }: ChatPanelProps) {
  return (
    <div className="flex flex-col h-full bg-white border border-border">
      {/* Header */}
      <div className="flex items-center gap-4 p-6 border-b border-border bg-gray-light">
        <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-serif text-xl">B</div>
        <div>
          <p className="font-serif text-[18px] text-black">Asistente Bissoux</p>
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-gray-500 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-black inline-block" /> En línea
          </p>
        </div>
      </div>

      {/* Mensajes */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 min-h-0 bg-white">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'bot' && (
              <div className="flex items-start gap-4 max-w-[85%]">
                <div className="w-8 h-8 rounded-full border border-black flex items-center justify-center font-serif text-sm flex-shrink-0 mt-1 text-black">B</div>
                <div className="space-y-4">
                  <div className="bg-gray-light border border-border px-5 py-4 text-[13px] font-sans text-black leading-relaxed whitespace-pre-line rounded-none">
                    {msg.text}
                  </div>
                  {msg.cards && msg.cards.length > 0 && (
                    <div className="space-y-3">
                      {msg.cards.map(f => (
                        <Link
                          key={f.id}
                          href={`/enciclopedia/fragancias/${f.slug}`}
                          className="flex items-center gap-4 border border-border hover:border-black p-4 transition-colors group bg-white"
                        >
                          <img src={f.imagen} alt={f.nombre} className="w-12 h-12 object-contain bg-gray-light p-1" />
                          <div className="flex-1 min-w-0">
                            <p className="font-sans text-[13px] text-black group-hover:underline truncate">{f.nombre}</p>
                            <p className="font-sans text-[10px] uppercase tracking-widest text-gray-500">{f.marca.nombre}</p>
                          </div>
                          <span className="font-mono text-[11px] text-black flex-shrink-0">{formatPYG(f.precioPYG.min)}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
            {msg.role === 'user' && (
              <div className="bg-black text-white px-5 py-4 text-[13px] font-sans rounded-none max-w-[75%]">
                {msg.text}
              </div>
            )}
          </div>
        ))}

        {typing && (
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full border border-black flex items-center justify-center font-serif text-sm flex-shrink-0 mt-1 text-black">B</div>
            <div className="bg-gray-light border border-border px-5 py-4 flex gap-1 rounded-none">
              {[0, 1, 2].map(d => (
                <div key={d} className="w-1.5 h-1.5 bg-black rounded-full animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sugerencias */}
      {messages.length === 1 && (
        <div className="px-6 pb-4 flex flex-wrap gap-2 bg-white">
          {SUGERENCIAS.map(s => (
            <button
              key={s}
              onClick={() => enviar(s)}
              className="border border-border text-gray-500 hover:text-black hover:border-black text-[11px] font-sans tracking-wide px-4 py-2 transition-colors rounded-none"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-border bg-gray-light">
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); enviar(input) } }}
            placeholder="Escribe un mensaje..."
            rows={1}
            className="flex-1 border border-border bg-white px-4 py-4 font-sans text-[13px] text-black placeholder:text-gray-400 focus:outline-none focus:border-black resize-none rounded-none max-h-32 overflow-y-auto"
          />
          <button
            onClick={() => enviar(input)}
            disabled={!input.trim() || typing}
            className="px-6 py-4 bg-black text-white font-sans text-[11px] tracking-[0.2em] uppercase hover:bg-gray-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed rounded-none"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AsistentePage() {
  const [messages, setMessages] = useState<Message[]>([MSG_INICIAL])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [recomendaciones, setRecomendaciones] = useState<typeof DEMO_FRAGANCIAS>([])
  const [activeTab, setActiveTab] = useState<'chat' | 'resultados'>('chat')

  function enviar(texto: string) {
    if (!texto.trim()) return
    const userMsg: Message = { role: 'user', text: texto }
    setMessages(m => [...m, userMsg])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      const recs = getRecomendaciones(texto)
      const botMsg: Message = {
        role: 'bot',
        text: 'Basado en tu consulta, te recomiendo estas opciones:',
        cards: recs,
      }
      setMessages(m => [...m, botMsg])
      setRecomendaciones(prev => {
        const slugs = new Set(prev.map(f => f.slug))
        return [...prev, ...recs.filter(f => !slugs.has(f.slug))]
      })
      setTyping(false)
      setActiveTab('resultados')
    }, 1500)
  }

  const ResultadosPanel = () => (
    <div className="h-full overflow-y-auto p-6 bg-white border-l border-border">
      {recomendaciones.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-center py-20">
          <p className="font-sans text-[11px] tracking-[0.2em] text-gray-400 uppercase">Esperando análisis...</p>
        </div>
      ) : (
        <div className="space-y-6">
          <p className="font-serif text-[24px] text-black border-b border-border pb-4">Recomendaciones Activas</p>
          {recomendaciones.map(f => (
            <div key={f.id} className="border border-border p-6">
              <div className="flex gap-6 mb-6">
                <div className="w-24 h-24 bg-gray-light flex items-center justify-center p-2 flex-shrink-0">
                  <img src={f.imagen} alt={f.nombre} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">{f.marca.nombre}</p>
                  <p className="font-serif text-[20px] text-black mb-2">{f.nombre}</p>
                  <p className="text-[12px] font-sans text-gray-600 leading-relaxed">
                    Excelente relación precio-calidad ({f.metricas.precioCalidad}/10) y longevidad de {f.metricas.longevidad}/10.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 pt-4 border-t border-border">
                <Link href={`/enciclopedia/fragancias/${f.slug}`} className="flex-1 py-3 text-center border border-black text-black font-sans text-[10px] tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-colors">
                  Ver Detalles
                </Link>
                {f.precioPYG.bissoux && (
                  <Link href={`/catalogo/${f.slug}`} className="flex-1 py-3 text-center bg-black text-white font-sans text-[10px] tracking-[0.2em] uppercase hover:bg-gray-dark transition-colors">
                    Adquirir
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div className="min-h-screen pt-24 pb-12 flex flex-col bg-white">
      <div className="max-w-[1400px] mx-auto w-full px-4 flex-1 flex flex-col py-6">

        {/* Mobile tabs */}
        <div className="flex md:hidden gap-2 mb-6">
          {(['chat', 'resultados'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 font-sans text-[11px] tracking-[0.2em] uppercase transition-all border ${
                activeTab === tab ? 'bg-black text-white border-black' : 'bg-white text-gray-400 border-border hover:text-black'
              }`}
            >
              {tab === 'chat' ? 'Chat' : `Resultados (${recomendaciones.length})`}
            </button>
          ))}
        </div>

        {/* Desktop: split panel | Mobile: tabs */}
        <div className="flex-1 grid md:grid-cols-[3fr_2fr] gap-0 min-h-[600px] h-[calc(100vh-200px)]">
          <div className={`${activeTab === 'chat' ? 'block' : 'hidden md:block'} h-full`}>
            <ChatPanel messages={messages} input={input} setInput={setInput} typing={typing} enviar={enviar} />
          </div>
          <div className={`${activeTab === 'resultados' ? 'block' : 'hidden md:block'} h-full`}>
            <ResultadosPanel />
          </div>
        </div>
      </div>
    </div>
  )
}
