import { company } from '@/lib/site-content'

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-background/70 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p className="font-display font-bold tracking-tight text-background uppercase">{company.name}</p>
        <p>© 2026 {company.name}</p>
      </div>
    </footer>
  )
}
