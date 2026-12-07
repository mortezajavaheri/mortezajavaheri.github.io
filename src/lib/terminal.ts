import { supportingTools } from '@/data/skills'
import { socials } from '@/data/socials'
import type { Content } from '@/i18n'

export type Tone = 'fg' | 'muted' | 'dim' | 'accent' | 'ok' | 'warn' | 'ai' | 'error'

export interface OutputLine {
  text: string
  tone?: Tone
}

export type Effect = { type: 'clear' } | { type: 'scroll'; target: string } | { type: 'hired' }

export interface CommandResult {
  lines: OutputLine[]
  effect?: Effect
}

export interface CommandContext {
  history: string[]
  content: Content
}

const line = (text: string, tone?: Tone): OutputLine => ({ text, tone })
const blank = line('')

/** Commands shown as quick-run chips and in `help`. */
export const quickCommands = ['whoami', 'stack', 'projects', 'experience', 'architecture', 'contact'] as const

const sections = ['system', 'about', 'stack', 'experience', 'projects', 'thinking', 'contact']

const commandHelp = ({ t }: Content): Array<[string, string]> => [
  ['whoami', t.terminal.help.whoami],
  ['stack', t.terminal.help.stack],
  ['projects', t.terminal.help.projects],
  ['experience', t.terminal.help.experience],
  ['architecture', t.terminal.help.architecture],
  ['contact', t.terminal.help.contact],
  ['ls / cd <section>', t.terminal.help.nav],
  ['history', t.terminal.help.history],
  ['clear', t.terminal.help.clear],
]

// Plain ASCII on purpose: box-drawing glyphs aren't in the web-font subset and would misalign.
const architecture = [
  '  +----------+   HTTPS / JWT   +------------------+',
  '  |  client  | --------------> |   ASP.NET Core   |',
  '  +----------+                 | middleware, auth |',
  '       ^                       +--------+---------+',
  '       | SignalR                        |',
  '       |              +-----------------+-----------------+',
  '       |              v                 v                 v',
  '  +----+-----+  +-------------+  +------------+  +-------------+',
  '  |   hub    |<-| application |  |  Hangfire  |  |   reports   |',
  '  +----------+  |  use cases  |  |    jobs    |  |  QuestPDF   |',
  '                +------+------+  +-----+------+  +------+------+',
  '                       v               |                |',
  '                +-------------+        |                |',
  '                |   domain    |        |                |',
  '                +------+------+        |                |',
  '                       v               v                v',
  '         +--------------------------------------------------+',
  '         |   Dapper / EF Core  ----------->  SQL Server     |',
  '         +--------------------------------------------------+',
]

function whoami({ profile }: Content): CommandResult {
  return {
    lines: [
      line(profile.handle, 'fg'),
      ...profile.roles.map((r) => line(r, 'muted')),
      line(profile.location, 'dim'),
      line(profile.utcOffset, 'dim'),
    ],
  }
}

function stack({ skills, skillGroups }: Content): CommandResult {
  const lines: OutputLine[] = []
  for (const group of skillGroups) {
    lines.push(line(`[${group.label.toLowerCase()}]`, 'accent'))
    for (const s of skills.filter((x) => x.group === group.id)) {
      lines.push(line(`  ● ${s.label.padEnd(22)} ${s.note}`, 'fg'))
    }
    lines.push(blank)
  }
  lines.push(line(supportingTools.join(', '), 'dim'))
  return { lines }
}

function listProjects({ projects, t }: Content): CommandResult {
  return {
    lines: [
      ...projects.map((p, i) => line(`  ${String(i + 1).padStart(2, '0')}  ${p.name.padEnd(32)} ${p.category}`, 'fg')),
      blank,
      line(t.terminal.projectHint, 'dim'),
    ],
  }
}

function projectDetail(arg: string | undefined, { projects, t }: Content): CommandResult {
  const n = Number(arg)
  const p = Number.isInteger(n) ? projects[n - 1] : projects.find((x) => x.id === arg)
  if (!p) return { lines: [line(`project: not found: ${arg ?? '(none)'} — try 1..${projects.length}`, 'error')] }
  return {
    lines: [
      line(p.name, 'accent'),
      line(p.description, 'muted'),
      blank,
      line(t.terminal.architectureLabel, 'dim'),
      ...p.architecture.map((l, i) => line(`  ${i === 0 ? '  ' : '->'} ${l.label.padEnd(16)} ${l.detail}`, 'fg')),
      blank,
      line(`${t.terminal.stackLabel} ${p.technologies.join(', ')}`, 'muted'),
    ],
  }
}

