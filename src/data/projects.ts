export interface Project {
  id: string
  num: string
  name: string
  tags: string[]
  year: string
  accent: string
  gradientFrom: string
  gradientTo: string
  tagline: string
  description: string
  challenge: string
  outcome: string
  stack: string[]
  duration: string
  role: string
  /** Ruta a una captura real del producto (public/). Si se omite, se usa el mockup genérico. */
  image?: string
  /** URL pública del proyecto en vivo. Si se omite, no se muestra el link "Visitar proyecto". */
  url?: string
}

export const projects: Project[] = [
  {
    id: 'healthsync',
    num: '01',
    name: 'HealthSync',
    tags: ['Health', 'Mobile App'],
    year: '2025',
    accent: '#34d399',
    gradientFrom: '#052e16',
    gradientTo: '#0a1a12',
    tagline: 'Connecting patients and providers in real time.',
    description:
      'HealthSync is a patient-facing mobile platform that bridges the communication gap between clinicians and patients. It centralizes health records, appointment scheduling, and real-time vitals tracking into a single, intuitive experience.',
    challenge:
      'The main challenge was designing a HIPAA-compliant data architecture that could handle real-time sync across devices without compromising performance or patient privacy.',
    outcome:
      'Reduced patient no-show rates by 34% and cut administrative workload by 60% in the first 3 months post-launch.',
    stack: ['Vue 3', 'Node.js', 'PostgreSQL', 'AWS', 'HL7 FHIR'],
    duration: '10 weeks',
    role: 'Full Product — Design, Development & Launch',
  },
  {
    id: 'nexusai',
    num: '02',
    name: 'NexusAI',
    tags: ['AI', 'SaaS Platform'],
    year: '2025',
    accent: '#c084fc',
    gradientFrom: '#2e1065',
    gradientTo: '#120d1a',
    tagline: 'Intelligent automation for modern businesses.',
    description:
      'NexusAI is a no-code AI workflow builder that lets businesses automate complex operations using LLM-powered agents. From document processing to customer support, teams build pipelines without writing a single line of code.',
    challenge:
      'Building a visual pipeline editor that abstracts away prompt engineering while still giving power users enough control to fine-tune agent behavior and chain multiple models.',
    outcome:
      'Early customers reported 5× faster workflow setup compared to traditional automation tools, with 90%+ task accuracy out of the box.',
    stack: ['React', 'Python', 'FastAPI', 'OpenAI', 'LangChain', 'Redis'],
    duration: '14 weeks',
    role: 'AI Architecture & Frontend Development',
  },
  {
    id: 'cloudforge',
    num: '03',
    name: 'CloudForge',
    tags: ['Tech', 'Infrastructure'],
    year: '2025',
    accent: '#f59e0b',
    gradientFrom: '#1a1100',
    gradientTo: '#0d0a00',
    tagline: 'Deploy faster. Scale smarter. Break nothing.',
    description:
      'CloudForge is a developer-first infrastructure platform that abstracts cloud complexity into a clean CLI and dashboard. Teams go from code to production in minutes, with built-in CI/CD, auto-scaling, and observability.',
    challenge:
      'Abstracting AWS, GCP, and Azure into a unified deployment layer without locking users into proprietary tooling — and making it genuinely feel effortless for solo developers and enterprise teams alike.',
    outcome:
      'Teams using CloudForge deploy 8× more frequently with zero downtime incidents in the first month. Adopted by 200+ developers in beta.',
    stack: ['TypeScript', 'Go', 'Terraform', 'Docker', 'Kubernetes', 'AWS'],
    duration: '18 weeks',
    role: 'Full Stack — Platform & Developer Experience',
  },
  {
    id: 'meditrack',
    num: '04',
    name: 'MediTrack',
    tags: ['Health', 'Data Analytics'],
    year: '2024',
    accent: '#2dd4bf',
    gradientFrom: '#042f2e',
    gradientTo: '#0a1a18',
    tagline: 'Data-driven decisions for clinical teams.',
    description:
      'MediTrack is an analytics platform built for hospital operations teams. It aggregates EMR data, patient flow metrics, and staff performance into real-time dashboards that surface actionable insights — not just charts.',
    challenge:
      'Handling petabyte-scale EMR data from legacy HL7 v2 systems while delivering sub-second dashboard query times and maintaining strict compliance across jurisdictions.',
    outcome:
      'Helped a regional hospital network reduce ICU overflow events by 22% by predicting patient surge 48 hours in advance.',
    stack: ['Vue 3', 'Python', 'Apache Spark', 'dbt', 'Snowflake', 'GCP'],
    duration: '12 weeks',
    role: 'Data Engineering & Frontend Development',
  },
  {
    id: 'visionbot',
    num: '05',
    name: 'VisionBot',
    tags: ['AI', 'Computer Vision'],
    year: '2024',
    accent: '#a78bfa',
    gradientFrom: '#2d1b69',
    gradientTo: '#120d1a',
    tagline: 'Machines that see. Decisions that scale.',
    description:
      'VisionBot is a computer vision platform that lets manufacturers detect product defects in real time using custom-trained models deployed directly on edge devices — no cloud latency required.',
    challenge:
      'Training accurate defect detection models with small labeled datasets and deploying them on resource-constrained edge hardware with millisecond inference requirements.',
    outcome:
      'Achieved 97.3% defect detection accuracy on a production line, reducing manual QA labor by 75% and catching defects 12× faster than human inspectors.',
    stack: ['Python', 'PyTorch', 'ONNX', 'FastAPI', 'NVIDIA Jetson', 'AWS S3'],
    duration: '16 weeks',
    role: 'ML Engineering & Edge Deployment',
  },
  {
    id: 'devcore',
    num: '06',
    name: 'DevCore',
    tags: ['Tech', 'Developer Tools'],
    year: '2024',
    accent: '#60a5fa',
    gradientFrom: '#172554',
    gradientTo: '#0d0d1a',
    tagline: 'The missing layer in your dev workflow.',
    description:
      'DevCore is a developer productivity suite that centralizes code review, PR management, incident response, and team metrics into a single workspace — built for engineering teams who are tired of context-switching.',
    challenge:
      'Integrating deeply with GitHub, Linear, Slack, and PagerDuty via their APIs while keeping the experience fast, focused, and free of notification overload.',
    outcome:
      'Engineering teams using DevCore reduced mean time to resolve incidents by 41% and cut time spent in PR reviews by 30%.',
    stack: ['Vue 3', 'TypeScript', 'Node.js', 'GraphQL', 'PostgreSQL', 'Redis'],
    duration: '12 weeks',
    role: 'Full Product — Design & Engineering',
  },
  {
    id: 'fluiser',
    num: '07',
    name: 'Fluiser',
    tags: ['Productivity', 'PWA'],
    year: '2025',
    accent: '#818cf8',
    gradientFrom: '#1e1b4b',
    gradientTo: '#0d0d1a',
    tagline: 'Hábitos, foco y metas en un solo lugar.',
    description:
      'Fluiser es nuestro propio producto: una PWA que conecta la construcción de hábitos, sesiones de enfoque tipo pomodoro y el seguimiento de metas en una sola experiencia diaria. En vez de repartir la productividad entre varias apps, cada hábito se vincula a una meta y cada sesión de enfoque alimenta la racha y el mapa de consistencia del usuario.',
    challenge:
      'Diseñar un modelo de datos donde hábitos, sesiones de enfoque y metas estuvieran realmente conectados —no como features aisladas— manteniendo la app instalable, rápida offline y simple de usar a diario.',
    outcome:
      'Producto propio en uso activo diario, con autenticación y base de datos en Supabase, notificaciones push y una experiencia PWA instalable en cualquier dispositivo.',
    stack: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'Supabase', 'GSAP', 'Vite PWA'],
    duration: 'En desarrollo activo',
    role: 'Producto propio — Diseño y desarrollo full stack',
    image: '/projects/fluiser.jpg',
    url: 'https://fluiser.gelesx.com/',
  },
]
