// Central place to edit links, skills, and project metadata.
// Text content (titles/descriptions) lives in messages/*.json — these are the
// non-translatable bits (URLs, tech tags, icons).

export const social = {
  email: 'jarasalauatdinov@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alauatdinovjaras',
  // TODO: replace with your real handles before publishing
  github: 'https://github.com/jarasalauatdinov',
  telegram: 'https://t.me/jarasalauatdinov'
};

// CV file lives in /public — drop your PDF there as cv.pdf
export const cvHref = '/cv.pdf';

export type SkillKey =
  | 'typescript'
  | 'javascript'
  | 'react'
  | 'nextjs'
  | 'mantine'
  | 'htmlcss'
  | 'rest'
  | 'git'
  | 'figma';

export const skills: { key: SkillKey; label: string }[] = [
  { key: 'typescript', label: 'TypeScript' },
  { key: 'javascript', label: 'JavaScript' },
  { key: 'react', label: 'React' },
  { key: 'nextjs', label: 'Next.js' },
  { key: 'mantine', label: 'Mantine' },
  { key: 'htmlcss', label: 'HTML & CSS' },
  { key: 'rest', label: 'REST API' },
  { key: 'git', label: 'Git' },
  { key: 'figma', label: 'Figma' }
];

export type Project = {
  // key matches messages projects.items.<key>
  key: 'history' | 'physics';
  tags: string[];
  liveUrl?: string;
  codeUrl?: string;
  // optional screenshot in /public (e.g. /projects/history.png); falls back to a gradient
  image?: string;
};

export const projects: Project[] = [
  {
    key: 'history',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    liveUrl: undefined, // TODO: add LIVE_URL
    codeUrl: undefined // TODO: add GITHUB_URL (or leave undefined → "Private repository")
  },
  {
    key: 'physics',
    tags: ['React', 'JavaScript'],
    liveUrl: undefined,
    codeUrl: undefined
  }
];
