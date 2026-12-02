// language: TypeScript, file: src/components/ui/Placeholder.tsx, target: Página Prumo (dark-tech)
// Marca visualmente todo dado ainda não substituído. O projeto não pode exibir um placeholder
// cru sem sinalização, senão um número demonstrativo passa por dado real.
// No dark o chip é âmbar tracejado sobre fundo elevado: salta do verde-sinal e do ciano,
// então ninguém confunde um placeholder com um valor apurado.

import { isPlaceholder } from '../../lib/format'

type PlaceholderProps = {
  value: string
  className?: string
}

export function Placeholder({ value, className = '' }: PlaceholderProps) {
  if (!isPlaceholder(value)) {
    return <span className={className}>{value}</span>
  }

  return (
    <span
      className={`tech-value inline-block max-w-full break-all rounded-sm border border-dashed border-amber-400/50 bg-amber-400/10 px-4 py-2 text-[0.8em] font-medium text-amber-200/95 ${className}`}
      title="Dado demonstrativo. Substituir pelo valor real antes de publicar."
    >
      {value}
    </span>
  )
}
