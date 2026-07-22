import Link from 'next/link'
import Image from 'next/image'
import { Mail, Clock, MapPin } from 'lucide-react'
import { CONTACT_EMAIL, LOCATION, PAGES, SITE_NAME, SITE_TAGLINE } from '@/lib/site'

// Static export: the year is fixed at build time, which is fine because the
// site is rebuilt on every push.
const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="lx-footer">
      <div className="lx-wrap">
        <div className="lx-footer__grid">
          <div className="lx-footer__brand">
            <Link href="/" className="lx-logo">
              <Image src="/icons/lyranova-mark-light.svg" width={34} height={34} alt="" />
              <span>{SITE_NAME}</span>
            </Link>
            <p className="lx-body">
              Independent solution architect and full-stack engineer. 20+ years building production software — available for fixed-price projects, hourly engagements, and fractional technical leadership.
            </p>
          </div>

          <nav className="lx-footer__col" aria-label="Pages">
            <div className="lx-label">Pages</div>
            {PAGES.map(({ path, label }) => (
              <Link key={path} href={path}>{label}</Link>
            ))}
          </nav>

          <div className="lx-footer__col">
            <div className="lx-label">Contact</div>
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <Mail size={16} aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
            <span className="lx-footer__item">
              <Clock size={16} aria-hidden="true" />
              Reply within 1 business day
            </span>
            <span className="lx-footer__item">
              <MapPin size={16} aria-hidden="true" />
              {LOCATION}
            </span>
          </div>
        </div>

        <div className="lx-footer__bottom">
          <span>&copy; {YEAR} {SITE_NAME}</span>
          <span>{SITE_TAGLINE}</span>
        </div>
      </div>
    </footer>
  )
}
