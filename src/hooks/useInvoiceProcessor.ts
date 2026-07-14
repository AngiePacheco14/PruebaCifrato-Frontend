import { useCallback, useState } from 'react'
import { processInvoicesBatch } from '../api/invoices'
import { ApiError } from '../api/client'
import type { ProcessInvoiceBatchItemDTO } from '../types/invoice'

type Status = 'idle' | 'loading' | 'success' | 'error'

export function useInvoiceProcessor() {
  const [files, setFiles] = useState<File[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [results, setResults] = useState<ProcessInvoiceBatchItemDTO[]>([])
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const addFiles = useCallback((newFiles: FileList | File[]) => {
    const xmlFiles = Array.from(newFiles).filter((f) => f.name.toLowerCase().endsWith('.xml'))
    setFiles((prev) => [...prev, ...xmlFiles])
  }, [])

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const clear = useCallback(() => {
    setFiles([])
    setResults([])
    setStatus('idle')
    setErrorMessage(null)
  }, [])

  const process = useCallback(async () => {
    if (files.length === 0) return
    setStatus('loading')
    setErrorMessage(null)
    try {
      const results = await processInvoicesBatch(files)
      setResults(results)
      setStatus('success')
    } catch (err) {
      setErrorMessage(err instanceof ApiError ? err.message : 'Ocurrió un error inesperado procesando las facturas.')
      setStatus('error')
    }
  }, [files])

  return { files, status, results, errorMessage, addFiles, removeFile, clear, process }
}
