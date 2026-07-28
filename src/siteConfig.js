// Edit this file to update your personal info across the site.
export const SITE = {
  name: 'Parth Sharma',
  role: 'Software developer',
  location: 'Delhi, India',
  email: 'parth0904.official@gmail.com',
  phone: '+91 8368078881',
  github: 'https://github.com/partg952',
  linkedin: 'https://linkedin.com/in/parth-sharma-7919b435a',
  gitlab: 'https://gitlab.com/dankparth',
  x: 'https://x.com/Parthsh42727231',
  resume: '/resume.pdf',
  bio: `I build distributed systems and developer tooling. Lately that means CI/CD infrastructure, Docker internals, and the occasional emulator.`,
  headlineLead: 'I build',
  headlineHighlight: 'infrastructure',
  headlineTail: 'developers actually want to use.',
  status: 'Open to work',
  currentlyWorkingOn: 'XDP Firewall — a layer 4 network firewall built using eBPF.',
};

export const EXPERIENCE = [
  {
    company: 'GitLab',
    location: 'Remote',
    role: 'Open Source Contributor',
    period: 'Dec 2025 – Present',
    points: [
      "Contributed 10+ merged merge requests to GitLab's Contributors Platform using Ruby on Rails and Vue.js.",
      'Applied PostgreSQL, GraphQL, and production engineering practices within a large open-source codebase.',
    ],
  },
  {
    company: 'Indian Institute of Technology Bombay',
    location: 'Mumbai, India',
    role: 'Full Stack Developer Intern',
    period: 'Jan 2022 – Mar 2022',
    points: [
      'Built React.js interfaces for the UDAAN Translation Workbench.',
      'Integrated GitHub repository management using the Octokit SDK, backed by Firebase Auth and MongoDB.',
    ],
  },
];

export const PROJECTS = [
  {
    name: 'BraceletCI',
    tagline: 'Self-hosted distributed CI/CD platform',
    stack: ['Go', 'React', 'PostgreSQL', 'Redis', 'Docker'],
    link: 'https://github.com/partg952/bracelet-ci',
  },
  {
    name: 'Genet',
    tagline: 'Native Docker desktop client',
    stack: ['Rust', 'egui'],
    link: 'https://github.com/partg952/Genet-Docker-Client',
  },
  {
    name: 'CHIP-8 Emulator',
    tagline: 'Full CHIP-8 instruction set emulator',
    stack: ['Rust', 'egui'],
    link: 'https://github.com/partg952/chip8-emu',
  },
];
