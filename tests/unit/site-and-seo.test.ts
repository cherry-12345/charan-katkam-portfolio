import { describe, expect, it } from 'vitest'
import { SITE_URL } from '../../app/config/site'
import { projects } from '../../app/data/projects'
import { experiences } from '../../app/data/experience'
import { insightPosts, insightPostBySlug } from '../../app/data/insightsPosts'
import robots from '../../app/robots'
import sitemap from '../../app/sitemap'

describe('Site & SEO configuration', () => {
  it('uses the custom domain in robots.ts', () => {
    const result = robots()
    expect(result.sitemap).toBe(`${SITE_URL}/sitemap.xml`)
  })

  it('includes homepage, insights index, and all insight posts in sitemap.ts', () => {
    const entries = sitemap()
    const urls = entries.map((entry) => entry.url)

    expect(urls).toContain(SITE_URL)
    expect(urls).toContain(`${SITE_URL}/insights`)
    for (const post of insightPosts) {
      expect(urls).toContain(`${SITE_URL}/insights/${post.slug}`)
    }
  })

  it('resolves every insight post by slug', () => {
    for (const post of insightPosts) {
      expect(insightPostBySlug(post.slug)).toEqual(post)
    }
    expect(insightPostBySlug('non-existent-slug')).toBeUndefined()
  })

  it('keeps AJ Abhi Jewels tech stack consistent between projects and experience', () => {
    const project = projects.find((p) => p.title === 'AJ Abhi Jewels')
    const experience = experiences.find((e) => e.company === 'AJ Abhi Jewels')

    expect(project).toBeDefined()
    expect(experience).toBeDefined()

    for (const coreTech of ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'JWT Auth']) {
      expect(project?.tech).toContain(coreTech)
      expect(experience?.tech).toContain(coreTech)
    }
  })
})
