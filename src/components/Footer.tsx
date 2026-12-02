// language: TypeScript, file: src/components/Footer.tsx, target: Página Prumo (dark-tech)
// Rodapé com links legais, navegação, contato e year dinâmico.
// No dark o rodapé é o piso do instrumento: fundo void, hairline no topo com um fio de
// sinal, e todas as colunas rotuladas em mono.

import { CONTACT, FOOTER, NAV_ITEMS } from '../data/site'
import { Icon } from './ui/Icon'
import { Logo } from './ui/Logo'
import { Placeholder } from './ui/Placeholder'

/** Ano corrente resolvido uma vez no carregamento, fora do caminho de render. */
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const year = CURRENT_YEAR

  return (
    <footer className="relative border-t border-prumo-line bg-void px-24 py-64 sm:px-32 sm:py-80">
      {/* Fio de sinal no topo do rodapé. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/50 to-transparent"
      />

      <div className="mx-auto flex max-w-[1280px] flex-col gap-48">
        <div className="flex flex-col gap-40 lg:flex-row lg:justify-between lg:gap-80">
          <div className="flex flex-col gap-20 lg:max-w-[420px]">
            <Logo theme="dark" />
            <p className="body-6 text-ink-muted">{FOOTER.statement}</p>
          </div>

          <div className="grid grid-cols-1 gap-40 sm:grid-cols-3 sm:gap-48 lg:gap-80">
            <nav aria-label="Seções da página" className="flex flex-col gap-16">
              <span className="tech-label text-ink-faint">{FOOTER.columnsTitle}</span>
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="press inline-flex min-h-24 items-center caption-2 text-ink-muted transition-colors duration-300 hover:text-signal"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#diagnostico"
                    className="press inline-flex min-h-24 items-center caption-2 text-ink-muted transition-colors duration-300 hover:text-signal"
                  >
                    Diagnóstico
                  </a>
                </li>
              </ul>
            </nav>

            <div className="flex flex-col gap-16">
              <span className="tech-label text-ink-faint">{FOOTER.contactTitle}</span>
              <ul className="flex flex-col gap-8">
                <li className="caption-2 text-ink-muted">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="press inline-flex min-h-24 items-center transition-colors duration-300 hover:text-signal"
                  >
                    <Placeholder value={CONTACT.email} />
                  </a>
                </li>
                <li className="caption-2 text-ink-muted">
                  <Placeholder value={CONTACT.phone} />
                </li>
                <li className="caption-2 text-ink-muted">
                  <Placeholder value={CONTACT.whatsappDisplay} />
                </li>
                <li className="caption-5 text-ink-faint">
                  <Placeholder value={CONTACT.hours} />
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-16">
              <span className="tech-label text-ink-faint">Atendimento</span>
              <ul className="flex flex-col gap-12">
                <li className="caption-2 text-ink-muted">
                  <Placeholder value={CONTACT.city} />
                </li>
                <li className="flex items-center gap-8 caption-5 text-ink-faint">
                  <Icon name="check" size={13} className="shrink-0 text-signal" />
                  Reuniões remotas
                </li>
                <li className="flex items-center gap-8 caption-5 text-ink-faint">
                  <Icon name="check" size={13} className="shrink-0 text-signal" />
                  Presencial sob escopo
                </li>
              </ul>

              <a
                href="#diagnostico"
                className="mt-12 inline-flex min-h-32 w-fit items-center gap-8 press button-sm text-signal hover:text-white"
              >
                Agendar diagnóstico
                <Icon name="arrow-right" size={15} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-24 border-t border-prumo-line pt-40 sm:flex-row sm:items-center sm:justify-between">
          <p className="tech-label text-ink-faint">
            © {year} Método Prumo. Todos os direitos reservados.
          </p>

          <ul className="flex flex-wrap gap-x-32">
            {FOOTER.legal.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="press inline-flex min-h-24 items-center tech-label text-ink-faint transition-colors duration-300 hover:text-ink-muted"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Aviso de escopo: deixa explícito o que é real e o que é demonstração. */}
        <p className="rounded-lg border border-dashed border-prumo-line-bright px-24 py-16 tech-label leading-5 text-ink-faint">
          Página demonstrativa. Indicadores, prazos, faixas de investimento, contatos e a
          estrutura dos cases estão marcados como placeholder e precisam ser substituídos por
          dados reais antes de qualquer uso comercial.
        </p>
      </div>
    </footer>
  )
}
