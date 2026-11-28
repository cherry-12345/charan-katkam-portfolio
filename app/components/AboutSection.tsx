import Image from 'next/image'
import { AUTHOR } from '../config/site'

const quickFacts = [
  { label: 'Location', value: AUTHOR.location, icon: '📍' },
  { label: 'Background', value: 'AI + Full Stack', icon: '💻' },
  { label: 'Languages', value: 'English, Telugu, Hindi', icon: '🗣️' },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-28 bg-[color:var(--color-bg)]">
      <div className="container-max section-padding">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-medium text-[color:var(--color-text)] mb-4 tracking-tight">
            About Me
          </h2>
          <div className="w-24 h-1 bg-[color:var(--color-accent)] mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <div
                className="w-80 h-80 rounded-full p-1"
                style={{
                  background:
                    'linear-gradient(145deg, var(--color-accent), var(--color-accent-alt))',
                }}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-[color:var(--color-surface)]">
                  <Image
                    src="/photo.png"
                    alt={AUTHOR.name}
                    width={320}
                    height={320}
                    className="w-full h-full object-cover object-top scale-125"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-10">
            <p className="text-lg text-[color:var(--color-muted)] leading-relaxed">
              I&apos;m a Full Stack Developer with a strong focus on AI integration and modern web technologies.
              Pursuing a {AUTHOR.education} at {AUTHOR.college},
              I combine academic foundations with hands-on development to build practical software.
            </p>

            <p className="text-lg text-[color:var(--color-muted)] leading-relaxed">
              I got into AI tooling to explore how repetitive software lifecycle tasks can be assisted by LLMs — which led to building SmartSDLC.
              My experience spans React, Next.js, TypeScript, Node.js, and computer-vision/ML workflows with Python, TensorFlow, and OpenCV.
            </p>

            <p className="text-base text-[color:var(--color-accent)] font-medium mt-4">
              Currently Exploring: LangChain, RAG pipelines, and structured evaluation for production AI systems.
            </p>

            {/* Quick Facts */}
            <div className="grid sm:grid-cols-3 gap-6 mt-12">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="studio-surface p-4 rounded-2xl text-center hover:shadow-lg transition-shadow"
                >
                  <div className="text-2xl mb-2" aria-hidden="true">
                    {fact.icon}
                  </div>
                  <div className="font-semibold text-[color:var(--color-text)] text-xs uppercase tracking-[0.2em] font-mono">
                    {fact.label}
                  </div>
                  <div className="text-[color:var(--color-muted)] text-sm mt-2">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
