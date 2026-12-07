import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, SquareTerminal, X } from 'lucide-react'
import { navIds, sectionIds } from '@/data/navigation'
import { setLang, useContent } from '@/i18n'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/cn'
import { pad2 } from '@/lib/format'
import { duration, ease, stagger } from '@/animations/tokens'
import { StatusDot } from './StatusDot'

function Logo() {
  const { profile, t } = useContent()
  return (
    <a href="#system" className="group flex items-center gap-2.5" aria-label={`${profile.name} — ${t.chrome.backToTop}`}>
      <span className="relative grid size-7 place-items-center border border-line-strong bg-ink-900 font-mono text-[11px] font-semibold text-fg transition-colors group-hover:border-accent">
        mj
        <span className="absolute -right-px -top-px size-1.5 bg-accent" aria-hidden="true" />
      </span>
      <span dir="ltr" className="hidden font-mono text-[12px] tracking-tight text-fg-muted sm:inline">
        morteza
        <span className="text-fg-dim">.</span>
        javaheri
      </span>
    </a>
  )
}

function MobileMenu({ open, onClose, active }: { open: boolean; onClose: () => void; active: string }) {
  const firstLink = useRef<HTMLAnchorElement>(null)
  const { t } = useContent()

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstLink.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.chrome.siteNav}
          className="fixed inset-0 z-40 flex flex-col bg-ink-950/[0.98] px-5 pb-8 pt-20 backdrop-blur-sm lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: duration.fast } }}
        >
          <motion.ul
            className="flex flex-1 flex-col justify-center gap-1"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: stagger.tight, delayChildren: 0.05 } } }}
          >
            {navIds.map((id, i) => (
              <motion.li
                key={id}
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  visible: { opacity: 1, x: 0, transition: { duration: duration.base, ease: ease.out } },
                }}
              >
                <a
                  ref={i === 0 ? firstLink : undefined}
                  href={`#${id}`}
                  onClick={onClose}
                  aria-current={active === id ? 'true' : undefined}
                  className="flex items-baseline gap-4 border-b border-line py-3.5"
                >
                  <span className="font-mono text-[11px] text-fg-dim">{pad2(i + 1)}</span>
                  <span className={cn('text-3xl font-semibold tracking-[-0.03em]', active === id ? 'text-fg' : 'text-fg-muted')}>
                    {t.nav[id]}
                  </span>
                  {active === id && <span className="ms-auto size-1.5 self-center bg-accent" aria-hidden="true" />}
                </a>
              </motion.li>
            ))}
          </motion.ul>
          <div className="label-mono flex items-center justify-between">
            <span className="flex items-center gap-2">
              <StatusDot /> {t.chrome.online}
            </span>
            <a href="#terminal" onClick={onClose} className="text-fg-muted">
              $ {t.chrome.openTerminal}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Sticky top navigation. Expands at the top of the page, compacts into a floating bar on scroll. */
export function Nav() {
  const scrolled = useScrolled(40)
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const { lang, t } = useContent()
  const close = useCallback(() => setOpen(false), [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-4" data-component="Nav">
        <nav
          aria-label={t.chrome.primary}
          className={cn(
            'mx-auto flex items-center justify-between gap-6 border px-3 transition-[max-width,margin,height,background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-4',
            scrolled
              ? 'mt-3 h-12 max-w-[1080px] border-line-strong bg-ink-900/80 backdrop-blur-md'
              : 'mt-0 h-16 max-w-[1400px] border-transparent bg-transparent',
          )}
        >
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {navIds.map((id) => {
              const isActive = active === id
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative block px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200',
                      isActive ? 'text-fg' : 'text-fg-dim hover:text-fg-muted',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-2.5 -bottom-px h-px bg-accent"
                        transition={{ duration: duration.base, ease: ease.out }}
                        aria-hidden="true"
                      />
                    )}
                    {t.nav[id]}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="label-mono hidden items-center gap-2 text-[10px] xl:flex">
              <StatusDot />
              <span className="text-fg-muted">{t.chrome.online}</span>
            </span>
            <button
              type="button"
              lang={lang === 'en' ? 'fa' : 'en'}
              onClick={() => setLang(lang === 'en' ? 'fa' : 'en')}
              aria-label={t.switchLabel}
              title={t.switchLabel}
              className="grid size-9 place-items-center border border-line font-mono text-[12px] font-semibold text-fg-muted transition-colors hover:border-accent hover:text-fg lg:size-8"
            >
              {t.switchTo}
            </button>
            <a
              href="#terminal"
              className="hidden size-8 place-items-center border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg lg:grid"
              aria-label={t.chrome.terminalLabel}
              title={t.chrome.terminalLabel}
            >
              <SquareTerminal className="size-4" strokeWidth={1.5} />
            </a>
            <button
              type="button"
              className="grid size-9 place-items-center border border-line text-fg lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.chrome.closeMenu : t.chrome.openMenu}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
      </header>
      <MobileMenu open={open} onClose={close} active={active} />
    </>
  )
}
