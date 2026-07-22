import { Mail, Clock, MapPin } from 'lucide-react'
import { CONTACT_EMAIL, LOCATION } from '@/lib/site'

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mkoakrby'

export const DISCUSS = [
  {
    title: 'A read on the right approach',
    body: 'For what you’re trying to build or fix, based on the constraints you describe.',
  },
  {
    title: 'The engagement model that fits',
    body: 'Whether fixed-price, hourly, or fractional makes the most sense for your project.',
  },
  {
    title: 'A ballpark timeline and quote',
    body: 'A rough sense of cost and duration before anything is scoped in detail.',
  },
  {
    title: 'A recommended starting service',
    body: 'Which of the seven services to kick off with, and why.',
  },
]

export const CONTACT_INFO = [
  { icon: <Mail size={20} aria-hidden="true" />, label: 'Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: <Clock size={20} aria-hidden="true" />, label: 'Response time', value: 'Within 1 business day' },
  { icon: <MapPin size={20} aria-hidden="true" />, label: 'Location', value: LOCATION },
]

// Options for the "Service you're interested in" field (value is what Formspree receives).
export const SERVICE_OPTIONS = [
  { value: 'genai', label: 'Generative AI Development' },
  { value: 'web-api', label: 'Full-Stack Web & API Development' },
  { value: 'mobile', label: 'Mobile App Development' },
  { value: 'cloud', label: 'Cloud Architecture & Migration' },
  { value: 'legacy', label: 'Legacy Modernisation' },
  { value: 'integration', label: 'Third-Party API Integration' },
  { value: 'fractional', label: 'Fractional Engineering Leadership' },
  { value: 'other', label: 'Not sure / other' },
]
