import type { SVGProps } from 'react'

// Set de íconos propio, mínimo (sin librería externa) — trazo uniforme,
// pensado para heredar color vía className (stroke="currentColor").
function Icon({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export function LogoMarkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <rect x="3.5" y="2.5" width="13" height="15" rx="2" />
      <path d="M7 7h6M7 10h6M7 13h3.5" />
    </Icon>
  )
}

export function UploadCloudIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M6.5 14.5A3.5 3.5 0 0 1 6 7.55a4.5 4.5 0 0 1 8.7-1.3A3.5 3.5 0 0 1 14.5 14.5H13" />
      <path d="M10 8.5v7M7.5 13l2.5-2.5L12.5 13" />
    </Icon>
  )
}

export function FileIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M6 2.5h5l3 3v12H6z" />
      <path d="M11 2.5v3h3" />
    </Icon>
  )
}

export function CheckCircleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <path d="M7 10.2l2 2 4-4.4" />
    </Icon>
  )
}

export function AlertCircleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 6.5v4" />
      <circle cx="10" cy="13.3" r="1" fill="currentColor" stroke="none" />
    </Icon>
  )
}

export function ChevronDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M5.5 8l4.5 4.5L14.5 8" />
    </Icon>
  )
}

export function TrashIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M4.5 6h11" />
      <path d="M8 6V4.5h4V6" />
      <path d="M5.5 6l.6 9.5a1.5 1.5 0 0 0 1.5 1.4h4.8a1.5 1.5 0 0 0 1.5-1.4L14.5 6" />
    </Icon>
  )
}

export function WalletIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <rect x="2.5" y="5.5" width="15" height="10.5" rx="2" />
      <path d="M2.5 8.5h15" />
      <path d="M13 12h2.5" />
    </Icon>
  )
}
