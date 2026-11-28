import Image from 'next/image'
import { LINKS } from '../config/site'
import { mediaItems } from '../data/media'

export default function MediaShowcaseSection() {
  return (
    <section id="media" className="py-24 md:py-28 bg-[color:var(--color-surface)]">
      <div className="container-max section-padding">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-medium text-[color:var(--color-text)] mb-4 tracking-tight">
            Real Product Media
          </h2>
          <div className="w-24 h-1 bg-[color:var(--color-accent)] mx-auto mb-6" />
          <p className="text-lg text-[color:var(--color-muted)] max-w-3xl mx-auto">
            Project-authentic screenshots and a working SmartSDLC demo clip.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {mediaItems.map((item) => (
            <article
              key={item.id}
              className="studio-surface rounded-2xl overflow-hidden shadow-lg flex flex-col"
            >
              <div className="relative aspect-video">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                  unoptimized={item.image.endsWith('.gif')}
                />
                <div className="absolute top-3 left-3 px-3 py-1 text-[10px] uppercase tracking-[0.25em] font-mono rounded-full border border-[color:var(--color-accent-alt)] text-[color:var(--color-accent-alt)] bg-[color:var(--color-surface)]/90">
                  Real Capture
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-medium text-[color:var(--color-text)] mb-3">
                  {item.title}
                </h3>
                <p className="text-[color:var(--color-muted)] leading-relaxed mb-4">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 mt-auto">
                  {item.links.map((link) => (
                    <a
                      key={link.label}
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
            </article>
          ))}
        </div>

        <div className="mt-14 studio-surface rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
            <h3 className="text-2xl md:text-3xl font-medium text-[color:var(--color-text)]">
              SmartSDLC Short Demo Video
            </h3>
            <a
              href={LINKS.smartsdlcDemoVideo}
              className="btn-primary text-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Live Demo Video
            </a>
          </div>
          <video
            controls
            preload="metadata"
            poster="/media/smartsdlc-ui-270.jpg"
            className="w-full rounded-2xl border border-[color:var(--color-border)]"
          >
            <source src="/media/smartsdlc-demo-short.mp4" type="video/mp4" />
            <track
              kind="captions"
              src="/media/smartsdlc-demo-captions.vtt"
              srcLang="en"
              label="English"
              default
            />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  )
}
