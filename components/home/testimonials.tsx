import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { Stars } from '@/components/ninho/stars'
import { getNanny } from '@/lib/data'
import { cn } from '@/lib/utils'

const PICKS = [
  { nannyId: 'camila-duarte', reviewId: 'r2', tone: 'bg-secondary-fixed text-on-secondary-fixed' },
  { nannyId: 'juliana-santos', reviewId: 'r1', tone: 'bg-primary-fixed text-on-primary-fixed' },
]

export function Testimonials() {
  const items = PICKS.flatMap(({ nannyId, reviewId, tone }) => {
    const nanny = getNanny(nannyId)
    const review = nanny?.reviews.find((r) => r.id === reviewId)
    return nanny && review ? [{ nanny, review, tone }] : []
  })

  return (
    <section className="flex flex-col gap-3 pt-2" aria-labelledby="recomendadas-title">
      <div>
        <h2 id="recomendadas-title" className="font-heading text-headline-md text-on-surface">
          Recomendadas para você
        </h2>
        <p className="text-body-sm text-on-surface-variant">Depoimentos reais de mães e pais da sua rede</p>
      </div>
      <div className="grid grid-cols-1 gap-3">
        {items.map(({ nanny, review, tone }) => (
          <Link
            key={nanny.id}
            href={`/baba/${nanny.id}`}
            className="flex flex-col gap-2 rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-3.5 shadow-xs transition-colors hover:border-primary/40"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn('flex size-7 items-center justify-center rounded-full font-heading text-label-sm', tone)}
                >
                  {review.initial}
                </span>
                <div>
                  <p className="font-heading text-label-md leading-none text-on-surface">{review.author}</p>
                  <p className="font-heading text-label-sm font-normal text-on-surface-variant">
                    {review.context.split(' • ')[0]}
                  </p>
                </div>
              </div>
              <Stars rating={review.rating} size={14} />
            </div>
            <p className="text-body-sm text-on-surface-variant italic">&ldquo;{review.text}&rdquo;</p>
            <span className="flex items-center gap-1 pt-1 font-heading text-label-sm text-primary">
              Cuidou com {nanny.name}
              <ChevronRight aria-hidden="true" className="size-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
