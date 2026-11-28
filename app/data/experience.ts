export type ExperienceLink = {
  label: string
  href: string
}

export type Experience = {
  id: number
  role: string
  company: string
  period: string
  type: 'Internship' | 'Freelance'
  description: string
  achievements: string[]
  tech: string[]
  links?: ExperienceLink[]
}

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'AI SDLC Intern',
    company: 'Internship Project',
    period: '2025',
    type: 'Internship',
    description:
      'Developed SmartSDLC, an AI-powered Gradio application that automates core SDLC phases using the IBM Granite 3.3 model.',
    achievements: [
      'Built a PDF requirement classification module using PyPDF2 and IBM Granite 3.3 to categorize functional, non-functional, and constraint requirements.',
      'Developed an automated code generation module that produces Python code from natural language prompts.',
      'Implemented a bug-fixing assistant that analyzes error traces, explains root causes, and suggests corrected code.',
      'Created a pytest test-case generator to produce first-pass unit test scaffolding for submitted functions.',
      'Designed a code summarization module and SDLC guidance chatbot for developer documentation and Q&A.',
    ],
    tech: [
      'Python',
      'Gradio',
      'IBM Granite AI',
      'Hugging Face',
      'Google Colab',
      'PyPDF2',
      'Transformers',
    ],
    links: [
      {
        label: 'GitHub Repo',
        href: 'https://github.com/cherry-12345/SmartSDLC-AI-Enhanced-Software-Development-Lifecycle',
      },
    ],
  },
  {
    id: 2,
    role: 'Freelance Full-Stack Developer',
    company: 'AJ Abhi Jewels',
    period: '2025',
    type: 'Freelance',
    description:
      'Delivered a jewelry e-commerce storefront for AJ Abhi Jewels with responsive product discovery, persistent cart state, and JWT-authenticated login.',
    achievements: [
      'Built a Next.js App Router storefront with responsive layouts, Tailwind CSS styling, and Framer Motion transitions.',
      'Implemented product search, category and price filtering, wishlist, and persistent cart state using Zustand.',
      'Built JWT-based authentication API routes and a structured multi-step checkout flow.',
      'Configured Next.js image optimization, SEO metadata, and Vercel deployment.',
    ],
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Zustand',
      'JWT Auth',
      'Vercel',
    ],
    links: [
      {
        label: 'Live Website',
        href: 'https://abhi-jewels.vercel.app',
      },
      {
        label: 'GitHub Repo',
        href: 'https://github.com/cherry-12345/Abhi-Jewels',
      },
    ],
  },
]
