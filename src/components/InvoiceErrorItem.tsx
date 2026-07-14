import { AlertCircleIcon } from './icons'

interface InvoiceErrorItemProps {
  filename: string
  error?: string
}

export function InvoiceErrorItem({ filename, error }: InvoiceErrorItemProps) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3">
      <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
      <div className="text-sm">
        <p className="font-medium text-red-800">{filename}</p>
        <p className="text-red-600">{error ?? 'No se pudo procesar esta factura.'}</p>
      </div>
    </div>
  )
}
