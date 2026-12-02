// language: TypeScript, file: src/components/DiagnosticSection.tsx, target: Página Prumo
// Seção 05 — conversão. Oferta de diagnóstico de 30 minutos com o que é analisado, o que
// acontece depois, para quem é e o formulário completo com validação, estado de erro,
// carregamento e confirmação.
//
// ============================================================================
//  NÃO HÁ BACKEND. O envio é uma demonstração: o formulário valida, simula a
//  latência de rede e então abre uma conversa de WhatsApp com a mensagem
//  pré-montada, para o operador revisar antes de enviar. Nenhum dado sai da
//  página por conta própria. O número é placeholder (src/data/site.ts) e a
//  interface avisa quando ele ainda não foi configurado.
// ============================================================================

import { useState, type ChangeEvent, type FormEvent } from 'react'
import { AGENDA, DIAGNOSTIC_SECTION, FORM_COPY } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { formatWhatsapp } from '../lib/format'
import { validateField, validateForm } from '../lib/validation'
import { buildWhatsappLink, isWhatsappConfigured } from '../lib/whatsapp'
import type { DiagnosticFormData, FormErrors, FormStatus } from '../types'
import { Icon } from './ui/Icon'
import { Prose } from './ui/Prose'
import { SectionHeading } from './ui/SectionHeading'

const EMPTY_FORM: DiagnosticFormData = {
  name: '',
  company: '',
  email: '',
  whatsapp: '',
  role: '',
  challenge: '',
}

