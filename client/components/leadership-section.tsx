import { SectionHeading } from '@/components/section-heading'
import { leadership, managementTeams, ownership } from '@/lib/site-content'

const shareSegmentClasses = ['bg-primary', 'bg-foreground', 'bg-foreground/60', 'bg-foreground/30']

export function LeadershipSection() {
  const shareSummary = ownership
    .map((owner) => `${owner.name} ${owner.share} percent`)
    .join(', ')

  return (
    <section id="leadership" className="mx-auto grid max-w-7xl gap-16 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
      <div>
        <SectionHeading eyebrow="Leadership" title="The people behind the company" />
        <dl className="mt-12 space-y-8">
          {leadership.map(({ role, name }) => (
            <div key={role} className="border-t border-border pt-6">
              <dt className="text-sm font-semibold tracking-[0.15em] text-primary uppercase">{role}</dt>
              <dd className="font-display mt-2 text-2xl font-bold">{name}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-base leading-relaxed text-foreground/80">{managementTeams}</p>
      </div>

      <div>
        <SectionHeading eyebrow="Ownership" title="Shareholding" />
        <div
          role="img"
          aria-label={shareSummary}
          className="mt-12 flex h-4 overflow-hidden rounded-sm"
        >
          {ownership.map((owner, index) => (
            <span
              key={owner.name}
              style={{ width: `${owner.share}%` }}
              className={shareSegmentClasses[index]}
            />
          ))}
        </div>
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {ownership.map((owner, index) => (
            <li key={owner.name} className="flex items-center justify-between gap-4 py-4">
              <span className="flex items-center gap-3">
                <span aria-hidden="true" className={`size-3 ${shareSegmentClasses[index]}`} />
                {owner.name}
              </span>
              <span className="font-display font-bold tabular-nums">{owner.share}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
