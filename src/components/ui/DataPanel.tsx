// language: TypeScript, file: src/components/ui/DataPanel.tsx, target: Página Prumo (dark-tech)
// Painel de dados do hero. É o componente que transforma a página de "site de consultoria"
// em "instrumento de leitura": cabeçalho de console com fileira de nós, barras proporcionais
// que se preenchem da esquerda para a direita quando o painel entra em tela, leitura de
// ciclo de caixa com sinal negativo em âmbar, e a lista de desvios.
//
// *As larguras das barras chegam como fração (0–1) e são aplicadas via scaleX, não via width.
//  Animar width força layout a cada frame; transform compõe na GPU. Com cinco painéis em tela
//  isso é a diferença entre rolagem fluida e rolagem travada no mobile.

import { HERO_PANEL } from '../../data/site'
import { useReveal } from '../../hooks/useReveal'
import { Icon } from './Icon'

/** Cor da barra por tom semântico: base neutra, warn âmbar, signal verde. */
const barTone = {
  base: 'bg-ink-ghost',
  warn: 'bg-amber-400/70',
  signal: 'bg-signal',
} as const

export function DataPanel() {
  const { ref, isVisible } = useReveal<HTMLDivElement>({ threshold: 0.25 })

  return (
    <figure ref={ref} data-visible={isVisible} className="reveal flex flex-col gap-16">
      {/* ---- Painel principal: estrutura de resultado ---- */}
      <div className="tech-panel tech-corners relative overflow-hidden rounded-xl">
        {/* Varredura: uma linha de luz desce pelo painel ao revelar. Roda uma vez. */}
        {isVisible ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal to-transparent"
            style={{ animation: 'scanline 1600ms var(--ease-sharp) 200ms 1 both' }}
          />
        ) : null}

        {/* Cabeçalho de console */}
        <div className="flex items-center justify-between gap-16 border-b border-prumo-line px-24 py-16">
          <div className="flex items-center gap-12">
            <span aria-hidden="true" className="flex gap-4">
              <span className="size-[6px] rounded-full bg-signal/80" />
              <span className="size-[6px] rounded-full bg-ink-ghost" />
              <span className="size-[6px] rounded-full bg-ink-ghost" />
            </span>
            <span className="tech-label text-ink-muted">{HERO_PANEL.title}</span>
          </div>
          <span className="tech-value text-[0.6875rem] text-ink-faint">{HERO_PANEL.window}</span>
        </div>

        {/* Barras proporcionais */}
        <div className="flex flex-col gap-24 px-24 py-32">
          {HERO_PANEL.rows.map((row, index) => (
            <div key={row.id} className="flex flex-col gap-8">
              <div className="flex items-baseline justify-between gap-16">
                <span className="title-4 text-ink-muted">{row.label}</span>
                <span className="tech-value text-[0.8125rem] text-ink">{row.mark}</span>
              </div>

              <div className="h-[5px] w-full overflow-hidden rounded-full bg-void">
                <div
                  className={`h-full origin-left rounded-full ${barTone[row.tone]}`}
                  style={{
                    width: `${row.width * 100}%`,
                    transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
                    transition: `transform 900ms var(--ease-sharp) ${index * 120}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Leitura de ciclo de caixa: o descasamento em destaque. */}
        <div className="border-t border-prumo-line bg-void/50 px-24 py-20">
          <div className="flex items-center justify-between gap-16 pb-12">
            <span className="tech-label text-ink-faint">{HERO_PANEL.cash.label}</span>
            <span className="tech-value text-[0.8125rem] font-medium text-amber-300">
              {HERO_PANEL.cash.delta}
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-16">
            <div className="flex flex-col gap-4">
              <dt className="tech-label text-ink-faint">Recebido</dt>
              <dd className="tech-value text-[0.8125rem] text-ink-muted">
                {HERO_PANEL.cash.received}
              </dd>
            </div>
            <div className="flex flex-col gap-4">
              <dt className="tech-label text-ink-faint">Pago</dt>
              <dd className="tech-value text-[0.8125rem] text-ink-muted">
                {HERO_PANEL.cash.paid}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* ---- Painel de desvios: o que o diagnóstico procura ---- */}
      <div className="tech-panel rounded-xl p-24">
        <div className="flex items-center gap-12 pb-16">
          <Icon name="crosshair" size={15} className="text-signal" />
          <span className="tech-label text-signal">O que costuma aparecer</span>
        </div>

        <ul className="flex flex-col gap-12">
          {HERO_PANEL.flags.map((flag) => (
            <li
              key={flag}
              className="flex items-start gap-12 border-t border-prumo-line pt-12 body-6 text-ink-muted first:border-t-0 first:pt-0"
            >
              <span
                aria-hidden="true"
                className="mt-[7px] size-[5px] shrink-0 rotate-45 bg-amber-400/70"
              />
              {flag}
            </li>
          ))}
        </ul>
      </div>

      <figcaption className="tech-label text-ink-faint">{HERO_PANEL.caption}</figcaption>
    </figure>
  )
}
