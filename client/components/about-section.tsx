import { SectionHeading } from '@/components/section-heading'
import { overview, timeline } from '@/lib/site-content'

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-28"
    >
      <div>
        <SectionHeading
          eyebrow="About the company"
          title="An automotive and logistics company rooted in Rwanda"
        />
        <div className="mt-8 space-y-5 text-base leading-relaxed text-foreground/80">
          {overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <ol className="self-center border-l-2 border-primary">
        {timeline.map(({ year, text }) => (
          <li key={year} className="relative pb-10 pl-8 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-2 top-1 size-4 rounded-full border-2 border-primary bg-background"
            />
            <p className="font-display text-3xl font-bold">{year}</p>
            <p className="mt-2 text-base leading-relaxed text-foreground/80">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
