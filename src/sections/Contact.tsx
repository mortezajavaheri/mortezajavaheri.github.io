import { useState, type FormEvent, type ReactNode } from 'react'
import { useContent } from '@/i18n'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Mail, Send } from 'lucide-react'
import type { SocialId } from '@/types/content'
import { CONTACT_EMAIL } from '@/data/profile'
import { socials } from '@/data/socials'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons'
import { Reveal } from '@/animations/Reveal'
import { duration, ease } from '@/animations/tokens'
import { useIdbState } from '@/hooks/useIdbState'
import { storageKeys } from '@/lib/idb'
import { cn } from '@/lib/cn'

const icons: Record<SocialId, (p: { className?: string }) => ReactNode> = {
  github: (p) => <GithubIcon {...p} />,
  linkedin: (p) => <LinkedinIcon {...p} />,
  email: (p) => <Mail {...p} strokeWidth={1.5} />,
}

interface Draft {
  name: string
  email: string
  message: string
}

type Response = { status: number; label: string; lines: string[]; tone: 'ok' | 'error'; mailto?: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
/** The site is static, so Web3Forms relays the message to the inbox the access key belongs to. */
const ENDPOINT = 'https://api.web3forms.com/submit'
/** Public by design: it only allows sending to that one inbox. */
const ACCESS_KEY = '0ad384de-6914-491c-a45f-0fe931d136b8'

function validate(d: Draft, errors: { name: string; email: string; message: string }): string[] {
  const found: string[] = []
  if (!d.name.trim()) found.push(errors.name)
  if (!EMAIL_RE.test(d.email.trim())) found.push(errors.email)
  if (d.message.trim().length < 10) found.push(errors.message)
  return found
}

async function deliver(d: Draft, subject: string): Promise<boolean> {
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        name: d.name.trim(),
        email: d.email.trim(),
        message: d.message.trim(),
        subject,
      }),
      signal: AbortSignal.timeout(15_000),
    })
    const data = (await res.json()) as { success?: boolean }
    return res.ok && data.success === true
  } catch {
    return false
  }
}

