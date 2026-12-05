import { SectionHeading } from '@/components/section-heading'
import { businessAreas } from '@/lib/site-content'

export function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
      <SectionHeading eyebrow="Business areas" title="Services" />

      <ul className="mt-14 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {businessAreas.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className="group flex min-h-44 flex-col justify-between gap-10 bg-background p-6 transition-colors hover:bg-foreground hover:text-background"
          >
            <Icon
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-7 text-primary transition-colors group-hover:text-highlight"
            />
            <p className="font-display text-lg leading-snug font-semibold">{label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
