const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

export class ApiError extends Error {}

export async function apiPost<T>(path: string, body: FormData): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, { method: 'POST', body })
  } catch {
    throw new ApiError('No se pudo conectar con el backend. Verifica tu conexión o que el servicio esté disponible.')
  }

  if (!response.ok) {
    const message = await response
      .json()
      .then((body: { error?: string }) => body.error)
      .catch(() => undefined)
    throw new ApiError(message ?? `El backend respondió con un error (${response.status}).`)
  }

  return response.json() as Promise<T>
}
