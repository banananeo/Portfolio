export const IDENTITY = {
  name: 'Sabareesh',
  role: 'Full Stack Developer',
  brand: '<S/>',
  year: '2026',
};

export const PROJECTS = [
  {
    id: 'flash',
    name: 'Flash',
    url: 'https://flash1.cc.cd/',
    displayUrl: 'https://flash1.cc.cd/',
    shortHost: 'Live Scores and IPL Auction Website',
    githubUrl: 'https://github.com/banananeo/flash',
    subtitle: 'Live scores & IPL auction',
    // Remove once flash1.cc.cd updates CSP frame-ancestors & removes X-Frame-Options: DENY
    embedBlocked: true,
  },
  {
    id: 'ledger',
    name: 'Ledger',
    url: 'https://ledgers.cc.cd/',
    displayUrl: 'https://ledgers.cc.cd/',
    shortHost: 'SRM Academia wrapper',
    githubUrl: 'https://github.com/banananeo/ledger',
    subtitle: 'SRM Academia wrapper',
  },
];

export const ABOUT = {
  headline: 'Sabareesh',
  role: 'Full Stack Developer',
  tagline: 'I build web apps which interest me.',
  offline: 'Watching Formula 1, Video Games & Badminton',
  languages: [
    { code: 'PY', name: 'Python' },
    { code: 'JV', name: 'Java' },
    { code: 'JS', name: 'JavaScript' },
    { code: 'UI', name: 'HTML / CSS' },
  ],
  frameworks: [
    { code: 'RX', name: 'React', detail: 'Interactive web interfaces' },
    { code: 'SB', name: 'Supabase', detail: 'Database, auth & backend' },
    { code: 'API', name: 'APIs', detail: 'REST & service integration' },
  ],
};

export const CONTACTS = [
  {
    id: 'email',
    tag: 'EMAIL',
    label: 'prosabareesh@gmail.com',
    href: 'mailto:prosabareesh@gmail.com',
    external: false,
  },
  {
    id: 'github',
    tag: 'GITHUB',
    label: 'github.com/banananeo',
    href: 'https://github.com/banananeo',
    external: true,
  },
  {
    id: 'linkedin',
    tag: 'LINKEDIN',
    label: 'linkedin.com/in/sabareesh-chandrasekar',
    href: 'https://www.linkedin.com/in/sabareesh-chandrasekar/',
    external: true,
  },
];
