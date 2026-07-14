import { useState } from 'react'
import type { ProcessInvoiceResponse } from '../types/invoice'
import { formatCurrency, formatPercent, TAX_TYPE_LABELS } from '../lib/format'
import { CheckCircleIcon, ChevronDownIcon } from './icons'

interface InvoiceResultCardProps {
  filename: string
  invoice: ProcessInvoiceResponse
}

export function InvoiceResultCard({ filename, invoice }: InvoiceResultCardProps) {
  const [expanded, setExpanded] = useState(false)

  const totalRetenido =
    Number(invoice.summary.total_retefuente) + Number(invoice.summary.total_reteiva) + Number(invoice.summary.total_reteica)
  const totalNeto = Number(invoice.invoice_total) - totalRetenido

  return (
    <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(20,23,26,0.04),0_8px_24px_rgba(20,23,26,0.06)]">
      <div className="flex flex-wrap items-start justify-between gap-2 px-5 py-4">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
              <CheckCircleIcon className="h-3 w-3" />
              Procesada
            </span>
            <p className="truncate text-xs text-neutral-400">{filename}</p>
          </div>
          <h3 className="font-semibold text-neutral-900">{invoice.issuer_name}</h3>
          <p className="text-sm text-neutral-500">
            NIT {invoice.issuer_nit} · Factura {invoice.invoice_number}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-neutral-400">Total antes de retenciones</p>
          <p className="font-semibold text-neutral-900">{formatCurrency(invoice.invoice_total)}</p>
          <p className="mt-1.5 text-xs text-neutral-400">Neto con retenciones aplicadas</p>
          <p className="font-semibold text-emerald-700">{formatCurrency(String(totalNeto))}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 px-5 py-3">
        <div className="flex flex-wrap gap-2">
          <RetentionPill label="ReteFuente" value={invoice.summary.total_retefuente} />
          <RetentionPill label="ReteIVA" value={invoice.summary.total_reteiva} />
          <RetentionPill label="ReteICA" value={invoice.summary.total_reteica} />
        </div>
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
        >
          {expanded ? 'Ocultar detalle' : 'Ver detalle'}
          <ChevronDownIcon className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {expanded && (
        <div className="overflow-x-auto border-t border-neutral-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-50 text-xs uppercase text-neutral-500">
              <tr>
                <th className="px-5 py-2 font-medium">Tipo</th>
                <th className="px-5 py-2 font-medium">Concepto</th>
                <th className="px-5 py-2 font-medium">Base</th>
                <th className="px-5 py-2 font-medium">Tarifa</th>
                <th className="px-5 py-2 font-medium">Valor</th>
                <th className="px-5 py-2 font-medium">Justificación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {invoice.calculations.map((calc, index) => (
                <tr key={index}>
                  <td className="px-5 py-3 font-medium text-neutral-700">{TAX_TYPE_LABELS[calc.tax_type]}</td>
                  <td className="px-5 py-3 text-neutral-500">{calc.concept_name ?? 'N/A'}</td>
                  <td className="px-5 py-3 text-neutral-500">{formatCurrency(calc.base_amount)}</td>
                  <td className="px-5 py-3 text-neutral-500">{formatPercent(calc.tariff_applied)}</td>
                  <td className="px-5 py-3 font-medium text-neutral-900">{formatCurrency(calc.calculated_value)}</td>
                  <td className="max-w-xs px-5 py-3 text-xs text-neutral-400" title={calc.legal_basis}>
                    {calc.justification}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function RetentionPill({ label, value }: { label: string; value: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
      {label}: {formatCurrency(value)}
    </span>
  )
}
