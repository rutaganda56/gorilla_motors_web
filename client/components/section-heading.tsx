type SectionHeadingProps = {
  eyebrow: string
  title: string
  tone?: 'light' | 'dark'
}

export function SectionHeading({ eyebrow, title, tone = 'light' }: SectionHeadingProps) {
  const isDark = tone === 'dark'

  return (
    <div className="max-w-2xl">
      <p
        className={`text-sm font-semibold tracking-[0.2em] uppercase ${
          isDark ? 'text-highlight' : 'text-primary'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display mt-4 text-3xl font-extrabold tracking-tight text-balance uppercase sm:text-4xl lg:text-5xl ${
          isDark ? 'text-background' : ''
        }`}
      >
        {title}
      </h2>
    </div>
  )
}
