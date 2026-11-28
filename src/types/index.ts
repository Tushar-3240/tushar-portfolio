import type { LucideIcon } from 'lucide-react'

/** A run of headline text; `serif` renders it in the italic display face. */
export interface TextSegment {
  text: string
  serif?: boolean
  breakAfter?: boolean
}

export interface NavLink {
  id: string
  label: string
}

export interface Skill {
  name: string
  /** Short glyph shown in the chip badge, e.g. "Py". */
  short: string
}

export interface SkillCategory {
  id: string
  title: string
  description: string
  icon: LucideIcon
  skills: Skill[]
}

export interface ProjectFeature {
  title: string
  description: string
  icon: LucideIcon
}

export interface ProjectTech {
  name: string
  role: string
}

export interface PipelineStep {
  title: string
  detail: string
}

/**
 * How a project's preview is rendered.
 * - `vizshield`: the bespoke illustrated dashboard component.
 * - `image`: a screenshot placed in src/assets/images or public/.
 * - `none`: a typographic fallback.
 */
export type ProjectPreview =
  | { kind: 'vizshield' }
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'none' }

export interface Project {
  slug: string
  title: string
  tagline: string
  description: string
  /** Where/why it was built, e.g. an internship. */
  context?: string
  stack: ProjectTech[]
  features: ProjectFeature[]
  overview: string[]
  pipeline?: PipelineStep[]
  /** Leave a link as an empty string until it exists — the UI shows "Soon". */
  links: { github: string; live: string }
  preview: ProjectPreview
}

export interface Experience {
  id: string
  organization: string
  unit?: string
  program: string
  type: string
  project: string
  /** Empty string until confirmed — rendered as "Dates to be added". */
  period: string
  /** Optional intro paragraph shown above the highlights. */
  summary?: string
  highlights: string[]
  /** Links this entry to a project in src/data/projects.ts. */
  projectSlug?: string
}

export interface Education {
  degree: string
  institution: string
  shortName: string
  location: string
  status: string
  cgpa: number
  cgpaScale: number
  currentSemester: number
  totalSemesters: number
}

export interface Achievement {
  title: string
  issuer?: string
  date?: string
  description?: string
  href?: string
}
