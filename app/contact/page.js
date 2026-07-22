import ContactPage from './ContactPage'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Contact',
  path: '/contact/',
  description:
    'Get in touch about a project — full-stack web & API development, mobile apps, cloud architecture, legacy modernisation, API integration, or fractional engineering leadership. Send a message, response within one business day.',
  ogDescription: 'Get in touch about a project. Send a message, response within one business day.',
})

export default function Page() {
  return <ContactPage />
}
