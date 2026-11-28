import { AUTHOR, LINKS, SITE_URL } from '../config/site'

export default function StructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: SITE_URL,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: AUTHOR.name,
      url: SITE_URL,
      image: `${SITE_URL}/photo.png`,
      jobTitle: AUTHOR.role,
      email: `mailto:${AUTHOR.email}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Hyderabad',
        addressCountry: 'IN',
      },
      sameAs: [LINKS.github, LINKS.linkedin],
      knowsAbout: [
        'Software Engineering',
        'Full Stack Development',
        'React',
        'Next.js',
        'TypeScript',
        'Python',
        'Artificial Intelligence',
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  )
}
