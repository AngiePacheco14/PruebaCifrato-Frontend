import { useInvoiceProcessor } from './hooks/useInvoiceProcessor'
import { FileUploader } from './components/FileUploader'
import { ProcessButton } from './components/ProcessButton'
import { ErrorBanner } from './components/ErrorBanner'
import { ResultsList } from './components/ResultsList'
import { LogoMarkIcon, UploadCloudIcon } from './components/icons'

function App() {
  const { files, status, results, errorMessage, addFiles, removeFile, clear, process } = useInvoiceProcessor()
  const loading = status === 'loading'

  return (
    <div className="min-h-screen bg-white lg:flex lg:h-screen lg:flex-col">
      <header className="shrink-0 border-b border-neutral-200 px-4 py-4 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <LogoMarkIcon className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-xl font-semibold text-neutral-900">Cifrato — Cálculo de retenciones</h1>
            <p className="text-sm text-neutral-500">
              Sube una o varias facturas electrónicas (XML UBL DIAN) y calcula ReteFuente, ReteIVA y ReteICA.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 py-6 lg:min-h-0 lg:flex-1 lg:grid-cols-[360px_1fr] lg:px-8">
        {/* Panel izquierdo: selección de archivos */}
        <div className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_1px_2px_rgba(20,23,26,0.04),0_8px_24px_rgba(20,23,26,0.06)] lg:min-h-0 lg:self-start lg:overflow-y-auto">
          <FileUploader files={files} onFilesChange={addFiles} onRemove={removeFile} disabled={loading} />

          <div className="flex items-center gap-3">
            <ProcessButton disabled={files.length === 0 || loading} loading={loading} onClick={process} />
            {(files.length > 0 || results.length > 0) && (
              <button
                type="button"
                onClick={clear}
                disabled={loading}
                className="text-sm text-neutral-500 hover:text-neutral-900 disabled:opacity-40"
              >
                Limpiar
              </button>
            )}
          </div>

          {status === 'error' && errorMessage && <ErrorBanner message={errorMessage} />}
        </div>

        {/* Panel derecho: resultados, con su propio scroll */}
        <div className="lg:min-h-0 lg:overflow-y-auto lg:pr-1">
          {results.length === 0 ? (
            <div className="flex h-full min-h-[200px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-neutral-200 text-sm text-neutral-400">
              <UploadCloudIcon className="h-6 w-6 text-neutral-300" />
              Los resultados aparecerán aquí luego de calcular las retenciones.
            </div>
          ) : (
            <ResultsList results={results} />
          )}
        </div>
      </div>
    </div>
  )
}

export default App
