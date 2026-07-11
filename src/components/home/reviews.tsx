import { Star } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { REVIEWS } from '@/lib/data'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Ocjena ${rating} od 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < rating
              ? 'size-4 fill-primary text-primary'
              : 'size-4 text-muted-foreground/30'
          }
        />
      ))}
    </div>
  )
}

export function Reviews() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Recenzije"
          title="Šta kažu naši korisnici"
          description="Hiljade opranih automobila i zadovoljnih vozača. Evo šta kažu."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
            >
              <Stars rating={review.rating} />
              <blockquote className="flex-1 text-pretty leading-relaxed text-foreground/90">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <figcaption className="text-sm font-semibold text-muted-foreground">
                — {review.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
