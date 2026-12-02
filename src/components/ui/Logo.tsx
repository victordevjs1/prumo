// language: TypeScript, file: src/components/ui/Logo.tsx, target: Página Prumo (dark-tech)
// Marca do Método Prumo. O glifo é o prumo: linha vertical, massa na base e o fio de
// referência. No tema dark o glifo é traçado no verde-sinal e ganha glow contido —
// a marca passa a ser uma luz sobre o fundo, não uma tinta.

type LogoProps = {
  theme?: 'light' | 'dark'
  withWordmark?: boolean
  className?: string
}

export function Logo({ theme = 'light', withWordmark = true, className = '' }: LogoProps) {
  // No dark as duas variantes convergem: a palavra é clara e o glifo é sinal.
  const textColor = theme === 'dark' ? 'text-white' : 'text-ink'
  const markColor = 'text-signal'

  return (
    <span className={`inline-flex items-center gap-8 ${className}`}>
      <svg
        width="22"
        height="26"
        viewBox="0 0 22 26"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={markColor}
        style={{ filter: 'drop-shadow(0 0 6px rgba(61, 220, 151, 0.45))' }}
        aria-hidden="true"
        focusable="false"
      >
        {/* fio de prumo */}
        <path d="M11 1.5v16" />
        {/* massa na base */}
        <path d="m11 25-4.5-7.5h9L11 25Z" />
        {/* referência horizontal */}
        <path d="M4.5 5.5h13" />
      </svg>

      {withWordmark ? (
        <span className={`title-2 tracking-[-0.02em] ${textColor}`}>
          Método Prumo
        </span>
      ) : null}
    </span>
  )
}
