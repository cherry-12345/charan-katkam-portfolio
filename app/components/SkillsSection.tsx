import { additionalSkills, skillCategories } from '../data/skills'

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-28 bg-[color:var(--color-bg)]">
      <div className="container-max section-padding">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-medium text-[color:var(--color-text)] mb-4 tracking-tight">
            Skills &amp; Technologies
          </h2>
          <div className="w-24 h-1 bg-[color:var(--color-accent)] mx-auto mb-6" />
          <p className="text-lg text-[color:var(--color-muted)] max-w-2xl mx-auto">
            A focused toolkit for building modern, intelligent web applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="studio-surface rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-medium text-[color:var(--color-text)]">
                  {category.title}
                </h3>
                <span className="text-xs uppercase tracking-[0.3em] text-[color:var(--color-muted)] font-mono">
                  {category.code}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="tag-chip hover:text-[color:var(--color-text)] hover:border-[color:var(--color-accent)] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Grid */}
        <div className="mt-20">
          <h3 className="text-2xl font-medium text-center text-[color:var(--color-text)] mb-8">
            Additional Expertise
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {additionalSkills.map((skill) => (
              <div
                key={skill}
                className="studio-surface p-4 rounded-2xl text-center shadow-md hover:shadow-xl transition-all hover:border-[color:var(--color-accent)]"
              >
                <span className="text-[color:var(--color-text)] font-medium">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
