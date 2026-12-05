import { SectionHeading } from '@/components/section-heading'
import { projects } from '@/lib/site-content'

export function TrackRecordSection() {
  return (
    <section id="track-record" className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <SectionHeading eyebrow="Track record" title="Key projects" tone="dark" />

        <ul className="mt-14 divide-y divide-background/15 border-y border-background/15">
          {projects.map(({ period, title, detail }) => (
            <li key={title} className="grid gap-3 py-8 md:grid-cols-[12rem_1fr] md:gap-10">
              <p className="font-display text-sm font-semibold tracking-[0.15em] text-highlight uppercase">
                {period}
              </p>
              <div>
                <h3 className="font-display text-xl font-bold md:text-2xl">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-background/75">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
