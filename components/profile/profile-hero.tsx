import Image from 'next/image'
import { CalendarCheck, MapPin, Star } from 'lucide-react'
import { FavoriteButton } from '@/components/ninho/favorite-button'
import { BackButton } from '@/components/ninho/page-header'
import { formatKm, formatPrice, type Nanny } from '@/lib/data'
import { ShareButton } from './share-button'

export function ProfileHero({ nanny }: { nanny: Nanny }) {
  return (
    <section className="mb-8">
      <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-b-[2rem] bg-surface-container shadow-soft">
        <Image src={nanny.photo || '/placeholder.svg'} alt={nanny.photoAlt} fill priority sizes="(max-width: 576px) 100vw, 576px" className="object-cover" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-[max(env(safe-area-inset-top),0.75rem)]">
          <BackButton className="bg-surface-container-lowest/90 shadow-soft backdrop-blur-md" />
          <div className="flex items-center gap-2">
            <ShareButton name={nanny.name} />
            <FavoriteButton nannyId={nanny.id} name={nanny.firstName} variant="floating" />
          </div>
        </div>
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-surface-container-lowest/90 px-3 py-1.5 font-heading text-label-sm text-primary shadow-soft backdrop-blur-md">
          <CalendarCheck aria-hidden="true" className="size-4" />
          {nanny.availabilityLabel}
        </span>
      </div>

      <div className="flex flex-col gap-2 px-5 pt-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <h1 className="font-heading text-headline-lg text-on-surface">{nanny.name}</h1>
              <span className="text-body-md text-on-surface-variant">• {nanny.age} anos</span>
            </div>
            <p className="mt-0.5 flex items-start gap-1 text-body-sm text-on-surface-variant">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>
                {nanny.city} <span className="text-outline">·</span> {nanny.region} ({formatKm(nanny.distanceKm)} de você)
              </span>
            </p>
          </div>
          <p className="shrink-0 text-right">
            <span className="font-heading text-headline-md font-bold text-primary">{formatPrice(nanny.rate)}</span>
            <span className="block font-heading text-label-sm text-on-surface-variant">/hora</span>
          </p>
        </div>
        <div className="inline-flex items-center gap-2 self-start rounded-xl border border-secondary-container bg-secondary-container/40 px-3 py-1.5">
          <Star aria-hidden="true" className="size-4.5 fill-tertiary text-tertiary" />
          <span className="font-heading text-headline-sm font-bold text-secondary">{nanny.rating.toFixed(2)}</span>
          <span className="text-body-sm text-secondary">({nanny.reviewsCount} avaliações de famílias reais)</span>
        </div>
      </div>
    </section>
  )
}
