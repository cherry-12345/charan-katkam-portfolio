export type InsightPost = {
  slug: string
  title: string
  excerpt: string
  readTime: string
  publishedOn: string
  highlights: string[]
  body: string[]
}

export const insightPosts: InsightPost[] = [
  {
    slug: 'how-i-built-smartsdlc-with-ibm-granite-ai',
    title: 'How I Built SmartSDLC with IBM Granite AI',
    excerpt:
      'A practical breakdown of requirement classification, code generation, bug fixing, test creation, and summarization in one Gradio workflow.',
    readTime: '6 min read',
    publishedOn: '2026-02-22',
    highlights: [
      'Designed a 6-module workflow in Gradio from requirement analysis to developer-ready output.',
      'Automated PDF requirement extraction and categorization into functional, non-functional, and constraint groups.',
      'Generated first-pass pytest scaffolding to speed up repetitive test preparation.',
    ],
    body: [
      'SmartSDLC started as a capstone challenge: convert requirement-heavy documents into usable engineering outputs without wasting developer cycles. I built the workflow around IBM Granite prompts and lightweight Gradio screens so each module could be tested independently and improved quickly.',
      'The system follows a simple sequence. First, requirement text is extracted from PDFs and classified. Then code generation and bug-fix modules provide implementation support. Finally, the test generator and summarizer create review artifacts so developers can move faster without skipping quality checks.',
      'The biggest win was consistency. Instead of manually writing test scaffolding every time, the generator produces first-pass pytest cases in seconds, helping standardize output structure across modules.',
      'If I continue this project for production usage, the next step is deployment on Hugging Face Spaces with a tighter prompt versioning workflow and automated evaluation datasets so model updates remain traceable.',
    ],
  },
  {
    slug: 'what-i-learned-building-an-ecommerce-platform',
    title: 'What I Learned Building an E-commerce Platform from Scratch',
    excerpt:
      'Architecture and UX lessons from shipping a catalog-first e-commerce app with filtering, persistent cart state, and checkout flow.',
    readTime: '5 min read',
    publishedOn: '2026-02-21',
    highlights: [
      'Structured product browsing with category, search, and price filtering.',
      'Built persistent cart and wishlist state management using Zustand.',
      'Implemented JWT-based login routes and a structured checkout flow.',
    ],
    body: [
      'Building AJ Abhi Jewels taught me that e-commerce UX depends on navigation clarity and responsiveness more than visual effects. Users must find products quickly, understand pricing clearly, and move through checkout without friction.',
      'I focused on core user paths first: listing pages, filters, product detail transitions, and cart updates. Keeping state management clean with Zustand persistence made repeat browsing sessions predictable.',
      'Checkout and authentication added a separate layer of complexity. I treated them as reliability features, validating cart state, user session tokens, and order submission payloads step by step.',
      'The most important lesson was to prioritize the paths that impact user trust: predictable filtering, transparent pricing, and clear checkout feedback.',
    ],
  },
  {
    slug: 'air-cursor-gesture-control-lessons',
    title: 'From Webcam Gestures to Cursor Control: Air Cursor Notes',
    excerpt:
      'Lessons from real-time hand landmark detection, gesture mapping, smoothing, and usability tradeoffs in computer vision UX.',
    readTime: '4 min read',
    publishedOn: '2026-02-20',
    highlights: [
      'Implemented real-time hand landmark tracking with MediaPipe and OpenCV.',
      'Mapped gesture states to cursor movement, drawing, and erase actions.',
      'Improved stability with smoothing logic to reduce jitter in pointer control.',
    ],
    body: [
      'Air Cursor was built to test whether natural hand motion can replace traditional pointer input for short interaction tasks. The project uses webcam input, MediaPipe landmarks, and a gesture mapping layer that converts hand states into cursor events.',
      'The hardest part was not detection accuracy. It was interaction stability. Raw landmark data is noisy, so the cursor can jitter even when gestures are correct. I added smoothing behavior and threshold checks to keep pointer movement usable for drawing and navigation.',
      'I also learned that gesture systems need explicit state transitions. Without clear enter and exit rules, commands like click, draw, and erase can conflict. Defining those states made the overall experience more predictable.',
      'The next milestone is recording a concise walkthrough video that demonstrates tracking accuracy, mode switching, and real cursor interaction in one clip.',
    ],
  },
]

export const insightPostBySlug = (slug: string) =>
  insightPosts.find((post) => post.slug === slug)
