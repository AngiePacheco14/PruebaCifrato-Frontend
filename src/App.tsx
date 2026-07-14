import { useInvoiceProcessor } from './hooks/useInvoiceProcessor'
import { FileUploader } from './components/FileUploader'
import { ProcessButton } from './components/ProcessButton'
import { ErrorBanner } from './components/ErrorBanner'
import { ResultsList } from './components/ResultsList'

function App() {
  const { files, status, results, errorMessage, addFiles, removeFile, clear, process } = useInvoiceProcessor()
  const loading = status === 'loading'

  return (
    <div className="mx-auto min-h-screen max-w-4xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Cifrato — Motor de retenciones</h1>
        <p className="mt-1 text-slate-500">
          Subí una o varias facturas electrónicas (XML UBL DIAN) y calculá ReteFuente, ReteIVA y ReteICA.
        </p>
      </header>

      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <FileUploader files={files} onFilesChange={addFiles} onRemove={removeFile} disabled={loading} />

        <div className="flex items-center gap-3">
          <ProcessButton disabled={files.length === 0 || loading} loading={loading} onClick={process} />
          {(files.length > 0 || results.length > 0) && (
            <button
              type="button"
              onClick={clear}
              disabled={loading}
              className="text-sm text-slate-500 hover:text-slate-700 disabled:opacity-40"
            >
              Limpiar
            </button>
          )}
        </div>

        {status === 'error' && errorMessage && <ErrorBanner message={errorMessage} />}
      </div>

      <div className="mt-6">
        <ResultsList results={results} />
      </div>
    </div>
  )
}

export default App
