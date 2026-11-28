export type MediaLink = {
  label: string
  href: string
}

export type MediaItem = {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  links: MediaLink[]
}

export const mediaItems: MediaItem[] = [
  {
    id: 'smartsdlc',
    title: 'SmartSDLC Gradio UI',
    description:
      'Screenshot captured from SmartSDLC while running Gradio modules for AI-assisted requirement analysis and code support.',
    image: '/media/smartsdlc-ui-270.jpg',
    tags: ['Gradio UI', 'Requirement Classification', 'AI Assistant'],
    links: [
      {
        label: 'Open Repo',
        href: 'https://github.com/cherry-12345/SmartSDLC-AI-Enhanced-Software-Development-Lifecycle',
      },
      {
        label: 'Live Demo Video',
        href: 'https://drive.google.com/file/d/1Mz0vxiBIaC5eYsgmS9didfk1GCYbItHp/view',
      },
    ],
  },
  {
    id: 'abhi-jewels',
    title: 'Abhi Jewels Catalog Page',
    description:
      'Screenshot from the storefront catalog page, showing category filters, product cards, and pricing layout.',
    image: '/media/abhi-jewels-catalog.png',
    tags: ['Live Store', 'Product Filters', 'E-commerce'],
    links: [
      {
        label: 'Open Live Site',
        href: 'https://abhi-jewels.vercel.app',
      },
      {
        label: 'Open Repo',
        href: 'https://github.com/cherry-12345/Abhi-Jewels',
      },
    ],
  },
  {
    id: 'air-cursor',
    title: 'Air Cursor Gesture Tracking',
    description:
      'In-action capture showing MediaPipe hand landmarks and cursor mapping overlay used for touchless pointer control.',
    image: '/media/air-cursor.gif',
    tags: ['OpenCV', 'MediaPipe', 'Cursor Mapping'],
    links: [
      {
        label: 'Open Repo',
        href: 'https://github.com/cherry-12345/Air-Cursor-Using-Hand-Gestures',
      },
    ],
  },
]
