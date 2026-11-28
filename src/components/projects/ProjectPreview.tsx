import type { Project } from '@/types'
import { VizShieldPreview } from './VizShieldPreview'

/** Renders a project's preview according to its `preview.kind`. */
export function ProjectPreview({ project }: { project: Project }) {
  const { preview } = project

  switch (preview.kind) {
    case 'vizshield':
      return <VizShieldPreview />
    case 'image':
      return (
        <img src={preview.src} alt={preview.alt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
      )
    case 'none':
      return (
        <div className="flex aspect-[16/10] w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,color-mix(in_oklch,var(--accent)_14%,var(--surface)),var(--surface)_70%)]">
          <span className="font-serif text-[clamp(3rem,10vw,8rem)] text-accent/80 italic">{project.title}</span>
        </div>
      )
  }
}
