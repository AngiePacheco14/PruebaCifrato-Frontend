import { useMemo, type ComponentType, type SVGProps } from 'react'
import type { ProcessInvoiceBatchItemDTO } from '../types/invoice'
import { formatCurrency } from '../lib/format'
import { AlertCircleIcon, CheckCircleIcon, FileIcon, WalletIcon } from './icons'

interface BatchSummaryProps {
  results: ProcessInvoiceBatchItemDTO[]
}

export function BatchSummary({ results }: BatchSummaryProps) {
  const { successful, failed, totals } = useMemo(() => {
    const successful = results.filter((r) => r.success && r.invoice)
    const totals = successful.reduce(
      (acc, r) => {
        acc.retefuente += Number(r.invoice!.summary.total_retefuente)
        acc.reteiva += Number(r.invoice!.summary.total_reteiva)
        acc.reteica += Number(r.invoice!.summary.total_reteica)
        return acc
      },
      { retefuente: 0, reteiva: 0, reteica: 0 },
    )
    return { successful, failed: results.length - successful.length, totals }
  }, [results])

  return (
    <div className="mb-4 rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-[0_1px_2px_rgba(20,23,26,0.04),0_8px_24px_rgba(20,23,26,0.06)]">
      <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl bg-neutral-50 px-2 py-2.5 shadow-inner">
        <Chip icon={FileIcon} label="Facturas" value={results.length} tone="neutral" />
        <Chip icon={CheckCircleIcon} label="Exitosas" value={successful.length} tone="accent" />
        <Chip icon={AlertCircleIcon} label="Con error" value={failed} tone={failed > 0 ? 'error' : 'neutral'} />
      </div>

      <div className="mt-3.5 border-t border-neutral-100 pt-3.5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">Retenciones totales</p>
        <div className="grid grid-cols-3 gap-2">
          <Stat icon={WalletIcon} label="ReteFuente" value={formatCurrency(String(totals.retefuente))} />
          <Stat icon={WalletIcon} label="ReteIVA" value={formatCurrency(String(totals.reteiva))} />
          <Stat icon={WalletIcon} label="ReteICA" value={formatCurrency(String(totals.reteica))} />
        </div>
      </div>
    </div>
  )
}

type Tone = 'neutral' | 'accent' | 'error'

function Chip({
  icon: IconComponent,
  label,
  value,
  tone,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  label: string
  value: number
  tone: Tone
}) {
  const cls = {
    neutral: 'bg-neutral-100 text-neutral-600',
    accent: 'bg-emerald-50 text-emerald-700',
    error: 'bg-red-50 text-red-600',
  }[tone]

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs ${cls}`}>
      <IconComponent className="h-3.5 w-3.5" />
      <span className="font-semibold">{value}</span>
      <span className="text-neutral-500">{label}</span>
    </span>
  )
}

function Stat({ icon: IconComponent, label, value }: { icon: ComponentType<SVGProps<SVGSVGElement>>; label: string; value: string }) {
  return (
    <div className="rounded-lg bg-neutral-50 p-2.5">
      <span className="mb-1.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 text-emerald-600">
        <IconComponent className="h-3.5 w-3.5" />
      </span>
      <p className="text-xs text-neutral-500">{label}</p>
      <p className="text-sm font-semibold text-emerald-700">{value}</p>
    </div>
  )
}
