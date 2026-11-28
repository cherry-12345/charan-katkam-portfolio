export type ProjectLink = {
  label: string
  href: string
  primary?: boolean
}

export type Project = {
  id: number
  title: string
  description: string
  highlights: string[]
  tech: string[]
  links: ProjectLink[]
  status: 'Live' | 'Demo Ready'
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'SmartSDLC',
    description:
      'AI-powered SDLC assistant built with Gradio and IBM Granite 3.3 to automate requirement classification, code generation, bug fixing, pytest scaffolding, and code summarization.',
    highlights: [
      'Extracts and classifies functional, non-functional, and constraint requirements from PDF documents.',
      'Generates first-pass pytest unit tests and natural-language code summaries across 6 Gradio modules.',
      'Includes an interactive SDLC guidance chatbot backed by Hugging Face Transformers.',
    ],
    tech: [
      'Python',
      'Gradio',
      'IBM Granite AI',
      'Hugging Face',
      'Transformers',
      'PyPDF2',
      'Pytest',
    ],
    links: [
      {
        label: 'Live Demo Video',
        href: 'https://drive.google.com/file/d/1Mz0vxiBIaC5eYsgmS9didfk1GCYbItHp/view',
        primary: true,
      },
      {
        label: 'GitHub',
        href: 'https://github.com/cherry-12345/SmartSDLC-AI-Enhanced-Software-Development-Lifecycle',
      },
    ],
    status: 'Demo Ready',
  },
  {
    id: 2,
    title: 'AJ Abhi Jewels',
    description:
      'Jewelry e-commerce storefront built with Next.js, TypeScript, Tailwind CSS, and Zustand, featuring catalog filtering, persistent cart state, and JWT-authenticated login.',
    highlights: [
      'Multi-category catalog browsing with search, price/category filtering, and product detail views.',
      'Persistent cart and wishlist state management powered by Zustand.',
      'JWT authentication route and structured checkout flow.',
    ],
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Zustand',
      'Framer Motion',
      'JWT Auth',
    ],
    links: [
      {
        label: 'Open Live Demo',
        href: 'https://abhi-jewels.vercel.app',
        primary: true,
      },
      {
        label: 'GitHub',
        href: 'https://github.com/cherry-12345/Abhi-Jewels',
      },
    ],
    status: 'Live',
  },
  {
    id: 3,
    title: 'Air Cursor Using Hand Gestures',
    description:
      'Computer-vision accessibility experiment for touchless cursor control using real-time webcam hand-landmark detection, smoothing filters, and gesture state mapping.',
    highlights: [
      'Real-time hand landmark tracking pipeline built with MediaPipe and OpenCV.',
      'Maps distinct hand states to cursor movement, click, drawing, and erase actions.',
      'Applies coordinate smoothing and threshold checks to reduce pointer jitter.',
    ],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'PyAutoGUI'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/cherry-12345/Air-Cursor-Using-Hand-Gestures',
        primary: true,
      },
    ],
    status: 'Demo Ready',
  },
  {
    id: 4,
    title: 'Music Streaming Website',
    description:
      'Lightweight browser music player with search, playlist navigation, and custom audio controls built with vanilla web technologies and the Web Audio API.',
    highlights: [
      'Searchable track catalog with playlist switching and custom playback controls.',
      'Responsive player UI with lazy-loaded media assets.',
      'Zero-dependency static architecture ready for CDN or GitHub Pages hosting.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Web Audio API'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/cherry-12345/My-Music-Demo-Project',
        primary: true,
      },
    ],
    status: 'Demo Ready',
  },
]
