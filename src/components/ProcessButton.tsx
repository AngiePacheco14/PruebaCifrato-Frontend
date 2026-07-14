interface ProcessButtonProps {
  disabled: boolean
  loading: boolean
  onClick: () => void
}

export function ProcessButton({ disabled, loading, onClick }: ProcessButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 font-medium text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:shadow-none"
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
      )}
      {loading ? 'Calculando…' : 'Calcular retenciones'}
    </button>
  )
}
