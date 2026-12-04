'use client'

import { useState } from 'react'
import { BadgeCheck } from 'lucide-react'
import { Stars } from '@/components/ninho/stars'
import type { Nanny } from '@/lib/data'

export function ProfileReviews({ nanny }: { nanny: Nanny }) {
  const [showAll, setShowAll] = useState(false)
  const reviews = showAll ? nanny.reviews : nanny.reviews.slice(0, 1)

  return (
    <section className="mb-10">
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <h2 className="font-heading text-headline-sm text-on-surface">Depoimentos de Famílias</h2>
          <span className="text-body-sm text-outline">({nanny.reviewsCount})</span>
        </div>
        {nanny.reviews.length > 1 && (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="font-heading text-label-md text-primary hover:underline"
          >
            {showAll ? 'Menos' : 'Todas'}
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="flex flex-col gap-3 rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-soft"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-container font-heading font-semibold text-secondary"
                >
                  {review.initial}
                </span>
                <div>
                  <h3 className="font-heading text-headline-sm leading-tight text-on-surface">{review.author}</h3>
                  <p className="text-body-sm text-on-surface-variant">{review.context}</p>
                </div>
              </div>
              <Stars rating={review.rating} className="shrink-0" />
            </div>
            <p className="text-body-md text-on-surface italic">&ldquo;{review.text}&rdquo;</p>
            <div className="flex items-center justify-between border-t border-surface-container-low pt-2 text-body-sm text-outline">
              <span className="flex items-center gap-1">
                <BadgeCheck aria-hidden="true" className="size-4 text-primary" />
                Família Verificada Ninho
              </span>
              <time dateTime={review.date}>{review.dateLabel}</time>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
