// language: TypeScript, file: src/components/FinalCTA.tsx, target: Página Prumo (dark-tech)
// CTA final, idêntico ao do topo. Fecha a página repetindo a mesma oferta e a mesma
// promessa — sem introduzir uma segunda oferta concorrente.
// No dark vira um painel de destaque com halo de sinal: o único ponto da página, além do
// hero, onde o glow aparece em área grande.

import { HERO } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'

export function FinalCTA() {
  const { ref, isVisible } = useReveal<HTMLDivElement>({ threshold: 0.15 })

  return (
    <section
      id="cta-final"
      aria-labelledby="cta-final-heading"
      className="relative bg-prumo-base px-24 pb-80 sm:px-32 sm:pb-96"
    >
      <div
        ref={ref}
        data-visible={isVisible}
        className="reveal tech-panel tech-corners relative mx-auto flex max-w-[1280px] flex-col items-start gap-32 overflow-hidden rounded-xl px-32 py-48 sm:px-64 sm:py-80"
      >
        <div
          aria-hidden="true"
          className="tech-halo pointer-events-none absolute inset-x-0 top-0 h-full"
        />

        <span className="relative tech-label text-signal">Último passo</span>

        <h2 id="cta-final-heading" className="relative heading-3 max-w-[720px] text-ink">
          Trinta minutos para saber onde a sua margem está vazando.
        </h2>

        <p className="relative body-3 max-w-[680px] text-ink-muted">
          Se a decisão está travada por falta de número confiável, a conversa de diagnóstico
          resolve a primeira camada. Sem custo, sem apresentação institucional e com retorno
          por escrito, tenha ou não projeto no fim.
        </p>

        <div className="relative flex flex-col gap-16 sm:flex-row sm:items-center sm:gap-24">
          <Button as="a" href="#diagnostico" size="lg" icon="arrow-right">
            {HERO.ctaPrimary}
          </Button>
          <a
            href={`mailto:${'{{email_contato}}'}`}
            className="inline-flex min-h-32 items-center gap-8 press button-md text-ink-muted hover:text-ink"
          >
            Preferir por e-mail
            <Icon name="arrow-up-right" size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}
