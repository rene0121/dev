// All site copy that repeats across pages lives here, so updating a fact is a one-line change.

export const person = {
  name: 'Rene Hofilena',
  email: 'Hofilena0906@hotmail.com',
  github: 'https://github.com/rene0121',
  linkedin: '', // add the LinkedIn URL here; the link shows up once this is set
  location: 'Based near Seattle, WA',
};

export type Featured = {
  kind: string;
  title: string;
  problem: string;
  built: string;
  tags: string[];
  href?: string; // case study page, relative to the site root
  status?: 'in-progress';
};

export const featured: Featured[] = [
  {
    kind: 'Networking',
    title: 'Ping, rebuilt from raw sockets',
    problem: 'Find out whether a host is reachable, and how fast, using nothing above the IP layer.',
    built: 'A C++ ping that crafts ICMP echo packets by hand, computes checksums, and reports round-trip time and TTL.',
    tags: ['C++', 'Winsock', 'ICMP', 'Raw sockets'],
    href: 'work/ping',
  },
  {
    kind: 'Data and tooling · team of 7',
    title: 'Serialization and asset pipeline',
    problem: 'A custom C++ engine needed one reliable way to save and load level, prop and gameplay data.',
    built: 'The serialization system and asset pipelines the team built every level on. My section of Dr. Silverball.',
    tags: ['C++', 'Custom engine', 'Serialization'],
    href: 'work/serialization',
  },
  {
    kind: 'Public project · in progress',
    title: 'Coming soon',
    problem: 'A new open-source project, built in public with tests and CI.',
    built: 'Code, live demo and write-up will appear here when it ships.',
    tags: ['C++'],
    status: 'in-progress',
  },
];

export const more = [
  { title: 'Object allocator', line: 'Custom memory manager with page lists, guard bytes and corruption checks.', stack: 'C++' },
  { title: 'AI search and planning', line: 'A* pathfinding, a constraint-satisfaction solver and behavior trees.', stack: 'C++' },
  { title: 'Data structures', line: 'AVL tree, open-addressing hash table and Kruskal minimum spanning tree.', stack: 'C++' },
  { title: 'Home price analysis', line: '592 Redfin home sales cleaned, hypothesis-tested and modeled with linear regression (normal equation).', stack: 'Python · pandas · NumPy · SciPy' },
  { title: 'Turret AI and audio', line: 'State-machine targeting and 3D/2D audio integration. My sections of Hull Harvest, team of 16.', stack: 'UE5 · C++ / Blueprint' },
  { title: 'Beat-matching timing', line: 'Input timing and scoring for a rhythm game. My section of Rhythm Mania, team of 5.', stack: 'C++' },
];

export const jobs = [
  {
    role: 'Producer and Software Engineer (contract)',
    org: 'Tactical Affairs · hired on after a 3-month internship',
    when: 'Apr 2026 – present',
    what: 'Lead an 8-person team as producer on an augmented reality training simulator for professional security and military settings.',
  },
  {
    role: 'IT Helpdesk and Front Desk',
    org: 'DigiPen Institute of Technology',
    when: 'May 2024 – present',
    what: 'Account provisioning, hardware setup, troubleshooting and OS reimaging for students and staff. Built an Excel/VBA package-logging tool for the front desk.',
  },
  {
    role: 'Nuclear Electrician’s Mate, EMN2 (Submarines)',
    org: 'U.S. Navy',
    when: '2016 – 2021',
    what: 'Operated and maintained electrical and electronic systems aboard nuclear submarines as a Submarine Qualified sailor. Quality assurance maintenance worker and security detail at Trident Training Facility.',
  },
];

export const skills = [
  { group: 'Languages', items: ['C++', 'C', 'C#', 'Python', 'Java', 'HTML/CSS'] },
  { group: 'Systems and networking', items: ['Socket programming (Winsock)', 'WebSockets', 'Memory management', 'Serialization'] },
  { group: 'Tools', items: ['Git / GitHub', 'Visual Studio', 'Unreal Engine 5', 'Unity', 'Jupyter'] },
  { group: 'Practices', items: ['Team lead / producer', 'Production scheduling', 'AI-assisted development'] },
];
