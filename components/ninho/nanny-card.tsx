import Image from 'next/image'
import Link from 'next/link'
import { BadgeCheck, CircleCheck, HandHeart, Star } from 'lucide-react'
import { formatKm, formatPrice, type Nanny } from '@/lib/data'
import { FavoriteButton } from './favorite-button'
import { SpecialtyIcon } from './specialty-icon'

export function NannyCard({ nanny }: { nanny: Nanny }) {
  const medical = nanny.specialties.find((s) => s.icon === 'medical')

  return (
    <article className="rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-soft transition-colors hover:border-primary/40">
      <div className="flex items-start gap-3.5">
        <div className="relative shrink-0">
          <Image
            src={nanny.photo || '/placeholder.svg'}
            alt={nanny.photoAlt}
            width={64}
            height={64}
            className="size-16 rounded-xl border border-outline-variant/40 object-cover ring-2 ring-surface-container-lowest"
          />
          <span className="absolute -right-1 -bottom-1 rounded-full bg-surface-container-lowest p-0.5 shadow-xs">
            <CircleCheck aria-label="Perfil verificado" className="size-4 fill-primary text-surface-container-lowest" />
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate font-heading text-headline-sm text-on-surface">
              {nanny.name}, <span className="font-normal text-on-surface-variant">{nanny.age}</span>
            </h3>
            <p className="shrink-0 text-right">
              <span className="font-heading text-headline-sm font-semibold text-primary">{formatPrice(nanny.rate)}</span>
              <span className="font-heading text-label-sm text-on-surface-variant">/hora</span>
            </p>
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 font-heading text-label-sm text-on-surface-variant">
            <Star aria-hidden="true" className="size-3.5 fill-tertiary text-tertiary" />
            <span className="font-semibold text-on-surface">{nanny.rating.toFixed(1)}</span>
            <span>({nanny.reviewsCount} avaliações)</span>
            <span className="text-outline-variant" aria-hidden="true">
              •
            </span>
            <span>
              {nanny.neighborhood} ({formatKm(nanny.distanceKm)})
            </span>
          </div>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            {nanny.experienceYears} anos de experiência • {nanny.headline}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-surface-container pt-2.5">
        {nanny.badges.includes('identidade') && (
          <span className="inline-flex items-center gap-1 rounded-full bg-primary-fixed px-2.5 py-0.5 font-heading text-label-sm text-on-primary-fixed-variant">
            <BadgeCheck aria-hidden="true" className="size-3.5" />
            Identidade Verificada
          </span>
        )}
        {nanny.badges.includes('referencias') && !medical ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-tertiary-fixed px-2.5 py-0.5 font-heading text-label-sm text-tertiary">
            <HandHeart aria-hidden="true" className="size-3.5" />
            Referências Auditadas
          </span>
        ) : null}
        {medical && (
          <span className="inline-flex items-center gap-1 rounded-full bg-surface-container px-2.5 py-0.5 font-heading text-label-sm text-on-surface-variant">
            <SpecialtyIcon icon="medical" tone="outline" className="size-3.5 text-on-surface-variant" />
            Primeiros Socorros
          </span>
        )}
        {nanny.availableToday && (
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary-container/60 px-2.5 py-0.5 font-heading text-label-sm text-secondary">
            Disponível hoje
          </span>
        )}
      </div>

      <div className="mt-3.5 flex items-center gap-2">
        <Link
          href={`/baba/${nanny.id}`}
          className="flex h-11 flex-1 items-center justify-center rounded-xl bg-primary px-4 font-heading text-label-md text-on-primary shadow-xs transition-all duration-150 hover:bg-primary-container active:scale-95"
        >
          Ver perfil
        </Link>
        <FavoriteButton nannyId={nanny.id} name={nanny.firstName} />
      </div>
    </article>
  )
}
