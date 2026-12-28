export function PageHero({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <section className="border-b border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <h1 className="max-w-3xl text-balance text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/70">
          {description}
        </p>
      </div>
    </section>
  )
}
