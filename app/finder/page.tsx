'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DEMO_FRAGANCIAS } from '@/lib/demo-data'
import { FragranceCard } from '@/components/ui/FragranceCard'
import { calcMatchScore, formatPYG } from '@/lib/utils'

interface Prefs {
  ocasion: string
  sensaciones: string[]
  intensidad: string
  temporada: string
  presupuesto: number | null
}

const PASOS = [
  {
    numero: 1,
    pregunta: '¿Para qué ocasión buscás el perfume?',
    tipo: 'single' as const,
    opciones: [
      { label: 'Trabajo / Oficina', value: 'trabajo' },
      { label: 'Noche / Eventos', value: 'noche' },
      { label: 'Uso Diario / Casual', value: 'casual' },
      { label: 'Formal / Elegante', value: 'formal' },
      { label: 'Cita Romántica', value: 'romantico' },
    ],
    campo: 'ocasion',
  },
  {
    numero: 2,
    pregunta: '¿Qué sensación querés transmitir?',
    tipo: 'multi' as const,
    opciones: [
      { label: 'Fresco / Limpio', value: 'Fresco' },
      { label: 'Floral / Delicado', value: 'Floral' },
      { label: 'Cálido / Sensual', value: 'Oriental' },
      { label: 'Dulce / Gourmand', value: 'Gourmand' },
      { label: 'Amaderado / Profundo', value: 'Amaderado' },
      { label: 'Oud / Misterioso', value: 'arabe' },
    ],
    campo: 'sensaciones',
  },
  {
    numero: 3,
    pregunta: '¿Qué intensidad preferís?',
    tipo: 'single' as const,
    opciones: [
      { label: 'Discreto (A ras de piel)', value: 'discreto' },
      { label: 'Moderado (Estela elegante)', value: 'moderado' },
      { label: 'Potente (Deja rastro)', value: 'potente' },
    ],
    campo: 'intensidad',
  },
  {
    numero: 4,
    pregunta: '¿En qué temporada lo vas a usar más?',
    tipo: 'single' as const,
    opciones: [
      { label: 'Primavera / Verano', value: 'primavera' },
      { label: 'Otoño / Invierno', value: 'otoño' },
      { label: 'Versátil / Todo el año', value: 'todo_año' },
    ],
    campo: 'temporada',
  },
  {
    numero: 5,
    pregunta: '¿Cuál es tu presupuesto?',
    tipo: 'single' as const,
    opciones: [
      { label: `Hasta ${formatPYG(150000)}`, value: '150000' },
      { label: `${formatPYG(150000)} – ${formatPYG(300000)}`, value: '300000' },
      { label: `${formatPYG(300000)} – ${formatPYG(600000)}`, value: '600000' },
      { label: 'Sin límite', value: '9999999' },
    ],
    campo: 'presupuesto',
  },
]

