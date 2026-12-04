'use client'

import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { applyFilters, FilterChips } from '@/components/ninho/filter-chips'
import { NannyCard } from '@/components/ninho/nanny-card'
import { PageHeader } from '@/components/ninho/page-header'
import { SearchField } from '@/components/ninho/search-field'
import { NANNIES, type FilterKey } from '@/lib/data'
import { cn } from '@/lib/utils'

const SORTS = [
  { key: 'distancia', label: 'Mais próximas' },
  { key: 'avaliacao', label: 'Melhor avaliadas' },
  { key: 'preco', label: 'Menor preço' },
  { key: 'experiencia', label: 'Mais experientes' },
] as const

type SortKey = (typeof SORTS)[number]['key']

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export function SearchResults({ initialQuery, initialShowSort }: { initialQuery: string; initialShowSort: boolean }) {
  const [query, setQuery] = useState(initialQuery)
  const [active, setActive] = useState<FilterKey[]>([])
  const [sort, setSort] = useState<SortKey>('distancia')
  const [showSort, setShowSort] = useState(initialShowSort)
  const [maxRate, setMaxRate] = useState(60)

  const results = useMemo(() => {
    const q = normalize(query.trim().replace(/,?\s*sp$/i, ''))
    const matched = NANNIES.filter((n) => {
      if (n.rate > maxRate) return false
      if (!q) return true
      const haystack = normalize(
        [n.name, n.neighborhood, n.region, n.city, n.headline, ...n.specialties.map((s) => s.label)].join(' '),
      )
      return q.split(/\s+/).every((term) => haystack.includes(term))
    })
    const sorted = [...matched].sort((a, b) => {
      if (sort === 'avaliacao') return b.rating - a.rating
      if (sort === 'preco') return a.rate - b.rate
      if (sort === 'experiencia') return b.experienceYears - a.experienceYears
      return a.distanceKm - b.distanceKm
    })
    return applyFilters(sorted, active)
  }, [query, active, sort, maxRate])

  const toggle = (key: FilterKey) =>
    setActive((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))

  return (
    <>
      <PageHeader title="Buscar" subtitle="Babás e educadoras verificadas" />
      <main className="flex flex-1 flex-col gap-4 px-5 pt-1">
        <form role="search" onSubmit={(e) => e.preventDefault()}>
          <SearchField
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Bairro, nome ou especialidade"
            leading={<Search aria-hidden="true" className="size-5 text-outline" />}
            trailing={
              <div className="flex items-center gap-1">
                {query && (
                  <button
                    type="button"
                    aria-label="Limpar busca"
                    onClick={() => setQuery('')}
                    className="rounded-lg p-1 text-outline hover:bg-surface-container"
                  >
                    <X aria-hidden="true" className="size-4" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Ordenar e filtrar por preço"
                  aria-expanded={showSort}
                  aria-controls="painel-ordenacao"
                  onClick={() => setShowSort((v) => !v)}
                  className={cn(
                    'rounded-lg p-1 text-primary transition-colors hover:bg-surface-container',
                    showSort && 'bg-primary-fixed',
                  )}
                >
                  <SlidersHorizontal aria-hidden="true" className="size-5" />
                </button>
              </div>
            }
          />
        </form>

        {showSort && (
          <section
            id="painel-ordenacao"
            className="flex flex-col gap-4 rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-4 shadow-card"
          >
            <fieldset>
              <legend className="mb-2 font-heading text-label-md text-on-surface">Ordenar por</legend>
              <div className="flex flex-wrap gap-2">
                {SORTS.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    aria-pressed={sort === s.key}
                    onClick={() => setSort(s.key)}
                    className={cn(
                      'rounded-full px-3 py-1.5 font-heading text-label-sm transition-colors',
                      sort === s.key
                        ? 'bg-secondary-container text-secondary'
                        : 'border border-outline-variant/60 text-on-surface-variant hover:border-primary/50',
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="preco-max" className="flex items-center justify-between font-heading text-label-md text-on-surface">
                Valor máximo por hora
                <span className="text-primary">R$ {maxRate}</span>
              </label>
              <input
                id="preco-max"
                type="range"
                min={30}
                max={60}
                step={5}
                value={maxRate}
                onChange={(e) => setMaxRate(Number(e.target.value))}
                className="mt-2 w-full accent-primary"
              />
            </div>
          </section>
        )}

        <FilterChips active={active} onToggle={toggle} />

        <p className="text-body-sm text-on-surface-variant" aria-live="polite">
          {results.length} {results.length === 1 ? 'profissional encontrada' : 'profissionais encontradas'}
        </p>

        <div className="flex flex-col gap-3.5">
          {results.map((nanny) => (
            <NannyCard key={nanny.id} nanny={nanny} />
          ))}
          {results.length === 0 && (
            <div className="rounded-2xl border border-dashed border-outline-variant bg-surface-container-low p-6 text-center">
              <p className="font-heading text-headline-sm text-on-surface">Nenhum resultado</p>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Experimente buscar por outro bairro, como Pinheiros ou Vila Madalena.
              </p>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
