export const siteContent = {
  person: {
    name: 'Sushrutha Nayak',
    handle: 'Sushrutha05',
    role: 'Software Engineer',
    education: 'B.E. Computer Science · MITE · Class of 2027',
    cgpa: '9.17 CGPA',
    status: 'Open to SDE internships & 2027 roles',
    location: 'Udupi, Karnataka',
    avatar: '/avatar.webp',
    summary:
      'Computer Science undergraduate focused on C/C++, static analysis, and backend systems. Building differential security analysis for evolving Java codebases and shipping production web tools.',
    resumeUrl: '/Sushrutha-Resume.pdf',
    email: 'sushruthavn@gmail.com',
    github: 'https://github.com/Sushrutha05',
    linkedin: 'https://linkedin.com/in/sushruthanayak',
    buymeacoffee: 'https://buymeacoffee.com/sushrutha',
    interests:
      'Bansuri (Indian flute) · Rubik’s cubes · Chess · Collecting postal stamps',
  },

  nav: [
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'work', label: 'Projects', href: '#work' },
    { id: 'recognition', label: 'Recognition', href: '#recognition' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],

  experience: {
    title: 'Experience',
    items: [
      {
        period: 'Jun — Sep 2026',
        role: 'Backend Integration Engineer',
        org: 'LazyStudents',
        bullets: [
          'Built and integrated production developer tools: Lazy JSON Studio, Lazy SQL Studio, Webhook Tester, and Lazy Workflow.',
          'Implemented AI-powered text extraction for Lazy Scanner alongside validation and cross-platform integration.',
          'Resolved navigation, validation, editor, and responsive-layout bugs across tools using YouTrack and Git.',
        ],
        stack: ['React', 'TypeScript', 'Docker', 'SQL', 'LLM APIs'],
      },
      {
        period: 'Feb — Mar 2026',
        role: 'Sole Web Developer',
        org: 'MITE Blogs',
        bullets: [
          'Built and deployed the college’s official student blogging platform end to end, from initial commit to production.',
          'Integrated Supabase for authentication and data, plus Gmail SMTP for account confirmation and password resets, hosted on Vercel.',
          'Reached 400+ student visits, 17+ verified users, and 5+ published posts in the initial rollout.',
        ],
        stack: ['React', 'Vite', 'Supabase', 'Vercel', 'Gmail SMTP'],
      },
      {
        period: 'Sep — Dec 2025',
        role: 'Software Development Intern',
        org: 'Manipal Technologies Limited',
        bullets: [
          'Built an internal document management system tracking uploads, user activity, and timestamps.',
          'Implemented role-based access control and designed the relational schema for document metadata and role mapping.',
          'Worked directly with the IT department from requirements through to a working production tool.',
        ],
        stack: ['React', 'Node.js', 'Express', 'MariaDB', 'JWT'],
      },
    ],
  },

  work: {
    title: 'Selected Projects',
    featured: {
      num: '01',
      title: 'Temporal Reachability Analysis',
      kind: 'Research · Team of 4',
      year: '2026 —',
      summary:
        'Static-analysis framework performing differential analysis across Java codebase versions to detect security risk introduced by code changes.',
      details: [
        'Builds call-graph and control-flow models to identify modified functions, structural changes, and guard weakening on new execution paths.',
        'Applies a reachability-based metric to quantify attack-surface expansion and rank the riskiest paths from entry points to sensitive operations.',
      ],
      pipeline: ['Java v1 / v2 AST', 'Call & CFG Diff', 'Guard Weakening', 'Reachability Risk Rank'],
      stack: ['Java', 'Python', 'AST Analysis', 'Call Graphs', 'NetworkX'],
      source: null,
      statusNote: 'In progress — architecture & walkthrough available on request',
    },
    projects: [
      {
        num: '02',
        title: 'ML-C Library',
        kind: 'Systems · Solo',
        year: '2025 —',
        summary:
          'Linear and logistic regression implemented from scratch in pure C99 with zero external math dependencies.',
        details: [
          'Batch gradient descent with adaptive early stopping and hand-written row-major vector and matrix math.',
          'Custom CSV loader and a unified ml_train / ml_predict interface using explicit memory ownership.',
        ],
        code: `// linear_reg.c — batch gradient descent step
double y_pred = model->bias;
for (size_t j = 0; j < n_feat; j++)
    y_pred += model->weights[j] * x[i * n_feat + j];
double err = y_pred - y[i];
dw[j] += err * x[i * n_feat + j];`,
        stack: ['C99', 'Gradient Descent', 'Memory Management'],
        source: 'https://github.com/Sushrutha05/ML-C-Library',
      },
      {
        num: '03',
        title: 'NaadSwar',
        kind: 'Mobile · Solo',
        year: '2025 — 26',
        summary:
          'Real-time microphone pitch detection tailored to Indian classical music, displaying swaras instead of Western chromatic notes.',
        details: [
          'Maps live microphone frequency across three saptaks using frequency ratios relative to a configurable root Sa.',
          'Includes live frequency, swara, and loudness views with tunable base Sa, input gain, and buffer size.',
        ],
        specs: [
          { k: 'Input', v: 'Live microphone PCM stream' },
          { k: 'Scale', v: 'Swaras across 3 saptaks (configurable Sa)' },
          { k: 'Controls', v: 'Base frequency, input gain, buffer size' },
        ],
        stack: ['Flutter', 'Dart', 'Audio Processing'],
        source: 'https://github.com/Sushrutha05/NaadSwar',
      },
      {
        num: '04',
        title: 'HomeCloud',
        kind: 'Infrastructure · Solo',
        year: '2026',
        summary:
          'Retired Lenovo G50 laptop repurposed into a 24/7 headless Ubuntu server for local NAS storage and container hosting.',
        details: [
          'Configured systemd lid-switch inhibition for continuous closed-lid operation with an ~800 GB Samba share.',
          'Secured remote access via Tailscale with zero port forwarding alongside Docker and a C++20 CloudPC CLI.',
        ],
        specs: [
          { k: 'Host', v: 'Lenovo G50 · Headless Ubuntu Server' },
          { k: 'Storage', v: '~800 GB Samba share (/srv/nas)' },
          { k: 'Access', v: 'Tailscale mesh · Docker · C++20 CloudPC' },
        ],
        stack: ['Ubuntu Server', 'Samba', 'Tailscale', 'Docker', 'C++20'],
        source: null,
        statusNote: 'Private homelab infrastructure',
      },
      {
        num: '05',
        title: 'FinTrix',
        kind: 'Mobile · Team of 2',
        year: '2025 — 26',
        summary:
          'Personal finance mobile application for tracking expenses, budgets, and savings.',
        details: [
          'Built in Flutter backed by Supabase; owned UI improvements, feature integration, and layout/data-handling debugging.',
          'Developed and presented at the Smart India Hackathon (SIH) internal evaluation.',
        ],
        specs: [
          { k: 'Client', v: 'Flutter & Dart' },
          { k: 'Backend', v: 'Supabase auth & database' },
          { k: 'Milestone', v: 'Smart India Hackathon 2025 presentation' },
        ],
        stack: ['Flutter', 'Dart', 'Supabase'],
        source: null,
        statusNote: 'Team repository',
      },
    ],
    moreTitle: 'More Repositories on GitHub',
    moreRepos: [
      {
        name: 'TabKeep',
        url: 'https://github.com/Sushrutha05/TabKeep',
        tech: 'JS · Manifest V3',
        note: 'Browser extension to save and restore tab sessions locally.',
      },
      {
        name: 'LeetGit-Bot',
        url: 'https://github.com/Sushrutha05/LeetGit-Bot',
        tech: 'Python · discord.py',
        note: 'Discord bot tracking LeetCode submissions and GitHub commits.',
      },
      {
        name: 'FingerSense',
        url: 'https://github.com/Sushrutha05/FingerSense',
        tech: 'Python · OpenCV',
        note: 'Real-time gesture-censoring webcam filter with MediaPipe.',
      },
      {
        name: 'Book-Search',
        url: 'https://github.com/Sushrutha05/Book-Search',
        tech: 'C++ · STL',
        note: 'CLI catalog and search tool backed by an inverted index.',
      },
      {
        name: 'Timer',
        url: 'https://github.com/Sushrutha05/Timer',
        tech: 'C · POSIX',
        note: 'High-resolution monotonic timing helpers for C benchmarks.',
      },
      {
        name: 'ESP32 MP3 Player',
        url: 'https://github.com/Sushrutha05/ESP32-Audio-Player',
        tech: 'C++ · ESP32 · I2S',
        note: 'Hardware MP3 audio player streaming PCM over I2S.',
      },
    ],
  },

  recognition: {
    title: 'Recognition & Credentials',
    items: [
      {
        year: '2024',
        badge: '1ST',
        title: 'Blind Coding — Shree Devi’s Tech Fest',
        note: 'Solved C problems with the monitor off; correct output on the first run.',
      },
      {
        year: '2026',
        badge: '1ST',
        title: 'TCS TechBytes — Mangalore Regional',
        note: 'Won at Sahyadri College; 4th at State Finals, GAT Bangalore.',
      },
      {
        year: '2025',
        badge: 'CERT',
        title: 'ISC2 Certified in Cybersecurity (CC)',
        note: 'Also completed Docker: A Project-Based Approach to Learning (Udemy, 2026).',
      },
      {
        year: '2025',
        badge: 'LEAD',
        title: 'Organiser — Hack n Seek',
        note: 'Co-ran a two-round technical event for ~50 teams; helped design first-round DSA problems.',
      },
      {
        year: '2025',
        badge: 'SIH',
        title: 'Smart India Hackathon',
        note: 'Developed and presented FinTrix.',
      },
      {
        year: '2026',
        badge: '24H',
        title: 'Fusion X Hackathon',
        note: 'Collaborated in a 24-hour hackathon to build a technical solution.',
      },
    ],
  },

  skills: {
    title: 'Technical Stack',
    groups: [
      {
        label: 'Languages',
        items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'Dart', 'SQL'],
      },
      {
        label: 'Web & Backend',
        items: ['React', 'Node.js', 'Express', 'PostgreSQL', 'MariaDB', 'MongoDB', 'Supabase'],
      },
      {
        label: 'Systems & Tools',
        items: ['Linux', 'Git', 'Docker', 'Tailscale', 'Vercel', 'Postman', 'Flutter'],
      },
    ],
  },

  contact: {
    title: 'Contact',
    email: 'sushruthavn@gmail.com',
    links: [
      { label: 'Résumé (PDF)', href: '/Sushrutha-Resume.pdf', external: true },
      { label: 'GitHub', href: 'https://github.com/Sushrutha05', external: true },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/sushruthanayak', external: true },
      { label: 'Buy Me a Coffee', href: 'https://buymeacoffee.com/sushrutha', external: true },
    ],
  },
};

export default siteContent;