export default function FinderPage() {
  const [paso, setPaso] = useState(0) // 0 = intro
  const [prefs, setPrefs] = useState<Prefs>({ ocasion: '', sensaciones: [], intensidad: '', temporada: '', presupuesto: null })
  const [loading, setLoading] = useState(false)
  const [resultados, setResultados] = useState<{ fragancia: typeof DEMO_FRAGANCIAS[0]; score: number }[]>([])

  const total = PASOS.length
  const progreso = paso === 0 ? 0 : (paso / total) * 100

  function setValor(campo: string, valor: string | number | null) {
    setPrefs(p => ({ ...p, [campo]: valor }))
  }

  function toggleSensacion(val: string) {
    setPrefs(p => ({
      ...p,
      sensaciones: p.sensaciones.includes(val)
        ? p.sensaciones.filter(s => s !== val)
        : [...p.sensaciones, val],
    }))
  }

  function siguiente() {
    if (paso < total) { setPaso(p => p + 1); return }
    calcular()
  }

  function calcular() {
    setLoading(true)
    setTimeout(() => {
      const familia = prefs.sensaciones[0] ?? undefined
      const scored = DEMO_FRAGANCIAS.map(f => ({
        fragancia: f,
        score: calcMatchScore(f, {
          familia,
          ocasion: prefs.ocasion,
          presupuestoMax: prefs.presupuesto ?? undefined,
        }),
      }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
      setResultados(scored)
      setLoading(false)
      setPaso(total + 1) // resultados
    }, 1500)
  }

  const pasoActual = PASOS[paso - 1]

  const puedeAvanzar = () => {
    if (!pasoActual) return false
    if (pasoActual.tipo === 'single') return !!prefs[pasoActual.campo as keyof Prefs]
    if (pasoActual.tipo === 'multi') return prefs.sensaciones.length > 0
    return false
  }

  // ── INTRO ───────────────────────────────────────────────
  if (paso === 0) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 pt-20">
        <div className="max-w-lg w-full text-center">
          <h1 className="font-serif text-[48px] md:text-[64px] font-bold text-black mb-6">
            BISSOUX FINDER
          </h1>
          <p className="font-sans text-[13px] tracking-widest uppercase text-gray-500 mb-12">
            5 preguntas · 2 minutos · Tu firma olfativa
          </p>
          <button
            onClick={() => setPaso(1)}
            className="px-12 py-4 bg-black text-white font-sans text-[11px] tracking-[0.2em] uppercase hover:bg-[#1A1A1A] transition-colors rounded-none"
          >
            Iniciar Análisis
          </button>
        </div>
      </div>
    )
  }

  // ── LOADING ──────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 pt-20">
        <div className="text-center">
          <div className="w-16 h-16 border-[1px] border-gray-200 border-t-black rounded-full animate-spin mx-auto mb-8" />
          <p className="font-serif text-[24px] text-black mb-2">Analizando perfil olfativo</p>
          <p className="font-sans text-[11px] tracking-widest text-gray-400 uppercase">Consultando el archivo Bissoux</p>
        </div>
      </div>
    )
  }

  // ── RESULTADOS ───────────────────────────────────────────
  if (paso === total + 1) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 border-b border-[#E8E8E8] pb-12">
            <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-black border border-black px-4 py-2 mb-8 inline-block">
              Análisis Completado
            </span>
            <h2 className="font-serif text-[48px] text-black">Tu Selección Personalizada</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {resultados.map(({ fragancia, score }, i) => (
              <div key={fragancia.id} className="flex flex-col gap-6">
                <FragranceCard
                  fragancia={fragancia}
                />
                <div className="bg-[#F5F5F5] p-6 border border-[#E8E8E8]">
                  <p className="font-sans text-[10px] uppercase tracking-widest text-gray-500 mb-4 border-b border-[#E8E8E8] pb-2">
                    Por qué te encantará
                  </p>
                  <ul className="text-[12px] font-sans text-black space-y-2">
                    {fragancia.categoria === prefs.sensaciones[0]?.toLowerCase() && <li>— Coincide con tu sensación preferida</li>}
                    {(fragancia.ocasiones as string[]).includes(prefs.ocasion) && <li>— Ideal para {prefs.ocasion}</li>}
                    {prefs.presupuesto && fragancia.precioPYG.bissoux && fragancia.precioPYG.bissoux <= prefs.presupuesto && <li>— Dentro de tu presupuesto</li>}
                    {i === 0 && <li className="font-bold">— El match más alto según tu perfil</li>}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-12 border-t border-[#E8E8E8]">
            <Link href="/asistente" className="px-10 py-4 bg-black text-white font-sans text-[11px] tracking-[0.2em] uppercase text-center hover:bg-[#1A1A1A] transition-colors rounded-none">
              Consultar Asistente IA
            </Link>
            <Link href="/catalogo" className="px-10 py-4 border border-black text-black font-sans text-[11px] tracking-[0.2em] uppercase text-center hover:bg-black hover:text-white transition-colors rounded-none">
              Ver Catálogo
            </Link>
            <button
              onClick={() => { setPaso(0); setPrefs({ ocasion: '', sensaciones: [], intensidad: '', temporada: '', presupuesto: null }); setResultados([]) }}
              className="px-10 py-4 text-gray-400 font-sans text-[11px] tracking-[0.2em] uppercase text-center hover:text-black transition-colors"
            >
              Reiniciar Quiz
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ── PREGUNTA ─────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-white pt-32 pb-24 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progreso */}
        <div className="mb-16">
          <div className="flex justify-between font-sans text-[11px] tracking-widest uppercase text-gray-500 mb-4">
            <span>Fase {paso} / {total}</span>
            <span>{Math.round(progreso)}%</span>
          </div>
          <div className="h-[1px] bg-[#E8E8E8] w-full overflow-hidden">
            <div
              className="h-full bg-black transition-all duration-500"
              style={{ width: `${progreso}%` }}
            />
          </div>
        </div>

        <h2 className="font-serif text-[36px] text-black mb-4 text-center">
          {pasoActual?.pregunta}
        </h2>

        {pasoActual?.tipo === 'multi' && (
          <p className="font-sans text-[12px] text-gray-500 text-center mb-12">Selecciona todas las opciones que apliquen</p>
        )}
        {pasoActual?.tipo !== 'multi' && <div className="h-12"></div>}

        <div className={`grid gap-4 mb-16 ${pasoActual?.opciones.length === 3 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
          {pasoActual?.opciones.map(op => {
            const campo = pasoActual.campo as keyof Prefs
            let isSelected = false
            if (pasoActual.tipo === 'single') {
              isSelected = prefs[campo] === op.value || prefs[campo] === Number(op.value)
            } else {
              isSelected = prefs.sensaciones.includes(op.value)
            }

            return (
              <button
                key={op.value}
                onClick={() => {
                  if (pasoActual.tipo === 'multi') {
                    toggleSensacion(op.value)
                  } else if (campo === 'presupuesto') {
                    setValor(campo, Number(op.value))
                  } else {
                    setValor(campo, op.value)
                  }
                }}
                className={`p-6 border text-center transition-all ${
                  isSelected
                    ? 'border-black bg-black text-white'
                    : 'border-[#E8E8E8] bg-white text-black hover:border-black'
                }`}
              >
                <div className="font-sans text-[13px] tracking-wide uppercase">{op.label}</div>
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between border-t border-[#E8E8E8] pt-8">
          <button
            onClick={() => setPaso(p => Math.max(0, p - 1))}
            className="font-sans text-[11px] tracking-[0.2em] uppercase text-gray-400 hover:text-black transition-colors"
          >
            Anterior
          </button>
          <button
            onClick={siguiente}
            disabled={!puedeAvanzar()}
            className={`px-10 py-4 font-sans text-[11px] tracking-[0.2em] uppercase rounded-none transition-all ${
              puedeAvanzar()
                ? 'bg-black text-white hover:bg-[#1A1A1A]'
                : 'bg-[#F5F5F5] text-gray-400 cursor-not-allowed'
            }`}
          >
            {paso === total ? 'Finalizar' : 'Siguiente'}
          </button>
        </div>
      </div>
    </div>
  )
}
