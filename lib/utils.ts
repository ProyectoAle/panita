import { Fragancia } from "@/types/perfume";

// Formatea guaraníes: 299000 → "Gs. 299.000"
export function formatPYG(amount: number): string {
  return 'Gs. ' + amount.toLocaleString('es-PY')
}

// Scoring del Finder — pesos: familia 40%, ocasión 30%, presupuesto 30%
export function calcMatchScore(
  fragancia: Fragancia,
  prefs: { familia?: string; ocasion?: string; presupuestoMax?: number }
): number {
  let score = 0
  if (prefs.familia &&
      fragancia.familia.toLowerCase().includes(prefs.familia.toLowerCase()))
    score += 40
  if (prefs.ocasion && fragancia.ocasiones.includes(prefs.ocasion as any))
    score += 30
  if (prefs.presupuestoMax && fragancia.precioPYG.bissoux !== null &&
      fragancia.precioPYG.bissoux <= prefs.presupuestoMax)
    score += 30
  return score
}

import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
