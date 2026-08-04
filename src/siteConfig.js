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
  resume: '/parth-sharma-resume.pdf',
  bio: `I build distributed systems and developer tooling. Lately that means CI/CD infrastructure, Docker internals, and the occasional emulator.`,
  headlineLead: 'I build',
  headlineHighlight: 'infrastructure',
  headlineTail: 'developers actually want to use.',
  status: 'Open to work',
  currentlyWorkingOn: 'Hamlet — a continuous eBPF CPU profiler built using Rust and Aya.',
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

// Full resume content, shown in the resume modal. Kept separate from the
// trimmed EXPERIENCE/PROJECTS above, which are the condensed on-page versions.
export const RESUME = {
  education: {
    school: 'Bhagwan Parshuram Institute Of Technology',
    location: 'Delhi, India',
    degree: 'Bachelor of Engineering in Information Technology',
    period: 'Aug 2024 – May 2028',
  },
  experience: [
    {
      company: 'GitLab',
      location: 'Remote',
      role: 'Open Source Contributor',
      period: 'Dec 2025 – Present',
      points: [
        "Contributed 10+ merged merge requests to GitLab's Contributors Platform using Ruby on Rails and Vue.js.",
        'Delivered backend features and resolved bugs to strengthen contributor workflows and platform reliability.',
        'Collaborated with maintainers through code reviews, automated testing, and GitLab CI/CD pipelines.',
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
        'Enabled collaborative team management and real-time chat functionality.',
        'Integrated GitHub repository management using the Octokit SDK.',
        'Configured Firebase Authentication and MongoDB-backed application services.',
      ],
    },
    {
      company: 'Go4Garage',
      location: 'Delhi, India',
      role: 'Full Stack Developer Intern',
      period: 'Jun 2021 – Aug 2021',
      points: [
        'Developed React.js interfaces for a garage booking platform using Redux.',
        'Engineered authentication, appointment scheduling, and garage discovery workflows.',
        'Connected Firebase Authentication and Firebase Realtime Database to power core features.',
      ],
    },
  ],
  projects: [
    {
      name: 'BraceletCI – Continuous Integration Platform',
      link: 'https://github.com/partg952/bracelet-ci',
      stack: ['Go', 'React', 'PostgreSQL', 'Redis'],
      points: [
        'Built a self-hosted CI platform with webhook-driven pipelines triggered by GitHub push events.',
        'Architected three services in Go: API server, database service with SSE streaming, and distributed worker pool.',
        'Implemented custom YAML parser for .braceletci.yml configuration files defining multi-stage build and test workflows.',
        'Designed Redis-backed job queue with TTL-based heartbeat monitoring for automatic worker failure recovery.',
        'Isolated pipeline execution in Docker containers with automated repository cloning and test running.',
        'Created a React dashboard with real-time job monitoring, collapsible logs, and Server-Sent Events integration.',
      ],
    },
    {
      name: 'Genet – Docker Client',
      link: 'https://github.com/partg952/Genet-Docker-Client',
      stack: ['Rust', 'egui'],
      points: [
        'Created a native Docker desktop client in Rust with an egui-based interface.',
        'Established direct Docker daemon communication over Unix sockets.',
        'Designed a multithreaded architecture for concurrent container operations.',
        'Streamed Docker events to provide real-time container lifecycle updates.',
      ],
    },
    {
      name: 'CHIP-8 Emulator',
      link: 'https://github.com/partg952/chip8-emu',
      stack: ['Rust', 'egui'],
      points: [
        'Implemented the complete CHIP-8 instruction set, including CPU, memory, registers, timers, and stack.',
        'Handled instruction decoding, graphics rendering, and keyboard input.',
        'Structured a modular architecture to support debugging and future extensions.',
      ],
    },
  ],
  skills: [
    { category: 'Languages', items: ['Rust', 'Go', 'C++', 'Python', 'JavaScript', 'Ruby', 'SQL'] },
    { category: 'Frameworks', items: ['React', 'Vue.js', 'Node.js', 'Express', 'Gin'] },
    { category: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
    { category: 'Tools', items: ['Git', 'Docker', 'Linux', 'AWS', 'GitLab CI'] },
  ],
};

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
