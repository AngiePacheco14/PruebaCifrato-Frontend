import type { ProcessInvoiceBatchItemDTO } from '../types/invoice'
import { InvoiceResultCard } from './InvoiceResultCard'
import { InvoiceErrorItem } from './InvoiceErrorItem'
import { BatchSummary } from './BatchSummary'

interface ResultsListProps {
  results: ProcessInvoiceBatchItemDTO[]
}

export function ResultsList({ results }: ResultsListProps) {
  if (results.length === 0) return null

  return (
    <div className="space-y-4">
      {results.length > 1 && <BatchSummary results={results} />}
      {results.map((item) =>
        item.success && item.invoice ? (
          <InvoiceResultCard key={item.filename} filename={item.filename} invoice={item.invoice} />
        ) : (
          <InvoiceErrorItem key={item.filename} filename={item.filename} error={item.error} />
        ),
      )}
    </div>
  )
}
