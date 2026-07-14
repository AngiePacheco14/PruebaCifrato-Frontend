import type { ProcessInvoiceBatchItemDTO } from '../types/invoice'
import { formatCurrency } from '../lib/format'

interface BatchSummaryProps {
  results: ProcessInvoiceBatchItemDTO[]
}

export function BatchSummary({ results }: BatchSummaryProps) {
  const successful = results.filter((r) => r.success && r.invoice)
  const failed = results.length - successful.length

  const totals = successful.reduce(
    (acc, r) => {
      acc.retefuente += Number(r.invoice!.summary.total_retefuente)
      acc.reteiva += Number(r.invoice!.summary.total_reteiva)
      acc.reteica += Number(r.invoice!.summary.total_reteica)
      return acc
    },
    { retefuente: 0, reteiva: 0, reteica: 0 },
  )

  return (
    <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:grid-cols-5">
      <Stat label="Facturas" value={String(results.length)} />
      <Stat label="Exitosas" value={String(successful.length)} />
      <Stat label="Con error" value={String(failed)} />
      <Stat label="Total ReteFuente" value={formatCurrency(String(totals.retefuente))} />
      <Stat label="Total ReteIVA + ReteICA" value={formatCurrency(String(totals.reteiva + totals.reteica))} />
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-400">{label}</p>
      <p className="font-semibold text-slate-900">{value}</p>
    </div>
  )
}
