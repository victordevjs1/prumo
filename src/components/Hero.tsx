// language: TypeScript, file: src/components/Hero.tsx, target: Página Prumo (dark-tech)
// Seção 01. Acima da dobra — o painel mais caro da página.
//
// Estrutura acima da dobra, na ordem que a skill exige: eyebrow (o que é) → headline
// (WIIFM, o que você ganha) → sub-headline (dor + solução) → CTA primário + secundário →
// prova logo abaixo do botão → credenciais em linha. O painel de dados fica à direita em
// desktop e desce para depois do CTA em mobile, nunca empurrando o botão para fora da tela.

import { HERO, STATUS_BAR } from '../data/site'
import { Button } from './ui/Button'
import { DataPanel } from './ui/DataPanel'
import { Icon } from './ui/Icon'

export function Hero() {
  return (
    <section
      id="topo"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-prumo-base pb-64 pt-[128px] sm:pb-80 sm:pt-[152px]"
    >
      {/* Grade técnica de fundo: a página é medida, não decorada. */}
      <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Halo de sinal no topo — um por página. Impede o dark de virar bloco morto. */}
      <div aria-hidden="true" className="tech-halo pointer-events-none absolute inset-x-0 top-0 h-[560px]" />

      {/* Máscara inferior: a grade some antes do fim do hero, evitando corte seco. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-prumo-base to-transparent"
      />

      <div className="relative mx-auto max-w-[1280px] px-24 sm:px-32">
        {/* ---- Barra de status: leitura de operação, em mono ---- */}
        <div className="mb-48 flex flex-wrap items-center gap-x-24 gap-y-12 border-y border-prumo-line py-12">
          <span className="flex items-center gap-8">
            <span
              aria-hidden="true"
              className="size-[6px] rounded-full bg-signal"
              style={{ animation: 'pulse-dot 2.4s ease-in-out infinite' }}
            />
            <span className="tech-label text-signal">{STATUS_BAR.status}</span>
          </span>

          <span aria-hidden="true" className="hidden h-12 w-px bg-prumo-line-bright sm:block" />

          <dl className="flex flex-wrap items-center gap-x-24 gap-y-8">
            {STATUS_BAR.items.map((item) => (
              <div key={item.label} className="flex items-baseline gap-8">
                <dt className="tech-label text-ink-faint">{item.label}</dt>
                <dd className="tech-value text-[0.75rem] text-ink-muted">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid grid-cols-1 gap-48 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-start lg:gap-80">
          {/* ---- Coluna de copy ---- */}
          <div className="flex flex-col items-start gap-32">
            <span className="inline-flex items-center gap-8 rounded-full border border-prumo-line-bright bg-prumo-panel/80 px-16 py-8 tech-label text-signal backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="size-[5px] rotate-45 bg-signal"
                style={{ boxShadow: '0 0 6px rgba(61, 220, 151, 0.7)' }}
              />
              {HERO.eyebrow}
            </span>

            {/* Gradiente apenas no texto do heading, nunca no fundo. */}
            <h1 id="hero-heading" className="hero-heading-gradient heading-1 max-w-[720px]">
              {HERO.headline}
            </h1>

            <p className="body-3 max-w-[640px] text-ink-muted">{HERO.subheadline}</p>

            <div className="flex flex-col gap-16 pt-8 sm:flex-row sm:items-center sm:gap-24">
              <Button as="a" href="#diagnostico" size="lg" icon="arrow-right">
                {HERO.ctaPrimary}
              </Button>
              <Button as="a" href="#metodo" variant="secondary" size="lg">
                {HERO.ctaSecondary}
              </Button>
            </div>

            {/* Prova imediatamente abaixo do CTA: prova ao lado da afirmação. */}
            <p className="body-6 max-w-[560px] border-l-2 border-signal/50 pl-20 text-ink-faint">
              {HERO.proofLine}
            </p>

            <ul className="flex flex-col gap-12 sm:flex-row sm:flex-wrap sm:gap-x-32">
              {HERO.credentials.map((item) => (
                <li key={item} className="flex items-center gap-8 caption-4 text-ink-muted">
                  <Icon name="check" size={15} className="shrink-0 text-signal" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ---- Painel de dados ---- */}
          <DataPanel />
        </div>
      </div>
    </section>
  )
}
