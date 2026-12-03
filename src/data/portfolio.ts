export interface SkillItem {
  name: string;
  category: 'Programming Languages' | 'Frontend Development' | 'Tools & Workflow';
  doodle: string;
  tilt: number;
  highlight?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  repoUrl: string;
  tagline: string;
  description: string;
  tags: string[];
  accentBg: string;
  doodleType: 'dogstudio' | 'wordoons';
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  note: string;
}

export const PROFILE = {
  name: 'Ansita Kumari',
  role: 'Frontend Dev',
  roleNote: 'backend in progress',
  bio: 'Just another artist stuck with AI and tech and actually I am enjoying it with some coffee.',
  subBio:
    'I sketch playful interfaces on the frontend, tinker with AI & creative code, and slowly level up my backend quest one cup at a time.',
  email: 'ansitabarnwal@gmail.com',
  mascotLines: [
    'brewing coffee + JSX...',
    'backend in progress!',
    'artist stuck in tech (loving it)',
    'pet the cat for good CSS luck!',
    'no glow, just pure ink & mambo!',
  ],
};

export const FUN_FACTS = [
  {
    emoji: '🎨',
    title: 'Artist at Heart',
    detail: 'Sketchbook instincts baked into every layout & doodle.',
  },
  {
    emoji: '☕',
    title: 'Coffee Powered',
    detail: 'Big mug on desk = instant productivity boost.',
  },
  {
    emoji: '🤖',
    title: 'AI & Tech Curious',
    detail: 'Exploring creative tools, code & new web ideas.',
  },
  {
    emoji: '⚙️',
    title: 'Backend Loading...',
    detail: 'Solid on frontend craft, actively learning the server side.',
  },
];

export const SKILL_CATEGORIES = [
  'All',
  'Programming Languages',
  'Frontend Development',
  'Tools & Workflow',
] as const;

export const SKILLS: SkillItem[] = [
  // Programming Languages
  { name: 'C', category: 'Programming Languages', doodle: '{ }', tilt: -2.5 },
  { name: 'C++', category: 'Programming Languages', doodle: '++', tilt: 2 },
  { name: 'Java', category: 'Programming Languages', doodle: '☕', tilt: -1.5 },
  { name: 'Python', category: 'Programming Languages', doodle: '🐍', tilt: 2.5 },
  { name: 'JavaScript', category: 'Programming Languages', doodle: 'JS', tilt: -2, highlight: true },

  // Frontend Development
  { name: 'HTML5', category: 'Frontend Development', doodle: '<>', tilt: 2 },
  { name: 'CSS3', category: 'Frontend Development', doodle: '#', tilt: -2.5 },
  { name: 'JavaScript (ES6+)', category: 'Frontend Development', doodle: '=>', tilt: 1.5 },
  { name: 'React.js', category: 'Frontend Development', doodle: '⚛', tilt: -1.5, highlight: true },
  { name: 'Tailwind CSS', category: 'Frontend Development', doodle: '〰', tilt: 2.5, highlight: true },
  { name: 'Responsive Web Design', category: 'Frontend Development', doodle: '📱', tilt: -2 },

  // Tools & Workflow
  { name: 'Git', category: 'Tools & Workflow', doodle: '⎇', tilt: 1.8 },
  { name: 'GitHub', category: 'Tools & Workflow', doodle: '🐙', tilt: -2.2, highlight: true },
  { name: 'Vercel', category: 'Tools & Workflow', doodle: '▲', tilt: 2 },
  { name: 'VS Code', category: 'Tools & Workflow', doodle: '⌨', tilt: -1.5 },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dogstudio',
    title: 'DogStudio',
    repoUrl: 'https://github.com/ansitak18/dogstudioClone',
    tagline: 'Creative Studio Clone',
    description:
      'A frontend clone project exploring expressive visual storytelling, bold composition, and interactive web polish.',
    tags: ['Frontend', 'UI Craft', 'GitHub Repo'],
    accentBg: '#FCE5EE',
    doodleType: 'dogstudio',
  },
  {
    id: 'wordoons',
    title: 'Wordoons',
    repoUrl: 'https://github.com/ansitak18/Wordoons',
    tagline: 'Cartoonish Word Project',
    description:
      'A playful word-centered build blending clean frontend structure with lighthearted, cartoon-inspired charm.',
    tags: ['Web App', 'Interactive', 'GitHub Repo'],
    accentBg: '#F3ECE0',
    doodleType: 'wordoons',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@ansitak18',
    href: 'https://github.com/ansitak18',
    note: 'Code, clones & experiments',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Ansita Kumari',
    href: 'https://www.linkedin.com/in/ansita-kumari-3362972a6?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    note: 'Connect & say hi',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@chirkutt_1010',
    href: 'https://www.instagram.com/chirkutt_1010?cnvx=MWQ4MTltNGpxcmp4ZQ==',
    note: 'Art, sketches & vibes',
  },
];
