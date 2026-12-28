import { ExternalLink, Star } from 'lucide-react'
import { GOOGLE_MAPS_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT, REVIEWS } from '@/lib/data'

export function Reviews() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              {GOOGLE_RATING} na Googleu
            </h2>
            <div className="mt-3 flex items-center gap-3 text-muted-foreground">
              <span className="flex gap-0.5" aria-label={`Ocjena ${GOOGLE_RATING} od 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-5 fill-primary text-primary" />
                ))}
              </span>
              {GOOGLE_REVIEW_COUNT} recenzija
            </div>
          </div>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            Sve recenzije na Googleu
            <ExternalLink className="size-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((review) => (
            <figure key={review.name} className="rounded-2xl border border-border bg-card p-6">
              <blockquote className="text-lg font-semibold leading-snug">
                &bdquo;{review.text}&ldquo;
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">{review.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
