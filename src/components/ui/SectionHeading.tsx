// language: TypeScript, file: src/components/ui/SectionHeading.tsx, target: Página Prumo (dark-tech)
// Cabeçalho de seção no vocabulário tech: um traço de console com nó quadrado abre a
// seção, o eyebrow fala em mono maiúsculo e o heading carrega a promessa.
// O componente aceita um contador opcional de seção (ex.: "02 / 09"), que dá à página
// a leitura de documento indexado em vez de site institucional.

import type { ReactNode } from 'react'
import { useReveal } from '../../hooks/useReveal'

type SectionHeadingProps = {
  eyebrow: string
  heading: string
  lead?: ReactNode
  theme?: 'light' | 'dark'
  as?: 'h2' | 'h3'
  align?: 'left' | 'center'
  /** Índice da seção no documento, exibido como "02 / 09" ao lado do traço. */
  sectionIndex?: string
  sectionTotal?: string
}

export function SectionHeading({
  eyebrow,
  heading,
  lead,
  theme = 'light',
  as = 'h2',
  align = 'left',
  sectionIndex,
  sectionTotal,
}: SectionHeadingProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>()
  const Heading = as

  // No dark as duas variantes convergem para a mesma paleta; o parâmetro
  // permanece para quando uma seção clara for reintroduzida.
  const eyebrowColor = theme === 'dark' ? 'text-signal' : 'text-signal'
  const headingColor = theme === 'dark' ? 'text-white' : 'text-ink'
  const leadColor = theme === 'dark' ? 'text-ink-muted' : 'text-ink-muted'

  return (
    <div
      ref={ref}
      data-visible={isVisible}
      className={`reveal flex flex-col gap-24 ${
        align === 'center' ? 'items-center text-center' : 'items-start'
      }`}
    >
      {/* Traço de console: linha que sai do verde-sinal, nó na ponta, contador à direita. */}
      <div className="flex w-full items-center gap-16">
        <span
          aria-hidden="true"
          className="size-[6px] shrink-0 rotate-45 bg-signal"
          style={{ boxShadow: '0 0 8px rgba(61, 220, 151, 0.7)' }}
        />
        <span aria-hidden="true" className="tech-rule min-w-0 flex-1" />
        {sectionIndex ? (
          <span className="tech-label shrink-0 tabular-nums text-ink-faint">
            {sectionIndex}
            {sectionTotal ? <span className="text-ink-faint"> / {sectionTotal}</span> : null}
          </span>
        ) : null}
      </div>

      <span className={`tech-label ${eyebrowColor}`}>{eyebrow}</span>

      <Heading className={`heading-2 max-w-[680px] ${headingColor}`}>{heading}</Heading>

      {lead ? <div className={`body-3 max-w-[680px] ${leadColor}`}>{lead}</div> : null}
    </div>
  )
}
