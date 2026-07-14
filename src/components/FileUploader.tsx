interface FileUploaderProps {
  files: File[]
  onFilesChange: (files: FileList | File[]) => void
  onRemove: (index: number) => void
  disabled: boolean
}

export function FileUploader({ files, onFilesChange, onRemove, disabled }: FileUploaderProps) {
  return (
    <div className="space-y-3">
      <label
        className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
          disabled
            ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
            : 'cursor-pointer border-slate-300 text-slate-600 hover:border-purple-400 hover:bg-purple-50'
        }`}
      >
        <span className="font-medium">Hacé clic para elegir facturas XML</span>
        <span className="text-sm text-slate-400">o arrastralas acá — podés seleccionar varias a la vez</span>
        <input
          type="file"
          multiple
          accept=".xml,application/xml"
          disabled={disabled}
          className="hidden"
          onChange={(e) => {
            if (e.target.files) onFilesChange(e.target.files)
            e.target.value = ''
          }}
        />
      </label>

      {files.length > 0 && (
        <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`} className="flex items-center justify-between gap-3 px-4 py-2 text-sm">
              <span className="truncate text-slate-700">{file.name}</span>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onRemove(index)}
                className="shrink-0 text-slate-400 hover:text-red-500 disabled:opacity-40"
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
