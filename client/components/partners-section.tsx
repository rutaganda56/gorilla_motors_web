import Image from 'next/image'
import { partners } from '@/lib/site-content'

function LogoSet({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className="partner-logo-set"
      aria-hidden={duplicate || undefined}
      role={duplicate ? undefined : 'list'}
    >
      {partners.map((partner) => (
        <div
          className="partner-logo relative h-14 w-40 shrink-0 sm:w-48"
          key={partner.name}
          role={duplicate ? undefined : 'listitem'}
          aria-label={duplicate ? undefined : partner.name}
        >
          <Image
            src={partner.logo}
            alt=""
            fill
            sizes="(max-width: 640px) 160px, 192px"
            className="object-contain"
          />
        </div>
      ))}
    </div>
  )
}

export function PartnersSection() {
  return (
    <section
      aria-labelledby="partners-heading"
      className="overflow-hidden bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <p className="mb-3 text-xs font-bold tracking-[0.22em] text-primary uppercase">
            Built on trusted relationships
          </p>
          <h2
            id="partners-heading"
            className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Our valued partners
          </h2>
        </div>

        <div
          className="partner-marquee"
          role="region"
          aria-label="Gorilla Motors partners"
        >
          <div className="partner-marquee-track">
            <LogoSet />
            <LogoSet duplicate />
          </div>
        </div>

        <div className="partner-static-grid" role="list">
          {partners.map((partner) => (
            <div
              className="partner-logo relative h-14 w-40 sm:w-48"
              key={partner.name}
              role="listitem"
              aria-label={partner.name}
            >
              <Image
                src={partner.logo}
                alt=""
                fill
                sizes="(max-width: 640px) 160px, 192px"
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
