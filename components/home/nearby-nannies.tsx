'use client'

import { useState } from 'react'
import Link from 'next/link'
import { applyFilters, FilterChips } from '@/components/ninho/filter-chips'
import { NannyCard } from '@/components/ninho/nanny-card'
import { CURRENT_USER, NANNIES, type FilterKey } from '@/lib/data'

export function NearbyNannies({ children }: { children?: React.ReactNode }) {
  const [active, setActive] = useState<FilterKey[]>(['hoje'])

  const toggle = (key: FilterKey) =>
    setActive((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))

  const list = applyFilters([...NANNIES].sort((a, b) => a.distanceKm - b.distanceKm), active)

  return (
    <>
      <section className="-mt-1">
        <FilterChips active={active} onToggle={toggle} />
      </section>

      {children}

      <section className="flex flex-col gap-3.5" aria-labelledby="perto-title">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <h2 id="perto-title" className="font-heading text-headline-md text-on-surface">
              Profissionais perto de você
            </h2>
            <p className="text-body-sm text-on-surface-variant">
              Educadoras e babás verificadas em {CURRENT_USER.neighborhood}
            </p>
          </div>
          <Link href="/buscar" className="shrink-0 font-heading text-label-md text-primary hover:underline">
            Ver todas
          </Link>
        </div>

        <div className="flex flex-col gap-3.5" aria-live="polite">
          {list.length > 0 ? (
            list.map((nanny) => <NannyCard key={nanny.id} nanny={nanny} />)
          ) : (
            <div className="rounded-2xl border border-dashed border-outline-variant bg-surface-container-low p-6 text-center">
              <p className="font-heading text-headline-sm text-on-surface">Nenhuma profissional com todos esses filtros</p>
              <p className="mt-1 text-body-sm text-on-surface-variant">Tente remover algum filtro para ver mais opções.</p>
              <button
                type="button"
                onClick={() => setActive([])}
                className="mt-3 font-heading text-label-md text-primary hover:underline"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
