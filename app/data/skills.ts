export type SkillCategory = {
  title: string
  code: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming',
    code: 'PG',
    skills: ['Java', 'Python', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Frontend',
    code: 'UI',
    skills: ['HTML', 'CSS', 'React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    title: 'AI / ML',
    code: 'AI',
    skills: [
      'TensorFlow',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'OpenCV',
      'MediaPipe',
      'Prompt Engineering',
    ],
  },
  {
    title: 'Backend & Tools',
    code: 'BE',
    skills: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'MySQL',
      'REST APIs',
      'Git',
      'GitHub',
      'Jupyter',
    ],
  },
]

export const additionalSkills: string[] = [
  'Responsive Design',
  'REST API Integration',
  'Database Design',
  'Git & Version Control',
  'Agile Teamwork',
]
