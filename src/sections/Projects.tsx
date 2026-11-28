import { ProjectShowcase } from '@/components/projects/ProjectShowcase'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { projects } from '@/data/projects'

export function Projects() {
  if (projects.length === 0) return null

  return (
    <Section id="projects">
      <SectionHeading
        index="03"
        label="Featured Projects"
        title={[{ text: 'Selected' }, { text: 'work.', serif: true }]}
        description="An in-depth look at what I've built — the problem, the approach and the technology behind it."
      />

      <div className="space-y-40">
        {projects.map((project, i) => (
          <ProjectShowcase key={project.slug} project={project} index={i} total={projects.length} />
        ))}
      </div>
    </Section>
  )
}
