'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import { NannyCard } from '@/components/ninho/nanny-card'
import { NANNIES } from '@/lib/data'
import { useAppStore } from '@/lib/store'

export function FavoritesList() {
  const { favorites } = useAppStore()
  const list = NANNIES.filter((n) => favorites.includes(n.id))

  if (list.length === 0) {
    return (
      <div className="mt-8 flex flex-col items-center gap-3 rounded-3xl border border-outline-variant/40 bg-surface-container-lowest p-8 text-center shadow-card">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-tertiary-fixed text-tertiary">
          <Heart aria-hidden="true" className="size-7" />
        </span>
        <h2 className="font-heading text-headline-sm text-on-surface">Nenhuma favorita ainda</h2>
        <p className="text-body-sm text-on-surface-variant">
          Toque no coração dos perfis para salvar as profissionais que você gostou.
        </p>
        <Link
          href="/buscar"
          className="mt-1 rounded-xl bg-primary px-5 py-2.5 font-heading text-label-md text-on-primary hover:bg-primary-container"
        >
          Buscar profissionais
        </Link>
      </div>
    )
  }

  return list.map((nanny) => <NannyCard key={nanny.id} nanny={nanny} />)
}
