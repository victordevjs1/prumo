// language: TypeScript, file: src/components/ui/Icon.tsx, target: Página Prumo (dark-tech)
// Ícones desenhados à mão em traço de 1.5, grade de 24 — nenhuma dependência de ~2 MB
// para um punhado de glifos, e o traço fica consistente com o resto do sistema.
// O conjunto tech (activity, database, lock, terminal, layers, gauge) é o vocabulário
// visual que sustenta a leitura de instrumento.

import type { SVGProps } from 'react'

export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'check'
  | 'menu'
  | 'close'
  | 'plus'
  | 'compass'
  | 'shuffle'
  | 'target'
  | 'banner'
  | 'quote'
  | 'alert'
  | 'activity'
  | 'database'
  | 'lock'
  | 'terminal'
  | 'layers'
  | 'gauge'
  | 'crosshair'
  | 'bolt'

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName
  /** Lado do quadrado em px. O traço escala junto para não perder peso. */
  size?: number
}

export function Icon({ name, size = 24, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  )
}

const paths: Record<IconName, React.ReactNode> = {
  'arrow-right': (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  'arrow-up-right': (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  menu: (
    <>
      <path d="M4 8h16" />
      <path d="M4 16h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="m15 9-1.8 4.2L9 15l1.8-4.2Z" />
    </>
  ),
  shuffle: (
    <>
      <path d="M4 7h4l8 10h4" />
      <path d="M4 17h4l2-2.5" />
      <path d="m17 4 3 3-3 3" />
      <path d="m17 14 3 3-3 3" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 4v2M12 18v2M4 12h2M18 12h2" />
    </>
  ),
  banner: (
    <>
      <path d="M6 3v18" />
      <path d="M6 5h11l-2.5 4L17 13H6" />
    </>
  ),
  quote: (
    <>
      <path d="M9 6c-2.8 1-4.5 3.4-4.5 6.5V18h5v-5.5H6.4c0-2 .9-3.4 2.6-4.2Z" />
      <path d="M19 6c-2.8 1-4.5 3.4-4.5 6.5V18h5v-5.5h-3.1c0-2 .9-3.4 2.6-4.2Z" />
    </>
  ),
  alert: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.5" />
      <path d="M12 16h.01" />
    </>
  ),
  /* Sinal de atividade: a curva que representa dado vivo, não dado parado. */
  activity: <path d="M3 12h3.5l2.5-7 4 14 2.5-7H21" />,
  /* Banco de dados em três discos: a fonte da verdade. */
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
      <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="9.5" rx="1.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m7.5 10 2.5 2-2.5 2" />
      <path d="M13 14h4" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 8 4.5-8 4.5-8-4.5Z" />
      <path d="m4 12 8 4.5 8-4.5" />
      <path d="m4 16.5 8 4.5 8-4.5" />
    </>
  ),
  /* Medidor: o ponteiro mostra o desvio, que é o próprio nome do método. */
  gauge: (
    <>
      <path d="M4 17a8 8 0 1 1 16 0" />
      <path d="m12 17 4-5" />
    </>
  ),
  crosshair: (
    <>
      <circle cx="12" cy="12" r="7" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
    </>
  ),
  bolt: <path d="M13 3 5.5 13.5H11l-1 7.5L18.5 10.5H13Z" />,
}
