// language: TypeScript, file: src/components/TaglineReveal.tsx, target: Página Prumo (dark-tech)
// Seção de revelação da tagline. Duas linhas de texto grande, cada palavra acendendo
// sozinha ao cruzar a linha de gatilho, na ordem de leitura, na curva base.
// No dark as palavras apagadas ficam em grafite e as acesas em branco com um halo
// verde-sinal mínimo — o texto lê como um sinal sendo decodificado.
// Sob movimento reduzido o texto aparece inteiro de uma vez.

import { useMemo } from 'react'
import { TAGLINE_REVEAL } from '../data/site'
import { useTaglineReveal } from '../hooks/useTaglineReveal'
import { countWords } from '../lib/format'

/** Índice global de cada palavra, pré-calculado. O contador vive no dado, não no render. */
const WORD_INDEX: number[][] = (() => {
  let cursor = 0
  return TAGLINE_REVEAL.lines.map((line) =>
    line.split(' ').map(() => {
      const index = cursor
      cursor += 1
      return index
    }),
  )
})()

export function TaglineReveal() {
  const total = useMemo(
    () => TAGLINE_REVEAL.lines.reduce((sum, line) => sum + countWords(line), 0),
    [],
  )

  const { containerRef, wordRefs, activeCount } = useTaglineReveal(total)

  return (
    <section
      id="tagline"
      aria-labelledby="tagline-heading"
      className="relative overflow-hidden bg-void px-24 py-80 sm:px-32 sm:py-96"
    >
      {/* Grade técnica em opacidade mínima: a seção é escura, mas não é vazia. */}
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none absolute inset-0 opacity-30"
      />

      <div className="relative mx-auto max-w-[1280px]">
        <h2 id="tagline-heading" className="sr-only">
          Por que a margem se perde
        </h2>

        {/* Marcador de citação: três nós quadrados, convenção de leitura em console. */}
        <div aria-hidden="true" className="mb-40 flex items-center gap-8">
          <span className="size-[5px] rotate-45 bg-signal" />
          <span className="h-px w-32 bg-prumo-line-bright" />
          <span className="tech-label text-ink-faint">Leitura</span>
        </div>

        {/* Estado apagado = ink-faint (não ghost). O contraste com o aceso (branco) continua
            óbvio, mas a palavra ainda é legível se o visitante parar de rolar no meio do
            reveal — o que acontece com frequência em mobile. */}
        <p
          ref={containerRef}
          className="heading-3 max-w-[900px] text-ink-faint sm:heading-2"
        >
          {TAGLINE_REVEAL.lines.map((line, lineIndex) => (
            <span key={line} className="block">
              {line.split(' ').map((word, wordIndex) => {
                const index = WORD_INDEX[lineIndex][wordIndex]
                const isActive = index < activeCount

                return (
                  <span
                    key={`${word}-${index}`}
                    ref={(node) => {
                      wordRefs.current[index] = node
                    }}
                    data-word-index={index}
                    className={`inline-block transition-colors duration-500 ease-prumo ${
                      isActive ? 'text-white' : 'text-ink-faint'
                    }`}
                  >
                    {word}
                    {lineIndex < TAGLINE_REVEAL.lines.length ? '\u00A0' : ''}
                  </span>
                )
              })}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
