import { experience } from '@/data/experience'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { skillChains, skillGroups, skills } from '@/data/skills'
import { systemNodes } from '@/data/system'
import { principles, thinkingStages } from '@/data/thinking'
import { useLang, type Lang } from './lang'
import { ui } from './ui'

export { setLang, useLang, type Lang } from './lang'

/**
 * Punctuation next to Latin tech names gets reordered inside right-to-left text
 * (".NET" shows as "NET.", "C#" as "#C"). A left-to-right mark keeps them intact.
 */
function isolate<T>(value: T): T {
  if (typeof value === 'string') return value.replace(/\.NET/g, '‎.NET').replace(/C#/g, 'C#‎') as T
  if (Array.isArray(value)) return value.map(isolate) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, isolate(v)])) as T
  }
  return value
}

const bundle = (lang: Lang) => ({
  lang,
  rtl: lang === 'fa',
  t: ui[lang],
  profile: profile[lang],
  experience: experience[lang],
  projects: projects[lang],
  skills: skills[lang],
  skillGroups: skillGroups[lang],
  skillChains: skillChains[lang],
  systemNodes: systemNodes[lang],
  thinkingStages: thinkingStages[lang],
  principles: principles[lang],
})

export type Content = ReturnType<typeof bundle>

const bundles: Record<Lang, Content> = {
  en: bundle('en'),
  fa: { ...isolate(bundle('fa')), lang: 'fa' },
}

export const useContent = () => bundles[useLang()]
