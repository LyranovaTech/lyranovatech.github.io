import { Users, Layers, Zap, Code2, Cloud, RefreshCw, Plug, Smartphone, Award, Globe2, Building2, Briefcase, Megaphone, Landmark, Sparkles } from 'lucide-react'
import { pageMetadata, SITE_NAME, SITE_TAGLINE } from '@/lib/site'
import { CERTIFICATIONS } from '@/app/about/page-content'

// No `title` here: the home page uses the layout's default title.
export const metadata = pageMetadata({
  path: '/',
  description:
    'Independent solution architect and full-stack engineer. 20+ years building production software across .NET, React/Angular, Flutter mobile, AWS/Azure cloud, and generative AI — available for fixed-price projects, hourly engagements, and fractional technical leadership.',
  ogTitle: `${SITE_NAME} — ${SITE_TAGLINE}`,
  ogDescription:
    'Independent solution architect and full-stack engineer. 20+ years across .NET, React/Angular, Flutter mobile, AWS/Azure cloud, and generative AI.',
})

export const ENGAGEMENT_MODELS = ['Fixed-price builds', 'Hourly engagements', 'Fractional technical leadership']

export const CORE_STACK = ['.NET / C#', 'React', 'Angular', 'Flutter', 'AWS', 'Azure', 'Terraform', 'LLMs & RAG']

export const PAIN_POINTS = [
  {
    icon: <Users size={22} />,
    title: 'Need senior help, not agency overhead?',
    body: 'You want an experienced architect and engineer directly on the work — not a project manager, not a junior handed the ticket, not a markup on every hour.',
  },
  {
    icon: <Layers size={22} />,
    title: 'Stuck with a legacy system nobody wants to touch?',
    body: 'I design pragmatic, incremental modernisation paths — decomposing monoliths and untangling tech debt without a risky big-bang rewrite.',
  },
  {
    icon: <Zap size={22} />,
    title: 'Need to ship without a full-time hire?',
    body: 'Fixed-price builds, hourly engagements, or a fractional technical lead — scoped to what the project actually needs, nothing more.',
  },
]

// `id` matches the anchor on the services page (/services/#svc-<id>).
export const SERVICES = [
  {
    icon: <Sparkles size={22} />,
    id: 'genai',
    title: 'Generative AI Development',
    outcome: 'LLM integration, RAG, agentic tool-use systems, and custom MCP servers — production AI features, not just a demo.',
  },
  {
    icon: <Code2 size={22} />,
    id: 'web',
    title: 'Full-Stack Web & API Development',
    outcome: '.NET Core, C#, React, Angular, and Entity Framework Core — backend, frontend, and everything in between, owned end to end.',
  },
  {
    icon: <Cloud size={22} />,
    id: 'cloud',
    title: 'Cloud Architecture & Migration',
    outcome: 'AWS and Azure architecture design, migration planning and execution, and IaC with Terraform or CDK. Cost and security reviewed.',
  },
  {
    icon: <RefreshCw size={22} />,
    id: 'legacy',
    title: 'Legacy Modernisation',
    outcome: 'Monolith-to-microservices decomposition using domain-driven design and CQRS — incremental migration, no big-bang rewrite.',
  },
  {
    icon: <Plug size={22} />,
    id: 'api',
    title: 'Third-Party API Integration',
    outcome: 'OAuth2 authentication, secure token handling, and reliable integration with payment, marketing, and ad platform APIs.',
  },
  {
    icon: <Users size={22} />,
    id: 'lead',
    title: 'Fractional Engineering Leadership',
    outcome: 'Team setup, agile process, code quality standards, mentoring, and a senior sounding board — without a full-time hire.',
  },
  {
    icon: <Smartphone size={22} />,
    id: 'mobile',
    title: 'Mobile App Development',
    outcome: 'Flutter apps for iOS and Android from a single codebase — state management with GetX or Riverpod, wired to your existing backend.',
  },
]

// "At a glance" panel in the hero. Counts come from the lists they describe,
// so they stay right when a service or certification is added or removed.
export const STATS = [
  { value: '20', suffix: '+', label: 'Years in production' },
  { value: String(SERVICES.length), label: 'Services, one engineer' },
  { value: String(CERTIFICATIONS.length), label: 'Certifications' },
  { value: '1', suffix: ' day', label: 'Reply time' },
]

// Number of services in words, for running copy ("which of the seven services").
const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
export const SERVICE_COUNT_WORD = NUMBER_WORDS[SERVICES.length] ?? String(SERVICES.length)

export const WHY_ME = [
  {
    icon: <Award size={22} />,
    title: '20+ Years, Hands-On',
    body: 'Production software across fintech, adtech, and HR/payroll platforms — from global technology firms through to leading engineering at fast-moving businesses.',
  },
  {
    icon: <Globe2 size={22} />,
    title: 'Led Distributed Teams',
    body: "As a Technical Engineering Manager I've led a team of 7 onshore and offshore engineers — I know how to scope work that a distributed team can actually deliver.",
  },
  {
    icon: <Layers size={22} />,
    title: 'Full-Stack Range',
    body: 'Backend, frontend, mobile, and cloud in one person — .NET/C#, React/Angular, Flutter, and AWS/Azure. Fewer handoffs, faster delivery.',
  },
]

export const INDUSTRIES = [
  {
    icon: <Building2 size={20} />,
    title: 'Enterprise Software',
    body: 'Built scalable service platforms and foundations with C#, ASP.NET, LINQ, and WCF.',
  },
  {
    icon: <Briefcase size={20} />,
    title: 'HR & Payroll',
    body: 'Revamped payroll integrations with domain-driven design and led a legacy MVC-to-React/Redux migration.',
  },
  {
    icon: <Megaphone size={20} />,
    title: 'AdTech & Marketing',
    body: 'Integrated Facebook Marketing and Google Ads APIs via OAuth2, decomposing a monolith into CQRS-based services.',
  },
  {
    icon: <Landmark size={20} />,
    title: 'FinTech & Asset Management',
    body: 'Leading distributed engineering teams building asset management software end to end.',
  },
]
