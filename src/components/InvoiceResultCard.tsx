import type { ProcessInvoiceResponse } from '../types/invoice'
import { formatCurrency, formatPercent, TAX_TYPE_LABELS } from '../lib/format'

interface InvoiceResultCardProps {
  filename: string
  invoice: ProcessInvoiceResponse
}

export function InvoiceResultCard({ filename, invoice }: InvoiceResultCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 px-5 py-4">
        <div>
          <p className="text-xs text-slate-400">{filename}</p>
          <h3 className="font-semibold text-slate-900">{invoice.issuer_name}</h3>
          <p className="text-sm text-slate-500">
            NIT {invoice.issuer_nit} · Factura {invoice.invoice_number}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400">Total factura</p>
          <p className="font-semibold text-slate-900">{formatCurrency(invoice.invoice_total)}</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-2 font-medium">Tipo</th>
              <th className="px-5 py-2 font-medium">Concepto</th>
              <th className="px-5 py-2 font-medium">Base</th>
              <th className="px-5 py-2 font-medium">Tarifa</th>
              <th className="px-5 py-2 font-medium">Valor</th>
              <th className="px-5 py-2 font-medium">Justificación</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoice.calculations.map((calc, index) => (
              <tr key={index}>
                <td className="px-5 py-3 font-medium text-slate-700">{TAX_TYPE_LABELS[calc.tax_type]}</td>
                <td className="px-5 py-3 text-slate-500">{calc.concept_id ?? 'N/A'}</td>
                <td className="px-5 py-3 text-slate-500">{formatCurrency(calc.base_amount)}</td>
                <td className="px-5 py-3 text-slate-500">{formatPercent(calc.tariff_applied)}</td>
                <td className="px-5 py-3 font-medium text-slate-900">{formatCurrency(calc.calculated_value)}</td>
                <td className="max-w-xs px-5 py-3 text-xs text-slate-400" title={calc.legal_basis}>
                  {calc.justification}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-6 border-t border-slate-100 bg-slate-50 px-5 py-3 text-sm">
        <span>
          <span className="text-slate-400">Total ReteFuente:</span>{' '}
          <span className="font-medium text-slate-700">{formatCurrency(invoice.summary.total_retefuente)}</span>
        </span>
        <span>
          <span className="text-slate-400">Total ReteIVA:</span>{' '}
          <span className="font-medium text-slate-700">{formatCurrency(invoice.summary.total_reteiva)}</span>
        </span>
        <span>
          <span className="text-slate-400">Total ReteICA:</span>{' '}
          <span className="font-medium text-slate-700">{formatCurrency(invoice.summary.total_reteica)}</span>
        </span>
      </div>
    </div>
  )
}
