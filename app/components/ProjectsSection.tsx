import { LINKS } from '../config/site'
import { projects, type Project } from '../data/projects'

const statusClass = (status: Project['status']) => {
  if (status === 'Live') {
    return 'border-[color:var(--color-accent-alt)] text-[color:var(--color-accent-alt)]'
  }
  return 'border-[color:var(--color-accent)] text-[color:var(--color-accent)]'
}

const opensInNewTab = (href: string) =>
  href.startsWith('http') || href.startsWith('/media/')

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 md:py-28 bg-[color:var(--color-bg)]">
      <div className="container-max section-padding">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-medium text-[color:var(--color-text)] mb-4 tracking-tight">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-[color:var(--color-accent)] mx-auto mb-6" />
          <p className="text-lg text-[color:var(--color-muted)] max-w-3xl mx-auto">
            Software projects with source repositories, architecture notes, and direct demo access.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {projects.map((project) => {
            const primaryLink = project.links.find((link) => link.primary) ?? project.links[0]
            const opensExternally = opensInNewTab(primaryLink.href)

            return (
              <article
                key={`availability-${project.id}`}
                className="studio-surface rounded-2xl p-4"
              >
                <p className="text-sm font-medium text-[color:var(--color-text)] mb-2">
                  {project.title}
                </p>
                <span
                  className={`inline-flex items-center px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] font-mono rounded-full border ${statusClass(project.status)}`}
                >
                  {project.status}
                </span>
                <a
                  href={primaryLink.href}
                  target={opensExternally ? '_blank' : undefined}
                  rel={opensExternally ? 'noopener noreferrer' : undefined}
                  className="block mt-3 text-sm text-[color:var(--color-accent)] hover:underline"
                >
                  {primaryLink.label}
                </a>
              </article>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {projects.map((project) => (
            <article
              key={project.id}
              className="studio-surface rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 card-hover"
            >
              <div className="flex items-start justify-between mb-5 gap-4">
                <h3 className="text-2xl font-medium text-[color:var(--color-text)]">
                  {project.title}
                </h3>
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1 text-xs uppercase tracking-[0.25em] font-mono rounded-full border ${statusClass(project.status)}`}
                >
                  {project.status}
                </span>
              </div>

              <p className="text-[color:var(--color-muted)] mb-5 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-6">
                <h4 className="font-medium text-[color:var(--color-text)] mb-3">
                  Key Capabilities:
                </h4>
                <ul className="space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start text-sm text-[color:var(--color-muted)]"
                    >
                      <span className="w-2 h-2 bg-[color:var(--color-accent)] rounded-full mr-2 mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-[color:var(--color-text)] mb-3">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tag-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={opensInNewTab(link.href) ? '_blank' : undefined}
                    rel={opensInNewTab(link.href) ? 'noopener noreferrer' : undefined}
                    className={link.primary ? 'btn-primary text-sm' : 'btn-outline text-sm'}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-20">
          <p className="text-[color:var(--color-muted)] mb-6">
            Explore pinned repos, demos, and updated READMEs on GitHub.
          </p>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-primary"
          >
            View GitHub Activity
          </a>
        </div>
      </div>
    </section>
  )
}