export function DiagnosticSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>({ threshold: 0.05 })

  return (
    <section
      id="diagnostico"
      aria-labelledby="diagnostico-heading"
      className="relative overflow-hidden bg-void px-24 py-80 sm:px-32 sm:py-96"
    >
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none absolute inset-0 opacity-30"
      />
      <div
        aria-hidden="true"
        className="tech-halo pointer-events-none absolute inset-x-0 top-0 h-[420px]"
      />

      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-64">
        <SectionHeading
          eyebrow={DIAGNOSTIC_SECTION.eyebrow}
          heading={DIAGNOSTIC_SECTION.heading}
          lead={DIAGNOSTIC_SECTION.lead}
          theme="dark"
        />

        <div
          ref={ref}
          data-visible={isVisible}
          className="reveal grid grid-cols-1 gap-48 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-80"
        >
          <DiagnosticBrief />
          <DiagnosticForm />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Coluna esquerda: o que acontece na conversa                        */
/* ------------------------------------------------------------------ */

function DiagnosticBrief() {
  return (
    <div className="flex flex-col gap-48">
      <ol className="flex flex-col gap-32">
        {DIAGNOSTIC_SECTION.whatHappens.map((item) => (
          <li key={item.step} className="flex gap-20">
            <span className="tech-value shrink-0 text-[0.8125rem] text-signal">{item.step}</span>
            <div className="flex flex-col gap-8">
              <h3 className="title-3 text-white">{item.title}</h3>
              <Prose text={item.detail} className="body-6 text-ink-muted" />
            </div>
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-1 gap-40 border-t border-prumo-line pt-40 sm:grid-cols-2">
        <div className="flex flex-col gap-16">
          <span className="tech-label text-signal">Quem deve agendar</span>
          <ul className="flex flex-col gap-12">
            {DIAGNOSTIC_SECTION.audience.map((item) => (
              <li key={item} className="flex items-start gap-12 body-6 text-ink-muted">
                <Icon name="check" size={14} className="mt-[3px] shrink-0 text-signal" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-16">
          <span className="tech-label text-ice">O que você não recebe</span>
          <ul className="flex flex-col gap-12">
            {DIAGNOSTIC_SECTION.noCommitment.map((item) => (
              <li key={item} className="flex items-start gap-12 body-6 text-ink-muted">
                <span
                  aria-hidden="true"
                  className="mt-[7px] size-[5px] shrink-0 rotate-45 bg-ice/60"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="body-6 border-t border-prumo-line pt-40 text-ink-faint">
        {DIAGNOSTIC_SECTION.afterText}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Coluna direita: formulário                                         */
/* ------------------------------------------------------------------ */

function DiagnosticForm() {
  const [data, setData] = useState<DiagnosticFormData>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null)

  const whatsappReady = isWhatsappConfigured()

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.target.name as keyof DiagnosticFormData
    const raw = event.target.value
    const value = field === 'whatsapp' ? formatWhatsapp(raw) : raw

    setData((current) => ({ ...current, [field]: value }))

    // Limpa o erro do campo assim que o operador corrige, sem revalidar o resto.
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
    if (status === 'error') setStatus('idle')
  }

  function handleBlur(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.target.name as keyof DiagnosticFormData
    const message = validateField(field, data[field])
    setErrors((current) => ({ ...current, [field]: message }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validateForm(data)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus('error')

      // Move o foco para o primeiro campo com problema, em vez de só pintar de vermelho.
      const firstInvalid = Object.keys(nextErrors)[0]
      const node = document.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
      node?.focus()
      return
    }

    setStatus('submitting')

    // Latência simulada: deixa o estado de carregamento visível e honesto.
    await new Promise((resolve) => window.setTimeout(resolve, 900))

    setWhatsappLink(buildWhatsappLink(data))
    setStatus('success')
  }

  function handleReset() {
    setData(EMPTY_FORM)
    setErrors({})
    setStatus('idle')
    setWhatsappLink(null)
  }

  if (status === 'success') {
    return (
      <div className="tech-panel tech-corners flex flex-col gap-32 rounded-xl p-40 sm:p-48">
        <span className="inline-flex size-40 items-center justify-center rounded-lg border border-signal/40 bg-signal/15 text-signal">
          <Icon name="check" size={20} />
        </span>

        <div className="flex flex-col gap-12">
          <h3 className="heading-5 text-ink">{FORM_COPY.successTitle}</h3>
          <p className="body-6 text-ink-muted">{FORM_COPY.successBody}</p>
        </div>

        <div className="flex flex-col gap-16 sm:flex-row">
          {whatsappLink ? (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-8 rounded-lg border border-signal bg-signal px-32 py-20 press button-sm text-void glow-signal hover:bg-signal-dim"
            >
              {FORM_COPY.successWhatsapp}
              <Icon name="arrow-up-right" size={15} />
            </a>
          ) : (
            <p className="rounded-lg border border-dashed border-amber-400/40 bg-amber-400/[0.07] px-24 py-16 caption-4 text-amber-200/80">
              Número de WhatsApp ainda não configurado. Substitua
              <code className="tech-value mx-4 rounded-sm bg-void px-4 text-amber-300">
                CONTACT.whatsappNumber
              </code>
              em src/data/site.ts para ativar o envio.
            </p>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center rounded-lg border border-prumo-line-bright px-32 py-20 press button-sm text-ink-muted transition-colors duration-300 hover:border-ink-ghost hover:text-ink"
          >
            Enviar outra solicitação
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="form-heading"
      className="tech-panel tech-corners flex flex-col gap-32 rounded-xl p-40 sm:p-48"
    >
      <div className="flex flex-col gap-12">
        <h3 id="form-heading" className="heading-5 text-ink">
          {FORM_COPY.heading}
        </h3>
        <p className="body-6 text-ink-muted">{FORM_COPY.subheading}</p>
      </div>

      {/* Vaga de agenda — elemento demonstrativo, sinalizado como tal. */}
      {AGENDA.isDemo ? (
        <p className="flex items-start gap-16 rounded-lg border border-dashed border-amber-400/40 bg-amber-400/[0.07] px-20 py-12 caption-4 text-amber-200/80">
          <Icon name="alert" size={15} className="mt-[1px] shrink-0 text-amber-300" />
          Agenda demonstrativa: {AGENDA.slotsLabel} vagas em {AGENDA.monthLabel}. Não é
          escassez real e deve ser editada em src/data/site.ts.
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-32 sm:grid-cols-2">
        <Field
          name="name"
          label="Nome"
          autoComplete="name"
          value={data.name}
          error={errors.name}
          onChange={handleChange}
          onBlur={handleBlur}
          required
        />
        <Field
          name="company"
          label="Empresa"
          autoComplete="organization"
          value={data.company}
          error={errors.company}
          onChange={handleChange}
          onBlur={handleBlur}
          required
        />
        <Field
          name="email"
          label="E-mail corporativo"
          type="email"
          autoComplete="email"
          value={data.email}
          error={errors.email}
          onChange={handleChange}
          onBlur={handleBlur}
          required
        />
        <Field
          name="whatsapp"
          label="WhatsApp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(11) 91234-5678"
          value={data.whatsapp}
          error={errors.whatsapp}
          onChange={handleChange}
          onBlur={handleBlur}
          required
        />
        <Field
          name="role"
          label="Cargo"
          autoComplete="organization-title"
          value={data.role}
          error={errors.role}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          className="sm:col-span-2"
        />

        <div className="flex flex-col gap-8 sm:col-span-2">
          <label htmlFor="challenge" className="tech-label text-ink-faint">
            Principal desafio <span className="text-ink-faint">(opcional)</span>
          </label>
          <textarea
            id="challenge"
            name="challenge"
            rows={3}
            value={data.challenge}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Ex.: margem caindo com receita crescendo e fechamento contábil sempre atrasado."
            className="w-full resize-y rounded-lg border border-prumo-line-bright bg-void/60 px-20 py-12 body-6 text-ink placeholder:text-ink-ghost transition-colors duration-300 ease-prumo focus:border-signal focus:bg-void focus:outline-none"
          />
        </div>
      </div>

      {/* Estado de erro agregado: diz o que falhou e o que fazer. */}
      {status === 'error' ? (
        <div
          role="alert"
          className="flex items-start gap-16 rounded-lg border border-amber-400/40 bg-amber-400/[0.07] px-20 py-16"
        >
          <Icon name="alert" size={16} className="mt-[1px] shrink-0 text-amber-300" />
          <div className="flex flex-col gap-4">
            <span className="body-4 text-amber-200">{FORM_COPY.errorTitle}</span>
            <span className="caption-2 text-amber-200/70">{FORM_COPY.errorBody}</span>
          </div>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex w-full items-center justify-center gap-8 rounded-lg border border-signal bg-signal px-32 py-20 press button-md text-void glow-signal hover:bg-signal-dim hover:border-signal-dim disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <>
            {/* Skeleton em vez de spinner: barra que corre, alinhada ao layout real. */}
            <span
              aria-hidden="true"
              className="h-[2px] w-6 overflow-hidden rounded-full bg-void/30"
            >
              <span className="block h-full w-1/2 animate-[loading_900ms_ease-in-out_infinite] rounded-full bg-void" />
            </span>
            {FORM_COPY.submitting}
          </>
        ) : (
          <>
            {FORM_COPY.submit}
            <Icon name="arrow-right" size={17} />
          </>
        )}
      </button>

      <ul className="flex flex-wrap gap-x-24 gap-y-12">
        {FORM_COPY.trust.map((item) => (
          <li key={item} className="flex items-center gap-8 caption-5 text-ink-faint">
            <Icon name="check" size={13} className="shrink-0 text-signal" />
            {item}
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-8 border-t border-prumo-line pt-24">
        <p className="caption-5 text-ink-faint">{FORM_COPY.privacy}</p>
        <p className="caption-5 text-ink-faint">
          {FORM_COPY.demoNotice}
          {!whatsappReady ? ' O número ainda não foi configurado.' : ''}
        </p>
      </div>
    </form>
  )
}

/* ------------------------------------------------------------------ */
/*  Campo com label, validação inline e mensagem de erro               */
/* ------------------------------------------------------------------ */

type FieldProps = {
  name: keyof DiagnosticFormData
  label: string
  value: string
  error?: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  onBlur: (event: ChangeEvent<HTMLInputElement>) => void
  type?: string
  autoComplete?: string
  inputMode?: 'tel' | 'email' | 'text'
  placeholder?: string
  required?: boolean
  className?: string
}

function Field({
  name,
  label,
  value,
  error,
  onChange,
  onBlur,
  type = 'text',
  autoComplete,
  inputMode,
  placeholder,
  required = false,
  className = '',
}: FieldProps) {
  const errorId = `${name}-erro`

  return (
    <div className={`flex flex-col gap-8 ${className}`}>
      <label htmlFor={name} className="tech-label text-ink-faint">
        {label}
        {required ? (
          <span className="ml-4 text-signal" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-lg border bg-void/60 px-20 py-12 body-6 text-ink placeholder:text-ink-ghost transition-colors duration-300 ease-prumo focus:bg-void focus:outline-none ${
          error
            ? 'border-amber-400/60 bg-amber-400/[0.05]'
            : 'border-prumo-line-bright focus:border-signal'
        }`}
      />

      {error ? (
        <span id={errorId} role="alert" className="caption-5 text-amber-300">
          {error}
        </span>
      ) : null}
    </div>
  )
}
