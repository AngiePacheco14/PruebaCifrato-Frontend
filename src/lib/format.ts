import type { TaxType } from '../types/invoice'

export const TAX_TYPE_LABELS: Record<TaxType, string> = {
  RETEFUENTE: 'Retención en la fuente',
  RETEIVA: 'ReteIVA',
  RETEICA: 'ReteICA',
}

const currencyFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

// El backend devuelve montos como strings decimal-safe (a veces sin
// decimales, ej. "52049172" en vez de "52049172.00"). Solo se parsean para
// *mostrarlos* formateados, nunca para recalcular — el backend ya sumó todo.
export function formatCurrency(value: string): string {
  const parsed = Number(value)
  if (Number.isNaN(parsed)) return value
  return currencyFormatter.format(parsed)
}

export function formatPercent(value: string): string {
  const parsed = Number(value)
  if (Number.isNaN(parsed)) return value
  return `${parsed}%`
}
