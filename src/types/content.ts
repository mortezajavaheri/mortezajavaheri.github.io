/**
 * Content model for the whole site.
 * Everything visitors read is described by these types and lives in `src/data/*`.
 * `null` means "not provided yet" — the UI hides or softens those fields instead of inventing values.
 */

export type Accent = 'blue' | 'green' | 'violet' | 'amber'

export interface Profile {
  name: string
  firstName: string
  lastName: string
  handle: string
  /** Short roles shown in the hero, in order. */
  roles: string[]
  headline: string
  focus: string
  focusAreas: string[]
  stack: string[]
  interests: string[]
  location: string
  timeZone: string
  utcOffset: string
  /** Human description, one paragraph per entry. */
  bio: string[]
  email: string
  education: { degree: string; school: string; period: string }
}

export type SocialId = 'github' | 'linkedin' | 'email'

export interface SocialLink {
  id: SocialId
  label: string
  /** Full URL or mailto:. */
  href: string
  /** Display handle such as "@username". */
  handle: string
}

export type SkillGroupId = 'core' | 'backend' | 'systems' | 'devops'

export interface SkillGroup {
  id: SkillGroupId
  label: string
  description: string
}

export interface Skill {
  id: string
  label: string
  group: SkillGroupId
  note: string
}

export interface SkillChain {
  id: string
  label: string
  description: string
  /** Directed edges between skill ids. */
  edges: ReadonlyArray<readonly [string, string]>
}

/** Node in the hero 3D system. */
export interface SystemNode {
  id: string
  label: string
  role: string
  description: string
  accent: Accent
}

export type SystemEdge = readonly [string, string]

export interface EngineeringProblem {
  title: string
  detail: string
}

export interface Experience {
  id: string
  /** Rendered like a service name, e.g. "svc.erp-backend". */
  serviceName: string
  title: string
  /** Company or client. */
  domain: string
  location: string
  period: string
  status: 'running' | 'archived'
  summary: string
  responsibilities: string[]
  technologies: string[]
  systems: string[]
  highlights: EngineeringProblem[]
}

export type LayerKind = 'client' | 'edge' | 'app' | 'domain' | 'infra' | 'data' | 'external' | 'ai'

export interface ArchitectureLayer {
  id: string
  label: string
  detail: string
  kind: LayerKind
}

export interface Project {
  id: string
  name: string
  category: string
  summary: string
  description: string
  architecture: ArchitectureLayer[]
  technologies: string[]
  features: string[]
  links: { repo: string | null; demo: string | null }
}

export interface ThinkingStage {
  id: string
  label: string
  question: string
  detail: string
  practices: string[]
}

export interface Principle {
  key: string
  statement: string
}
