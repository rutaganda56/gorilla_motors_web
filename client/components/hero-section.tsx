import Image from 'next/image'
import { company, overview } from '@/lib/site-content'

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8 lg:py-24">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none">
          <p className="text-sm font-semibold tracking-[0.2em] text-highlight uppercase">
            Est. {company.establishedYear} · {company.location}
          </p>
          <h1 className="font-display mt-6 text-4xl leading-[0.95] font-extrabold tracking-tight text-balance uppercase sm:text-6xl lg:text-7xl">
            Guidance for every mile <span className="text-highlight">of ownership</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-background/80">
            {overview[1]}
          </p>
          <div className="mt-10">
            <a
              href="#services"
              className="inline-flex h-12 items-center justify-center rounded-sm border border-background/30 px-6 text-sm font-semibold transition-colors hover:border-background hover:bg-background/5"
            >
              Explore services
            </a>
          </div>
        </div>

        <div className="group relative isolate aspect-[16/10] overflow-hidden rounded-md border border-background/10 bg-secondary shadow-2xl shadow-black/30">
          <Image
            src="/images/rangeroversv.jpeg"
            alt="A beige Range Rover SUV on a coastal road"
            fill
            priority
            quality={90}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.025]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-primary" />
        </div>
      </div>
    </section>
  )
}
