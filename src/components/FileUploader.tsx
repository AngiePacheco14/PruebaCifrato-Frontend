import { FileIcon, TrashIcon, UploadCloudIcon } from './icons'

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
        className={`flex flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed px-4 py-5 text-center transition-colors ${
          disabled
            ? 'cursor-not-allowed border-neutral-200 bg-neutral-50 text-neutral-400'
            : 'cursor-pointer border-neutral-300 text-neutral-600 hover:border-emerald-400 hover:bg-emerald-50'
        }`}
      >
        <UploadCloudIcon className={`h-6 w-6 ${disabled ? 'text-neutral-300' : 'text-emerald-600'}`} />
        <span className="text-sm font-medium">Elige facturas XML</span>
        <span className="text-xs text-neutral-400">o arrástralas aquí — puedes elegir varias</span>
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
        <ul className="divide-y divide-neutral-200 rounded-xl border border-neutral-200">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`} className="flex items-center gap-2.5 px-3.5 py-2 text-sm">
              <FileIcon className="h-4 w-4 shrink-0 text-neutral-400" />
              <span className="min-w-0 flex-1 truncate text-neutral-700">{file.name}</span>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onRemove(index)}
                aria-label={`Quitar ${file.name}`}
                className="shrink-0 rounded-md p-1 text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-500 disabled:opacity-40"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
