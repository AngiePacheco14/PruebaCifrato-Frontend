# PruebaCifrato-Frontend

Frontend en React + Vite + TypeScript + Tailwind CSS para [Cifrato](https://github.com/AngiePacheco14/PruebaCifrato)
— motor de retenciones (ReteFuente/ReteIVA/ReteICA) sobre facturas electrónicas colombianas.

Permite subir una o varias facturas XML (UBL DIAN), calcularlas contra el backend, y ver el
resultado por factura: retenciones por concepto (base, tarifa, valor, justificación) y un
resumen agregado cuando se procesa más de una factura a la vez.

## Arquitectura

```
src/
  api/          cliente fetch + funciones por endpoint (siempre usa POST /invoices/batch)
  types/        tipos TS que espejan 1:1 los DTOs JSON del backend
  hooks/        useInvoiceProcessor — el único estado no trivial de la app
  lib/          formateo de moneda/porcentaje, sin lógica de negocio
  components/   componentes de presentación (uploader, tabla de resultados, resumen, errores)
  App.tsx       composición de layout
```

Sin router (una sola vista) ni estado global — alcanza con hooks de React para este alcance.

## Correr en local

Requiere el backend de [PruebaCifrato](https://github.com/AngiePacheco14/PruebaCifrato)
corriendo (local o desplegado).

```bash
cp .env.example .env.local        # VITE_API_URL apuntando al backend
npm install
npm run dev                       # http://localhost:5173
```

## Build

```bash
npm run build
```

## Despliegue

Pensado para Vercel: importar el repo, framework preset Vite, variable de entorno
`VITE_API_URL` apuntando a la URL pública del backend. El backend debe tener el origen de
Vercel en su `CORS_ALLOWED_ORIGINS`.
