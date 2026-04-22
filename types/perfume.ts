// ============================================================
// TYPES — BISSOUX PERFUMERÍA
// Derivados exactamente de la estructura de DEMO_DATA
// ============================================================

export interface Nota {
  slug: string
  nombre: string
}

export interface Piramide {
  salida: Nota[]
  corazon: Nota[]
  fondo: Nota[]
}

export interface Acorde {
  nombre: string
  porcentaje: number
}

export interface Metricas {
  longevidad: number
  sillage: number
  precioCalidad: number
  rating: number
  totalVotos: number
  totalReseñas: number
}

export interface PrecioPYG {
  min: number
  max: number
  bissoux: number | null
}

export interface ComunidadPY {
  loTienen: number
  loQuieren: number
  loProbaron: number
}

export interface Marca {
  slug: string
  nombre: string
  pais: string
}

export type Categoria = 'diseñador' | 'nicho' | 'arabe' | 'dupe'
export type Concentracion = 'EDP' | 'EDT' | 'Parfum' | 'EDC'
export type Genero = 'masculino' | 'femenino' | 'unisex'
export type Ocasion = 'casual' | 'noche' | 'trabajo' | 'formal' | 'romantico'
export type Temporada = 'primavera' | 'verano' | 'otoño' | 'invierno' | 'todo_año'

export interface Fragancia {
  id: string
  slug: string
  nombre: string
  marca: Marca
  categoria: Categoria
  concentracion: Concentracion
  genero: Genero
  familia: string
  año: number
  perfumista: string | null
  descripcion: string
  imagen: string
  imagenes: string[]
  piramide: Piramide
  acordes: Acorde[]
  metricas: Metricas
  ocasiones: Ocasion[]
  temporadas: Temporada[]
  disponiblePY: boolean
  precioPYG: PrecioPYG
  comunidadPY: ComunidadPY
  enTiendaBissoux?: boolean
}

export interface Usuario {
  username: string
  ciudad: string
  avatar: string | null
  totalReseñas: number
}

export interface MetricasResena {
  longevidad: number
  sillage: number
  precioCalidad: number
}

export interface Resena {
  id: string
  usuario: Usuario
  fragancia: {
    slug: string
    nombre: string
    marca: string
  }
  rating: number
  metricas: MetricasResena
  texto: string
  tags: string[]
  ocasionUso: string
  util: number
  creadoEn: string
}

export interface EntradaGlosario {
  slug: string
  termino: string
  pronunciacion?: string
  categoria: 'estructura' | 'intensidad' | 'familias' | 'arabe' | 'mercado'
  definicion: string
  ejemplo: string
}

export interface BisscouxBrand {
  nombre: string
  slogan: string
  tagline: string
  ubicacion: string
  cobertura: string
  instagram: string
  tiktok: string
  localFisico: boolean
  metodoPago: string[]
  envios: {
    local: string
    asuncion: string
    interior: string
  }
}