function listExperience({ experience, t }: Content): CommandResult {
  return {
    lines: experience.flatMap((e) => [
      line(`${e.serviceName}  ● ${t.experience.status[e.status]}  (${e.period})`, 'ok'),
      line(`  ${e.title} — ${e.domain}`, 'fg'),
      line(`  ${e.technologies.slice(0, 6).join(' · ')}`, 'muted'),
      blank,
    ]),
  }
}

function contact({ t }: Content): CommandResult {
  const lines = socials.map((s) => line(`  ${s.label.toLowerCase().padEnd(10)} ${s.handle}`, 'fg'))
  return { lines: [...lines, blank, line(t.terminal.form, 'dim')] }
}

function sudo(args: string[]): CommandResult {
  if (args.join(' ').toLowerCase() === 'hire morteza') {
    return {
      lines: [
        line('[sudo] password for visitor: ********', 'dim'),
        line('Verifying credentials... ok', 'muted'),
        line('Permission granted.', 'ok'),
        line('Next step: cd contact', 'accent'),
      ],
      effect: { type: 'hired' },
    }
  }
  return { lines: [line('visitor is not in the sudoers file. This incident will be reported.', 'error')] }
}

/** Parse and run one command line. Pure aside from the returned effect. */
export function runCommand(input: string, ctx: CommandContext): CommandResult {
  const [cmd = '', ...args] = input.trim().split(/\s+/)
  switch (cmd.toLowerCase()) {
    case '':
      return { lines: [] }
    case 'help':
      return {
        lines: [
          line(ctx.content.t.terminal.commands, 'dim'),
          ...commandHelp(ctx.content).map(([c, d]) => line(`  ${c.padEnd(20)} ${d}`, 'fg')),
        ],
      }
    case 'whoami':
      return whoami(ctx.content)
    case 'stack':
      return stack(ctx.content)
    case 'projects':
      return listProjects(ctx.content)
    case 'project':
      return projectDetail(args[0], ctx.content)
    case 'experience':
      return listExperience(ctx.content)
    case 'architecture':
      return { lines: architecture.map((l) => line(l, 'muted')) }
    case 'contact':
      return contact(ctx.content)
    case 'ls':
      return { lines: [line(sections.map((s) => `${s}/`).join('  '), 'accent')] }
    case 'cd': {
      const target = (args[0] ?? '').replace(/\/$/, '')
      if (!sections.includes(target)) return { lines: [line(`cd: no such section: ${args[0] ?? ''}`, 'error')] }
      return { lines: [line(`→ /${target}`, 'dim')], effect: { type: 'scroll', target } }
    }
    case 'pwd':
      return { lines: [line('/home/visitor/inside-the-system')] }
    case 'history':
      return { lines: ctx.history.length ? ctx.history.map((h, i) => line(`  ${String(i + 1).padStart(3)}  ${h}`, 'muted')) : [line('(empty)', 'dim')] }
    case 'date':
      return { lines: [line(new Date().toString())] }
    case 'echo':
      return { lines: [line(args.join(' '))] }
    case 'clear':
      return { lines: [], effect: { type: 'clear' } }
    case 'sudo':
      return sudo(args)
    case 'rm':
      return { lines: [line('rm: refusing to operate on production. Nice try.', 'warn')] }
    case 'dotnet':
      return args[0] === 'run'
        ? { lines: [line('Building...', 'dim'), line('Build succeeded.', 'ok'), line('    0 Warning(s)', 'muted'), line('    0 Error(s)', 'muted')] }
        : { lines: [line('Usage: dotnet run', 'dim')] }
    case 'exit':
      return { lines: [line('There is no exit — only more systems. (Scrolling works too.)', 'dim')] }
    default:
      return { lines: [line(`${ctx.content.t.terminal.notFound} ${cmd}. ${ctx.content.t.terminal.tryHelp}`, 'error')] }
  }
}

export const completions = ['help', 'whoami', 'stack', 'projects', 'project', 'experience', 'architecture', 'contact', 'ls', 'cd', 'pwd', 'history', 'clear', 'date', 'echo']
