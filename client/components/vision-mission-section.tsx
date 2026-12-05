import { SectionHeading } from '@/components/section-heading'
import { mission, vision } from '@/lib/site-content'

export function VisionMissionSection() {
  return (
    <section id="vision" className="bg-muted">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <SectionHeading eyebrow="Direction" title="Vision and Mission" />

        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight uppercase">Vision</h3>
            <p className="mt-4 text-lg leading-relaxed">{vision.statement}</p>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {vision.values.map((value) => (
                <li key={value} className="flex items-center gap-3 text-base font-medium">
                  <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
                  {value}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-border pt-14 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-20">
            <h3 className="font-display text-2xl font-bold tracking-tight uppercase">Mission</h3>
            <p className="font-display mt-4 text-2xl leading-snug font-semibold text-balance sm:text-3xl">
              {mission}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
