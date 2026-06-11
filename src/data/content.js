// Central content file — edit this to make the portfolio yours.

export const profile = {
  name: 'Muhammad Abdullah',
  roles: ['Full-Stack Developer', 'React Engineer', 'UI/UX Enthusiast', 'Problem Solver'],
  tagline:
    'I craft fast, beautiful, and accessible web experiences that turn ideas into products people love.',
  location: 'Pakistan',
  email: 'muhammadabdullah7017014@gmail.com',
  resumeUrl: '#',
  socials: [
    { label: 'GitHub', url: 'https://github.com/ABD-code-lab', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/hafiz-muhammad-abdullah-fullstack/', icon: 'linkedin' },
    { label: 'Email', url: 'mailto:muhammadabdullah7017014@gmail.com', icon: 'mail' },
  ],
}

export const stats = [
  { value: 30, suffix: '+', label: 'Projects Shipped' },
  { value: 3, suffix: '+', label: 'Years Experience' },
  { value: 20, suffix: '+', label: 'Happy Clients' },
  { value: 99, suffix: '%', label: 'Lighthouse Score' },
]

export const skills = [
  { name: 'React / Next.js', level: 95, group: 'Frontend' },
  { name: 'JavaScript (ES6+)', level: 95, group: 'Frontend' },
  { name: 'CSS / Tailwind / Framer Motion', level: 92, group: 'Frontend' },
  { name: 'Django / DRF', level: 85, group: 'Backend' },
  { name: 'SQLite / PostgreSQL', level: 80, group: 'Backend' },
  { name: 'REST APIs', level: 84, group: 'Backend' },
  { name: 'Git / CI-CD / Docker', level: 78, group: 'Tooling' },
]

export const experience = [
  {
    role: 'Python Developer',
    company: 'Enzipe',
    period: 'Feb, 2026 — Present',
    description:
      'Lead the frontend for a SaaS analytics platform. Built a component library, cut bundle size 40%, and shipped a real-time dashboard used by 50k+ users.',
    tags: ['FastAPI', 'Python', 'WebSockets'],
  },
  {
    role: 'Django Developer',
    company: 'Cybex',
    period: 'May, 2025 — March, 2026',
    description:
      'Delivered end-to-end features across the stack for e-commerce clients. Integrated payments, optimized SEO, and improved Core Web Vitals into the green.',
    tags: ['Django', 'PostgreSQL', 'Stripe'],
  },
  {
    role: 'Frontend Developer',
    company: 'Digital Bolt',
    period: 'Sep, 2024 — Feb, 2025',
    description:
      'Designed and built marketing sites and web apps for startups, focusing on motion, performance, and pixel-perfect implementation using Tailwind and React.',
    tags: ['React', 'Tailwind', 'GSAP'],
  },
]

export const projects = [
  {
    title: 'ProCert AI',
    description:
      'Facial Expressions based Screen Tracking Invigilation System',
    tags: ['React', 'Django', 'SQLite'],
    accent: 'linear-gradient(135deg, #7c5cff, #00e0ff)',
    link: '#',
    repo: '',
  },
  {
    title: 'EliteFit',
    description:
      'A smart gym management app made to digitalize all operations of a gym',
    tags: ['Next.js', 'Stripe', 'Tailwind'],
    accent: 'linear-gradient(135deg, #ff4d8d, #ff8a5c)',
    link: '#',
    repo: 'https://github.com/ABD-code-lab/EliteFit-Gym-Website',
  },
  {
    title: 'Institute of Dynamic Learning',
    description:
      'Complete Solution to School Management handling the whole school works digital',
    tags: ['React', 'Socket.io', 'Node'],
    accent: 'linear-gradient(135deg, #00e0ff, #29ffc6)',
    link: '#',
    repo: 'https://github.com/ABD-code-lab/Institute_of_dynamic_learning',
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]
