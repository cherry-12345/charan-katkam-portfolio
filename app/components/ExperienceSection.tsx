import { experiences, type Experience } from '../data/experience'

const typeClass = (type: Experience['type']) =>
  type === 'Freelance'
    ? 'border-[color:var(--color-accent-alt)] text-[color:var(--color-accent-alt)]'
    : 'border-[color:var(--color-accent)] text-[color:var(--color-accent)]'

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-28 bg-[color:var(--color-surface)]">
      <div className="container-max section-padding">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-medium text-[color:var(--color-text)] mb-4 tracking-tight">
            Experience
          </h2>
          <div className="w-24 h-1 bg-[color:var(--color-accent)] mx-auto mb-6" />
          <p className="text-lg text-[color:var(--color-muted)] max-w-2xl mx-auto">
            Practical experience delivering AI and full-stack software projects
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="studio-surface rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-medium text-[color:var(--color-text)] mb-2">
                    {exp.role}
                  </h3>
                  <p className="text-lg text-[color:var(--color-accent)] font-medium mb-2">
                    {exp.company}
                  </p>
                </div>
                <div className="flex flex-col items-start md:items-end gap-2">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1 text-xs uppercase tracking-[0.25em] font-mono rounded-full border ${typeClass(exp.type)}`}
                  >
                    {exp.type}
                  </span>
                  <span className="text-[color:var(--color-muted)] font-mono text-sm">
                    <span aria-hidden="true">📅 </span>
                    {exp.period}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-[color:var(--color-muted)] mb-6 leading-relaxed">
                {exp.description}
              </p>

              {/* Key Achievements */}
              <div className="mb-6">
                <h4 className="font-medium text-[color:var(--color-text)] mb-3">
                  Key Achievements:
                </h4>
                <ul className="space-y-3">
                  {exp.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex items-start text-[color:var(--color-muted)]"
                    >
                      <span className="w-2 h-2 bg-[color:var(--color-accent)] rounded-full mr-3 mt-2 flex-shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="font-medium text-[color:var(--color-text)] mb-3">
                  Technologies Used:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech) => (
                    <span key={tech} className="tag-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {exp.links && exp.links.length > 0 && (
                <div className="mt-6 pt-6 border-t border-[color:var(--color-border)]">
                  <h4 className="font-medium text-[color:var(--color-text)] mb-3">
                    Project Links:
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {exp.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline text-sm"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
