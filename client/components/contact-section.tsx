import { Globe, Mail, MapPin, Phone } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { company, contact } from '@/lib/site-content'

const linkClassName =
  'underline decoration-primary underline-offset-4 transition-colors hover:text-primary'

const detailRowClassName = 'flex gap-4'
const iconClassName = 'mt-1 size-5 shrink-0 text-primary'

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto grid max-w-7xl gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
      <SectionHeading eyebrow="Contact" title="Get in touch" />

      <ul className="space-y-8 text-lg">
        <li className={detailRowClassName}>
          <MapPin aria-hidden="true" className={iconClassName} />
          <div>
            <p className="text-sm font-semibold tracking-[0.15em] text-muted-foreground uppercase">Address</p>
            <p className="mt-1">{contact.address}</p>
          </div>
        </li>

        <li className={detailRowClassName}>
          <Phone aria-hidden="true" className={iconClassName} />
          <div>
            <p className="text-sm font-semibold tracking-[0.15em] text-muted-foreground uppercase">Phone</p>
            <ul className="mt-1 space-y-1">
              {contact.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/\s/g, '')}`} className={linkClassName}>
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </li>

        <li className={detailRowClassName}>
          <Mail aria-hidden="true" className={iconClassName} />
          <div>
            <p className="text-sm font-semibold tracking-[0.15em] text-muted-foreground uppercase">Email</p>
            <a href={`mailto:${contact.email}`} className={`mt-1 inline-block break-all ${linkClassName}`}>
              {contact.email}
            </a>
          </div>
        </li>

        <li className={detailRowClassName}>
          <Globe aria-hidden="true" className={iconClassName} />
          <div>
            <p className="text-sm font-semibold tracking-[0.15em] text-muted-foreground uppercase">Website</p>
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-1 inline-block ${linkClassName}`}
            >
              {company.websiteLabel}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </li>
      </ul>
    </section>
  )
}
