import { Cloud, Code, Globe, Smartphone, Sparkles, Users } from 'lucide-react'

// `summary` is the short version used on the Home page; `description` is used on Services.
export const services = [
  {
    id: 'web',
    icon: Globe,
    title: 'Web Applications',
    summary: 'Modern, responsive, and scalable web applications built with the latest technologies.',
    description: 'Responsive, fast, and maintainable web apps, from marketing sites to complex platforms.',
    points: [
      'Next.js, React, Vue, and Angular front ends',
      'Dashboards, portals, and e-commerce',
      'Performance, SEO, and accessibility built in',
    ],
  },
  {
    id: 'backend',
    icon: Code,
    title: 'Backend & APIs',
    summary: 'Reliable server-side systems and integrations that your product can grow on.',
    description: 'Reliable server-side systems and integrations that your product can grow on.',
    points: [
      'Node.js (Express, NestJS), .NET, Java, Python, PHP',
      'Third-party, payment, and marketplace integrations',
      'Database design and PostgreSQL tuning',
    ],
  },
  {
    id: 'mobile',
    icon: Smartphone,
    title: 'Mobile Apps',
    summary: 'High-performance iOS and Android apps that deliver exceptional user experiences.',
    description: 'High-performance iOS and Android apps that deliver exceptional user experiences.',
    points: [
      'Cross-platform and native app development',
      'App Store and Google Play release support',
      'Push notifications, offline mode, and analytics',
    ],
  },
  {
    id: 'ai',
    icon: Sparkles,
    title: 'AI Solutions',
    summary: 'Practical AI that fits into the product and the workflows you already have.',
    description: 'Practical AI that fits into the product and the workflows you already have.',
    points: [
      'AI assistants and chatbots',
      'LLM integration into existing products',
      'Automation of repetitive business tasks',
    ],
  },
  {
    id: 'cloud',
    icon: Cloud,
    title: 'Cloud & DevOps',
    summary: 'Scalable cloud infrastructure and DevOps pipelines for speed, reliability, and security.',
    description: 'Infrastructure and delivery pipelines for speed, reliability, and security.',
    points: [
      'CI/CD pipelines and automated testing',
      'AWS, Azure, and Google Cloud, with Docker',
      'Monitoring, backups, and security hardening',
    ],
  },
  {
    id: 'teams',
    icon: Users,
    title: 'Dedicated Teams',
    summary: 'Expert teams augmented to your needs. Flexible, transparent, and fully integrated.',
    description: 'A pod of engineers who work as a flexible extension of your own team.',
    points: [
      'Developers, QA, and project support',
      'Regular demos and transparent reporting',
      'Scale the team up or down as work changes',
    ],
  },
]

// Services shown on the Home page, in order.
export const homeServiceIds = ['web', 'mobile', 'cloud', 'teams']

export const engagements = [
  {
    title: 'Fixed-scope project',
    text: 'A clear brief, a fixed price, and a delivery date. Best for products with well-defined requirements.',
    note: 'Estimate after a discovery call',
  },
  {
    title: 'Dedicated team',
    text: 'Engineers who work only on your product, at a monthly rate. Best for long-running roadmaps.',
    note: 'Monthly rate per team member',
    highlight: true,
  },
  {
    title: 'Support & maintenance',
    text: 'Updates, monitoring, and small features after launch, with fast response when something breaks.',
    note: 'Monthly retainer',
  },
]

export const tools = [
  'Next.js', 'React', 'Vue', 'Angular', 'TypeScript', 'Node.js', 'NestJS',
  '.NET', 'Java', 'Python', 'PHP', 'React Native', 'Swift', 'Tailwind CSS', 'WordPress',
  'PostgreSQL', 'MongoDB', 'Firebase', 'AWS', 'Docker',
]

export const faqs = [
  {
    q: 'How do you price projects?',
    a: 'Fixed price for clearly scoped work, and a monthly rate for dedicated teams. We share an estimate after a short discovery call.',
  },
  {
    q: 'How quickly can we start?',
    a: 'Most projects kick off within a couple of weeks of the agreement being signed, depending on team availability.',
  },
  {
    q: 'Who owns the code?',
    a: 'You own the deliverables. The details are written into the project agreement before work begins.',
  },
  {
    q: 'Will you sign an NDA?',
    a: 'Yes. We are happy to sign one before you share details of your project.',
  },
  {
    q: 'What time zone do you work in?',
    a: 'Philippine Standard Time (UTC+8), with overlap hours agreed with your team so meetings and reviews are easy to schedule.',
  },
  {
    q: 'Can you take over an existing codebase?',
    a: 'Yes. We start with a short code review, then fix, extend, or gradually modernize it.',
  },
]
