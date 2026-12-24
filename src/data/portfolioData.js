export const portfolioData = {
  profile: {
    name: 'Yosef Addisu',
    handle: 'Josi777',
    terminalUser: 'yosef',
    terminalHost: 'josi777.dev',
    role: 'Full-Stack PHP Developer & Certified Cybersecurity Trainer',
    tagline:
      'I architect resilient PHP & React applications and train teams to defend against real-world threats.',
    availability: 'AVAILABLE FOR FREELANCE & TRAINING',
    location: 'Ethiopia (Remote Worldwide)',
    githubUsername: 'Josi777',
    githubUrl: 'https://github.com/Josi777',
    email: 'yosefaddisu777@gmail.com',
    linkedinUrl: 'https://linkedin.com/in/yosef-addisu', // Swap with your LinkedIn
    telegramHandle: '@Josi777', // Optional: swap or remove
  },

  about: {
    summary: [
      'I am a Full-Stack PHP Developer and Certified Cybersecurity Trainer who bridges the gap between rapid product delivery and hardened application security.',
      'Whether building custom enterprise platforms in PHP/Laravel + React or leading hands-on cybersecurity workshops, my focus is clean architecture, zero-trust thinking, and measurable business outcomes for freelance clients.',
    ],
    highlights: [
      { label: 'Core Stack', value: 'PHP 8+ / Laravel / React' },
      { label: 'Security', value: 'OWASP / AppSec / Pentesting' },
      { label: 'Training', value: 'Certified Instructor (EDU)' },
      { label: 'Engagement', value: 'Freelance & Consulting' },
    ],
  },

  certifications: [
    {
      id: 'edu-cyber-trainer',
      title: 'Certified Cybersecurity Trainer',
      issuer: 'Ethiopian Defence University',
      date: '2026',
      status: 'VERIFIED_CREDENTIAL',
      score: '3.54 GPA — Computer Engineering',
      description:
        'Official certification in cybersecurity instruction, defensive operations, network & web application security, and hands-on lab facilitation.',
      // To display your uploaded certificate:
      // 1. Place your file in public/certificates/edu-certificate.pdf (or .png/.jpg)
      // 2. Update certificateUrl below to '/certificates/edu-certificate.png'
      certificateUrl: '',
      certificatePlaceholderNote:
        'Upload your Ethiopian Defence University certificate to public/certificates/ and set certificateUrl in src/data/portfolioData.js',
    },
  ],

  services: [
    {
      cmd: './deploy-app.sh',
      title: 'Full-Stack PHP & React Development',
      description:
        'End-to-end custom web applications, REST APIs, SaaS dashboards, and payment-integrated platforms built with security from line one.',
    },
    {
      cmd: './audit-target.sh',
      title: 'Web App Security Audits & Hardening',
      description:
        'OWASP Top 10 assessments, PHP codebase security reviews, auth/RBAC hardening, and remediation guidance before you launch.',
    },
    {
      cmd: './train-team.sh',
      title: 'Cybersecurity Training & Workshops',
      description:
        'Practical, lab-driven cybersecurity training for developer teams, universities, and organizations.',
    },
  ],

  projects: [
    {
      id: 'secure-php-portal',
      title: 'Zero-Trust Enterprise Client Portal',
      category: 'Full-Stack PHP',
      featured: true,
      description:
        'Multi-tenant client & billing portal built with PHP 8, Laravel, and React featuring strict RBAC, 2FA, encrypted document vaults, and audit logging.',
      tech: ['PHP 8.3', 'Laravel', 'React', 'MySQL', 'JWT / 2FA'],
      githubUrl: 'https://github.com/Josi777',
      liveUrl: '',
    },
    {
      id: 'cyber-lab-platform',
      title: 'Interactive Cybersecurity Training Lab',
      category: 'Cybersecurity',
      featured: true,
      description:
        'Hands-on training environment for teaching SQLi, XSS, CSRF, and secure PHP remediation patterns to developers and students.',
      tech: ['PHP', 'Docker', 'React', 'OWASP', 'Linux'],
      githubUrl: 'https://github.com/Josi777',
      liveUrl: '',
    },
    {
      id: 'recon-cli-suite',
      title: 'Automated Web Recon & Header Auditor',
      category: 'Security Tools',
      featured: false,
      description:
        'Lightweight CLI utility for checking security headers, TLS posture, exposed endpoints, and common misconfigurations during freelance audits.',
      tech: ['PHP CLI', 'cURL', 'Bash', 'JSON Reports'],
      githubUrl: 'https://github.com/Josi777',
      liveUrl: '',
    },
    {
      id: 'api-gateway-starter',
      title: 'Hardened PHP REST API Boilerplate',
      category: 'Full-Stack PHP',
      featured: false,
      description:
        'Production-ready PHP API starter with rate limiting, strict input validation, CORS policy, and structured error handling.',
      tech: ['PHP 8', 'REST API', 'SQLite/MySQL', 'Composer'],
      githubUrl: 'https://github.com/Josi777',
      liveUrl: '',
    },
  ],

  experience: [
    {
      period: '2023 — Present',
      role: 'Freelance Full-Stack PHP Developer & Security Consultant',
      organization: 'Independent / Remote Clients',
      type: 'FREELANCE',
      points: [
        'Architected and delivered full-stack PHP + React web applications, APIs, and admin dashboards for clients.',
        'Conducted application security reviews, fixed injection/auth vulnerabilities, and hardened production servers.',
        'Integrated secure payment flows, role-based access control, and automated deployment pipelines.',
      ],
    },
    {
      period: '2026',
      role: 'Cybersecurity Certified Trainer',
      organization: 'Ethiopian Defence University (Certification)',
      type: 'TRAINING',
      points: [
        'Certified in delivering structured cybersecurity curricula, threat modeling, and defensive security labs.',
        'Trained learners and technical teams on OWASP Top 10, secure coding in PHP, and incident readiness.',
        'Designed practical capture-the-flag (CTF) and vulnerability remediation exercises.',
      ],
    },
    {
      period: '2021 — 2023',
      role: 'Full-Stack Web Developer',
      organization: 'Software & Web Solutions',
      type: 'ENGINEERING',
      points: [
        'Built responsive frontend interfaces in React and robust backend services in PHP and MySQL.',
        'Optimized database queries, API response times, and authentication workflows.',
      ],
    },
  ],

  skills: [
    {
      group: 'Backend & PHP',
      icon: 'server',
      items: ['PHP 8.x', 'Laravel', 'RESTful APIs', 'MySQL / PostgreSQL', 'Composer', 'Auth & RBAC'],
    },
    {
      group: 'Frontend & UI',
      icon: 'code',
      items: ['React', 'JavaScript (ES6+)', 'Vite', 'HTML5 / CSS3', 'Responsive UI', 'SPA Architecture'],
    },
    {
      group: 'Cybersecurity & Training',
      icon: 'shield',
      items: [
        'OWASP Top 10',
        'Web App Pentesting',
        'Secure Code Review',
        'Cybersecurity Instruction',
        'Network Security',
        'Threat Modeling',
      ],
    },
    {
      group: 'DevOps & CLI',
      icon: 'terminal',
      items: ['Linux / Bash', 'Git & GitHub', 'Docker', 'Nginx / Apache', 'TLS / SSL', 'CI/CD'],
    },
  ],
};
