// language: TypeScript, file: src/components/Navbar.tsx, target: Página Prumo (dark-tech)
// Navbar flutuante no tema dark: superfície de painel com hairline, blur e um fio de
// sinal na base quando a página está rolada. O item ativo é marcado por um nó quadrado
// verde e pelo label em mono, não por um fundo colorido — o vocabulário é de instrumento.

import { useEffect, useState } from 'react'
import { NAV_ITEMS, BRAND } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { Logo } from './ui/Logo'
import { Icon } from './ui/Icon'

const SECTION_IDS = NAV_ITEMS.map((item) => item.href.replace('#', ''))

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const activeId = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  const shell = isScrolled
    ? 'bg-prumo-panel/85 border-prumo-line-bright shadow-[0_8px_40px_-16px_rgba(0,0,0,0.8)]'
    : 'bg-prumo-panel/50 border-prumo-line'

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-24 focus:top-24 focus:z-[60] focus:rounded-lg focus:bg-signal focus:px-24 focus:py-16 focus:text-void focus:button-sm"
      >
        Pular para o conteúdo
      </a>

      {/* O container do header é fixed e ocupa a faixa superior. Só a pílula da navbar
          recebe ponteiro, para não engolir cliques do conteúdo que passa por baixo. */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-16 pt-24 sm:pt-32">
        <nav
          aria-label="Navegação principal"
          className={`pointer-events-auto relative flex w-full max-w-[1120px] items-center justify-between gap-24 overflow-hidden rounded-xl border px-24 py-16 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 ease-prumo sm:px-32 ${shell}`}
        >
          <a href="#topo" className="rounded-md press" aria-label={`${BRAND.name} — início`}>
            <Logo />
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href.replace('#', '')
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`inline-flex items-center gap-8 rounded-md px-12 py-8 press button-sm transition-colors duration-300 ${
                      isActive
                        ? 'text-signal'
                        : 'text-ink-muted hover:bg-white/[0.04] hover:text-ink'
                    }`}
                  >
                    {/* Nó indicador: só o item ativo acende. */}
                    <span
                      aria-hidden="true"
                      className={`size-[4px] shrink-0 rotate-45 transition-colors duration-300 ${
                        isActive ? 'bg-signal' : 'bg-ink-ghost'
                      }`}
                      style={isActive ? { boxShadow: '0 0 6px rgba(61, 220, 151, 0.8)' } : undefined}
                    />
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-12">
            <a
              href="#diagnostico"
              className="hidden rounded-lg border border-signal bg-signal px-20 py-10 press button-sm text-void glow-signal hover:bg-signal-dim hover:border-signal-dim sm:inline-flex"
            >
              Agendar diagnóstico
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="menu-mobile"
              aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex size-44 items-center justify-center rounded-lg border border-prumo-line-bright press text-ink-muted hover:border-ink-ghost hover:text-ink lg:hidden"
            >
              <span className="relative block size-[18px]">
                <span
                  className={`absolute left-0 block h-[1.5px] w-[18px] rounded-full bg-current transition-transform duration-500 ease-prumo ${
                    isOpen ? 'top-[8px] rotate-45' : 'top-[4px]'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[1.5px] w-[18px] rounded-full bg-current transition-transform duration-500 ease-prumo ${
                    isOpen ? 'top-[8px] -rotate-45' : 'top-[12px]'
                  }`}
                />
              </span>
            </button>
          </div>

          {/* Fio de sinal na base da navbar: só aparece depois da primeira rolagem. */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-signal/60 to-transparent transition-opacity duration-500 ${
              isScrolled ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </nav>
      </header>

      {/* Menu mobile em painel de altura inteira */}
      <div
        id="menu-mobile"
        hidden={!isOpen}
        className="fixed inset-0 z-40 bg-void/95 backdrop-blur-2xl lg:hidden"
      >
        <div
          aria-hidden="true"
          className="tech-grid pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative flex h-full flex-col justify-between px-24 pb-40 pt-[104px]">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item, index) => {
              const isActive = activeId === item.href.replace('#', '')
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    style={{ transitionDelay: isOpen ? `${index * 60}ms` : '0ms' }}
                    className={`flex items-center gap-16 border-b border-prumo-line py-24 transition-[opacity,transform] duration-500 ease-prumo heading-5 ${
                      isOpen ? 'translate-y-0 opacity-100' : 'translate-y-300 opacity-0'
                    } ${isActive ? 'text-signal' : 'text-ink-muted'}`}
                  >
                    <span className="tech-label text-ink-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex flex-col gap-24">
            <a
              href="#diagnostico"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center gap-8 rounded-lg border border-signal bg-signal px-32 py-24 press button-md text-void glow-signal hover:bg-signal-dim"
            >
              Agendar diagnóstico
              <Icon name="arrow-right" size={18} />
            </a>
            <p className="tech-label text-ink-faint">
              Diagnóstico de 30 minutos, sem custo e sem compromisso.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
