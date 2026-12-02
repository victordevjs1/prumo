// language: TypeScript, file: src/components/ui/Button.tsx, target: Página Prumo (dark-tech)
// Botão único do sistema. No tema dark a variante primária carrega o glow do verde-sinal:
// o brilho é a assinatura de energia do sistema e só aparece em elemento acionável.
// Foco visível herdado do :focus-visible global, e nenhuma transição com curva default.

import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Icon, type IconName } from './Icon'

type Variant = 'primary' | 'secondary' | 'ghost' | 'inverse'
type Size = 'sm' | 'md' | 'lg'

type ButtonProps = {
  variant?: Variant
  size?: Size
  icon?: IconName
  children: ReactNode
} & (
  | ({ as?: 'button' } & ButtonHTMLAttributes<HTMLButtonElement>)
  | ({ as: 'a' } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
)

const sizeClasses: Record<Size, string> = {
  sm: 'px-16 py-8 gap-8 button-sm',
  md: 'px-24 py-12 gap-8 button-md',
  lg: 'px-32 py-16 gap-12 button-lg',
}

/* Contraste conferido sobre #0a0e13: primary = verde-sinal com texto void (AAA),
   secondary = hairline clara com texto ink, ghost = só hover, inverse = branco cheio. */
const variantClasses: Record<Variant, string> = {
  primary:
    'bg-signal text-void border border-signal glow-signal hover:bg-signal-dim hover:border-signal-dim',
  secondary:
    'bg-prumo-panel text-ink border border-prumo-line-bright hover:border-ice/50 hover:bg-prumo-elevated',
  ghost:
    'bg-transparent text-ink-muted border border-transparent hover:bg-white/[0.05] hover:text-ink',
  inverse:
    'bg-ink text-void border border-ink hover:bg-white hover:border-white',
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  className = '',
  ...rest
}: ButtonProps) {
  const classes = [
    'inline-flex items-center justify-center text-center',
    'rounded-lg press cursor-pointer select-none',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
    sizeClasses[size],
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span>{children}</span>
      {icon ? <Icon name={icon} size={18} className="shrink-0" /> : null}
    </>
  )

  if (rest.as === 'a') {
    const { as: _as, ...anchorProps } = rest
    return (
      <a className={classes} {...anchorProps}>
        {content}
      </a>
    )
  }

  const { as: _as, ...buttonProps } = rest
  return (
    <button className={classes} {...buttonProps}>
      {content}
    </button>
  )
}
