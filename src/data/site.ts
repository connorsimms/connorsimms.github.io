// Site-wide info

export const site = {
  name: 'Connor Simms',
  tagline: 'CS + Math @ UW-Madison',
  interests: 'Interested in systems, compilers, and programming languages.',
};

export const links = [
  { label: 'GitHub', href: 'https://github.com/connorsimms' },
];

export type Project = {
  name: string;
  description: string;
  language?: string;
  repo: string;
  demo?: string;
  writeup?: string; // path to a post under /writing/
  placeholder?: boolean;
};

const allProjects: Project[] = [
  {
    name: 'asm-lex',
    description: 'Zero-copy assembly lexer for the gnu-as and llvm-mc dialects.',
    language: 'Rust',
    repo: 'https://github.com/connorsimms/asm-lex',
  },

  // Placeholders
  {
    name: 'placeholder-demo',
    description: 'Placeholder project with a live demo and a writeup link.',
    language: 'TypeScript',
    repo: 'https://example.com/placeholder-demo',
    demo: 'https://example.com/placeholder-demo/live',
    writeup: '/writing/code-samples/',
    placeholder: true,
  },
  {
    name: 'a-placeholder-with-a-long-name',
    description:
      'Placeholder with a long name and a long description, to see how both wrap: the name column is fixed-width, so a long name breaks onto several lines while the description keeps its own column and runs on for a while longer than one line.',
    language: 'C',
    repo: 'https://example.com/long-name',
    placeholder: true,
  },
  {
    name: 'no-language',
    description: 'Placeholder with no language and no extra links.',
    repo: 'https://example.com/no-language',
    placeholder: true,
  },
];

export const projects = allProjects.filter((p) => import.meta.env.DEV || !p.placeholder);
