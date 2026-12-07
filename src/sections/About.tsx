import type { ReactNode } from 'react'
import { profile as profiles } from '@/data/profile'
import { useContent } from '@/i18n'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { CodePanel } from '@/components/CodePanel'
import { Reveal, Stagger, StaggerItem } from '@/animations/Reveal'
import { useClock } from '@/hooks/useClock'

// The code sample is C#, so it stays in English whatever the page language is.
const source = profiles.en
const list = (items: string[]) => `[${items.map((s) => `"${s}"`).join(', ')}]`

/** The profile, expressed the way I'd model it. Generated from profile data. */
const engineerSource = `namespace Javaheri.Profile;

public sealed record Engineer
{
    public string Name { get; } = "${source.name}";
    public string Role { get; } = "${source.roles[0]}";
    public string Focus { get; } = "${source.focus}";
    public string[] Stack { get; } = ${list(source.stack)};
    public string[] Interests { get; } = ${list(source.interests)};

    // Correct first. Then fast. Then shipped.
    public Task<Release> HandleAsync(Problem problem, CancellationToken ct) =>
        problem
            .Understand()
            .RespectConstraints()
            .DesignBoundaries()
            .Implement(ct)
            .VerifyAsync(ct);
}`

export function About() {
  const { profile, t } = useContent()
  const time = useClock(profile.timeZone, 30_000)

  const rows: Array<{ key: string; value: ReactNode }> = [
    { key: t.about.name, value: profile.name },
    { key: t.about.role, value: profile.roles[0] },
    { key: t.about.focus, value: profile.focus },
    { key: t.about.stack, value: <bdi dir="ltr">{profiles.en.stack.join(' / ')}</bdi> },
    { key: t.about.interests, value: profile.interests.join(' / ') },
    {
      key: t.about.location,
      value: (
        <>
          {profile.location}{' '}
          <span className="text-fg-dim">
            · {time.slice(0, 5)} {t.about.local}
          </span>
        </>
      ),
    },
    {
      key: t.about.education,
      value: (
        <>
          {profile.education.degree}
          <span className="mt-0.5 block text-[13px] text-fg-muted">{profile.education.school}</span>
          <span className="block font-mono text-[11.5px] text-fg-dim">{profile.education.period}</span>
        </>
      ),
    },
  ]

  return (
    <Section id="about" component="About" labelledBy="about-title">
      <SectionHeader
        id="about-title"
        index="01"
        eyebrow={t.about.eyebrow}
        title={
          <>
            {t.about.title} <span className="text-fg-dim">{t.about.titleDim}</span>
          </>
        }
      />

      <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-14 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <Reveal>
            <div className="label-mono mb-3 flex items-center justify-between border-b border-line pb-3">
              <span>{t.about.panel}</span>
              <span dir="ltr" className="text-fg-dim">inspect --verbose</span>
            </div>
          </Reveal>
          <Stagger className="divide-y divide-line" gap={0.05}>
            {rows.map((row) => (
              <StaggerItem key={row.key}>
                <dl className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{row.key}</dt>
                  <dd className="text-[15px] text-fg">{row.value}</dd>
                </dl>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-10 space-y-5">
            {profile.bio.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-[15px] leading-[1.75] text-fg-muted sm:text-base">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11.5px] text-fg-dim">
              {profile.focusAreas.map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <span className="size-1 bg-fg-dim" aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal y={28} className="lg:pt-8">
          <CodePanel filename="Engineer.cs" code={engineerSource} />
          <p className="mt-3 font-mono text-[11px] text-fg-dim">
            <span className="text-ok">✓</span> {t.about.build}
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
