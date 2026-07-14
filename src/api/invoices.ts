import { apiPost } from './client'
import type { ProcessInvoiceBatchItemDTO } from '../types/invoice'

interface BatchResponse {
  results: ProcessInvoiceBatchItemDTO[]
}

// Siempre se usa /invoices/batch, incluso para 1 archivo: un único código de
// llamada y un único shape de respuesta, con éxito/error por factura sin que
// un archivo inválido tumbe el resto del lote.
export async function processInvoicesBatch(files: File[]): Promise<ProcessInvoiceBatchItemDTO[]> {
  const formData = new FormData()
  for (const file of files) {
    formData.append('files', file)
  }
  const { results } = await apiPost<BatchResponse>('/invoices/batch', formData)
  return results
}
