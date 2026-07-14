// Espeja 1:1 el contrato JSON de internal/infrastructure/rest/dto/*.go.
// Los montos son strings (decimal-safe en el backend), no numbers.

export type TaxType = 'RETEFUENTE' | 'RETEIVA' | 'RETEICA'

export interface CalculationDTO {
  tax_type: TaxType
  concept_id: number | null
  concept_name: string | null
  base_amount: string
  tariff_applied: string
  calculated_value: string
  legal_basis: string
  justification: string
}

export interface SummaryDTO {
  total_retefuente: string
  total_reteiva: string
  total_reteica: string
}

export interface ProcessInvoiceResponse {
  cufe: string
  invoice_number: string
  issuer_nit: string
  issuer_name: string
  invoice_total: string
  summary: SummaryDTO
  calculations: CalculationDTO[]
}

export interface ProcessInvoiceBatchItemDTO {
  filename: string
  success: boolean
  invoice?: ProcessInvoiceResponse
  error?: string
}

export interface ErrorResponse {
  error: string
}
