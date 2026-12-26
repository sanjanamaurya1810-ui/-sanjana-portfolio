/**
 * Editable portfolio content for Sanjana Maurya.
 * Update this single file to customize your profile, projects, links, or text.
 */

export const profile = {
  name: 'Sanjana Maurya',
  monogram: 'SM',
  role: 'Aspiring AI Engineer',
  tagline: 'Turning Ideas into Intelligent Solutions.',
  degree: 'B.Tech Computer Science Engineering',
  specialization: 'Artificial Intelligence',
  college: 'Bansal Institute of Engineering and Technology',
  location: 'Lucknow, India',
  careerGoal: 'AI Engineer',
  heroIntro:
    'B.Tech Computer Science Engineering student specializing in Artificial Intelligence at Bansal Institute of Engineering and Technology, Lucknow, focused on turning ideas into practical, intelligent solutions.',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Strengths', href: '#strengths' },
  { label: 'Contact', href: '#contact' },
];

export const about = {
  eyebrow: 'About Me',
  heading: 'Building strong foundations in Artificial Intelligence',
  paragraphs: [
    "Hello! I'm Sanjana Maurya, a B.Tech Computer Science student specializing in Artificial Intelligence. I'm passionate about Artificial Intelligence, Machine Learning, Python Programming, Data Science and emerging technologies.",
    'I enjoy understanding problems, exploring creative ideas and developing practical technology-based solutions.',
    'My goal is to become an AI Engineer and build intelligent solutions that solve real-world problems.',
  ],
  interests: [
    { label: 'Artificial Intelligence', icon: 'brain' },
    { label: 'Machine Learning', icon: 'cpu' },
    { label: 'Python Programming', icon: 'code' },
    { label: 'Data Science', icon: 'barChart' },
    { label: 'Problem Solving', icon: 'lightbulb' },
    { label: 'Emerging Technologies', icon: 'sparkles' },
  ],
  educationDetails: [
    { label: 'Degree', value: 'B.Tech Computer Science Engineering' },
    { label: 'Specialization', value: 'Artificial Intelligence' },
    { label: 'College', value: 'Bansal Institute of Engineering and Technology' },
    { label: 'Location', value: 'Lucknow, India' },
  ],
};

/**
 * Technical skills list — intentionally free of fabricated percentages, certifications, or experience.
 */
export const skills = [
  {
    name: 'Python',
    category: 'Programming',
    description: 'Core language for scripting, logic building, data handling, and AI experimentation.',
    icon: 'terminal',
  },
  {
    name: 'SQL',
    category: 'Data',
    description: 'Querying, structuring, and retrieving data from relational databases cleanly.',
    icon: 'database',
  },
  {
    name: 'NumPy',
    category: 'Data & Math',
    description: 'Working with arrays, numerical computations, and foundational data operations.',
    icon: 'sigma',
  },
  {
    name: 'Pandas',
    category: 'Data Analysis',
    description: 'Cleaning, organizing, and exploring structured datasets efficiently.',
    icon: 'table',
  },
  {
    name: 'GitHub',
    category: 'Workflow',
    description: 'Version control, organizing code repositories, and collaborating on projects.',
    icon: 'gitBranch',
  },
  {
    name: 'AI Tools',
    category: 'Productivity',
    description: 'Using modern AI tools responsibly to accelerate learning, research, and workflows.',
    icon: 'sparkles',
  },
  {
    name: 'Problem Solving',
    category: 'Mindset',
    description: 'Breaking complex challenges into clear, logical, and actionable steps.',
    icon: 'puzzle',
  },
];

/**
 * Editable projects array.
 * To add a new project, copy the object below and update its fields.
 * Suggested `status` values: 'In Progress', 'Planning', 'Prototype', 'Completed'
 */
export const projects = [
  {
    id: 'predictiq-ai',
    name: 'PredictIQ AI',
    status: 'In Progress',
    category: 'Artificial Intelligence · Current Project',
    description:
      'PredictIQ AI is a project I am currently developing to explore how Artificial Intelligence can help solve real-world problems. Through this project, I am learning about Python, data processing and AI-based solutions.',
    tags: ['Python', 'Data Processing', 'AI-Based Solutions', 'In Progress'],
    highlights: [
      'Exploring real-world problem framing for AI',
      'Learning structured data processing workflows',
      'Building hands-on familiarity with Python and AI-based solutions',
    ],
    repoUrl: null,
    demoUrl: null,
  },
];

export const strengths = [
  {
    index: '01',
    title: 'Quick Learner',
    description: 'Picks up new technical concepts, tools, and workflows with focus and clarity.',
    icon: 'zap',
  },
  {
    index: '02',
    title: 'Problem-Solving Mindset',
    description: 'Approaches challenges analytically and breaks them into manageable solutions.',
    icon: 'target',
  },
  {
    index: '03',
    title: 'Creative Thinking',
    description: 'Looks at ideas from fresh angles to shape thoughtful, user-focused approaches.',
    icon: 'palette',
  },
  {
    index: '04',
    title: 'Curiosity',
    description: 'Genuinely interested in how intelligent systems and emerging technologies work.',
    icon: 'compass',
  },
  {
    index: '05',
    title: 'Adaptability',
    description: 'Comfortable adjusting to new environments, feedback, and evolving requirements.',
    icon: 'refresh',
  },
  {
    index: '06',
    title: 'Continuous Learning',
    description: 'Committed to steady improvement through practice, reading, and project work.',
    icon: 'bookOpen',
  },
];

export const contactEmail = 'sanjanamaurya1810@gmail.com';

export const contactDetails = [
  {
    id: 'email',
    label: 'Email',
    value: 'sanjanamaurya1810@gmail.com',
    href: 'mailto:sanjanamaurya1810@gmail.com',
    external: false,
    icon: 'mail',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/sanjana-maurya-a61474382',
    href: 'https://www.linkedin.com/in/sanjana-maurya-a61474382/',
    external: true,
    icon: 'linkedin',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/sanjanamaurya1810-ui',
    href: 'https://github.com/sanjanamaurya1810-ui',
    external: true,
    icon: 'github',
  },
];

export const footerText = {
  credit: 'Designed and Built by Sanjana Maurya',
  copyright: '© 2026 All Rights Reserved.',
};
