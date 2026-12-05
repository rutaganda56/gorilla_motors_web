import { Leaf } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { environmentCommitment } from '@/lib/site-content'

export function EnvironmentSection() {
  return (
    <section className="border-y border-border">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-[auto_1fr] md:gap-12 lg:px-8">
        <Leaf aria-hidden="true" strokeWidth={1.5} className="size-12 text-primary" />
        <div>
          <SectionHeading eyebrow="Environmental commitment" title="Responsible operations" />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/80">
            {environmentCommitment}
          </p>
        </div>
      </div>
    </section>
  )
}