function Routes() {
  return (
    <ul dir="ltr" className="divide-y divide-line border-y border-line">
      {socials.map((s) => {
        const Icon = icons[s.id]
        const content = (
          <>
            <span className="w-11 font-mono text-[11px] text-ok">GET</span>
            <span className="flex-1">
              <span className="block font-mono text-[12px] text-fg-dim">/{s.id}</span>
              <span className="mt-0.5 flex items-center gap-2.5 text-[17px] font-medium text-fg">
                <Icon className="size-4" />
                {s.label}
              </span>
            </span>
            <ArrowUpRight className="size-4 text-fg-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
          </>
        )
        return (
          <li key={s.id}>
            <a
              href={s.href}
              target={s.id === 'email' ? undefined : '_blank'}
              rel="noreferrer"
              className="group flex items-center gap-4 py-4 transition-colors hover:bg-ink-900/60"
              aria-label={`${s.label} (${s.handle})`}
            >
              {content}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function Field({ name, label, children }: { name: string; label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-3">
      <label htmlFor={`contact-${name}`} className="pt-1 text-fg-dim">
        <span className="tok-str">&quot;{name}&quot;</span>
        <span className="text-fg-dim">:</span>
        <span className="sr-only"> {label}</span>
      </label>
      {children}
    </div>
  )
}

const inputClass =
  'w-full border-b border-line-strong bg-transparent px-0 py-1 text-[14px] text-fg placeholder:text-fg-dim/70 transition-colors focus:border-accent focus:outline-none'

function RequestPanel() {
  const [draft, setDraft] = useIdbState<Draft>(storageKeys.contactDraft, { name: '', email: '', message: '' })
  const [response, setResponse] = useState<Response | null>(null)
  const [sending, setSending] = useState(false)
  const { rtl, t } = useContent()
  // An empty field has no text to detect a direction from, so its placeholder follows the page.
  const dirFor = (value: string) => (value ? 'auto' : rtl ? 'rtl' : 'ltr')

  const update = (key: keyof Draft) => (e: { target: { value: string } }) => setDraft((d) => ({ ...d, [key]: e.target.value }))

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sending) return
    // Honeypot: people never see this field, naive bots fill it.
    if (new FormData(e.currentTarget).get('_honey')) return
    const errors = validate(draft, t.contact.errors)
    if (errors.length) {
      setResponse({ status: 422, label: 'Unprocessable Entity', lines: errors, tone: 'error' })
      return
    }
    setSending(true)
    setResponse(null)
    const subject = `${t.contact.subject} ${draft.name.trim()}`
    const ok = await deliver(draft, subject)
    setSending(false)
    if (ok) {
      setDraft({ name: '', email: '', message: '' })
      setResponse({ status: 200, label: 'OK', lines: [t.contact.sent], tone: 'ok' })
    } else {
      const body = `${draft.message.trim()}\n\n— ${draft.name.trim()} <${draft.email.trim()}>`
      setResponse({
        status: 502,
        label: 'Bad Gateway',
        lines: [t.contact.failed],
        tone: 'error',
        mailto: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      })
    }
  }

  const statusTone = { ok: 'bg-ok', error: 'bg-[#f47b7b]' }

  return (
    <form onSubmit={submit} noValidate className="border border-line-strong bg-ink-900/80" aria-describedby="contact-help">
      <div dir="ltr" className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3 font-mono text-[12px] sm:px-5">
        <span className="bg-accent/15 px-2 py-0.5 font-semibold text-accent-strong">POST</span>
        <span className="text-fg">/contact</span>
        <span className="ml-auto text-fg-dim">application/json</span>
      </div>

      <div dir="ltr" className="space-y-4 px-4 py-5 font-mono text-[12.5px] sm:px-5">
        <p className="tok-punc">{'{'}</p>
        <div className="space-y-4 pl-3 sm:pl-5">
          <Field name="name" label={t.contact.nameLabel}>
            <input id="contact-name" name="name" dir={dirFor(draft.name)} autoComplete="name" value={draft.name} onChange={update('name')} placeholder={t.contact.namePlaceholder} className={inputClass} />
          </Field>
          <Field name="email" label={t.contact.emailLabel}>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={draft.email}
              onChange={update('email')}
              placeholder="ada@example.com"
              className={inputClass}
            />
          </Field>
          <Field name="message" label={t.contact.messageLabel}>
            <textarea
              dir={dirFor(draft.message)}
              id="contact-message"
              name="message"
              rows={4}
              value={draft.message}
              onChange={update('message')}
              placeholder={t.contact.messagePlaceholder}
              className={cn(inputClass, 'resize-none leading-relaxed')}
            />
          </Field>
        </div>
        <p className="tok-punc">{'}'}</p>
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </div>

      <div className="flex flex-col gap-3 border-t border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p id="contact-help" className="text-[12.5px] text-fg-dim">
          {t.contact.help}
        </p>
        <button
          type="submit"
          disabled={sending}
          className="group inline-flex h-10 shrink-0 items-center justify-center gap-2 bg-fg px-4 text-sm font-medium text-ink-950 transition-colors hover:bg-white disabled:opacity-60"
        >
          {sending ? t.contact.sending : t.contact.send}
          <Send className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100" />
        </button>
      </div>

      <AnimatePresence>
        {response && (
          <motion.div
            key={response.status}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.base * 0.7, ease: ease.out }}
            className="overflow-hidden border-t border-line bg-ink-950/60"
            role="status"
          >
            <div className="px-4 py-4 font-mono text-[12px] sm:px-5">
              <p dir="ltr" className="flex items-center gap-2.5">
                <span className={cn('size-1.5 rounded-full', statusTone[response.tone])} aria-hidden="true" />
                <span className="text-fg">
                  {response.status} {response.label}
                </span>
              </p>
              <ul className="mt-2 space-y-0.5 text-fg-muted">
                {response.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              {response.mailto && (
                <a href={response.mailto} className="mt-2 inline-block text-accent underline underline-offset-4">
                  {t.contact.mailto}
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  )
}

export function Contact() {
  const { t } = useContent()
  return (
    <Section id="contact" component="Contact" labelledBy="contact-title" className="pb-16 sm:pb-20">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <SectionHeader
            id="contact-title"
            index="07"
            eyebrow={t.contact.eyebrow}
            title={
              <>
                {t.contact.title}
                {t.contact.titleDim && <span className="text-fg-dim"> {t.contact.titleDim}</span>}
              </>
            }
            description={t.contact.description}
          />
          <Reveal delay={0.1} className="mt-12">
            <Routes />
          </Reveal>
        </div>
        <Reveal y={28} className="lg:pt-14">
          <RequestPanel />
        </Reveal>
      </div>
    </Section>
  )
}
