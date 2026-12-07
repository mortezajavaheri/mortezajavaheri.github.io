import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Terminal } from '@/components/Terminal'
import { Reveal } from '@/animations/Reveal'
import { useContent } from '@/i18n'

export function TerminalSection() {
  const { t } = useContent()
  return (
    <Section id="terminal" component="Terminal" labelledBy="terminal-title" className="overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_60%,rgb(77_141_255/0.07),transparent)]" aria-hidden="true" />
      <div className="relative grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:pt-6">
          <SectionHeader
            id="terminal-title"
            index="06"
            eyebrow={t.terminal.eyebrow}
            title={t.terminal.title}
            description={t.terminal.description}
          />
          <Reveal delay={0.15}>
            <dl className="mt-10 space-y-2 font-mono text-[12px]">
              {[
                ['help', t.terminal.examples.help],
                ['project 3', t.terminal.examples.project],
                ['cd contact', t.terminal.examples.cd],
              ].map(([c, d]) => (
                <div key={c} className="flex gap-4">
                  <dt dir="ltr" className="w-24 text-fg">{c}</dt>
                  <dd className="text-fg-dim">{d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal y={30}>
          <Terminal />
        </Reveal>
      </div>
    </Section>
  )
}
