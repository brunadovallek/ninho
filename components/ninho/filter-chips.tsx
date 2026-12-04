'use client'

import { Zap } from 'lucide-react'
import { FILTERS, type FilterKey } from '@/lib/data'
import { cn } from '@/lib/utils'

export function FilterChips({
  active,
  onToggle,
}: {
  active: FilterKey[]
  onToggle: (key: FilterKey) => void
}) {
  return (
    <div
      role="group"
      aria-label="Filtros rápidos"
      className="no-scrollbar -mx-5 flex items-center gap-2 overflow-x-auto px-5 py-1"
    >
      {FILTERS.map((filter) => {
        const isActive = active.includes(filter.key)
        return (
          <button
            key={filter.key}
            type="button"
            aria-pressed={isActive}
            onClick={() => onToggle(filter.key)}
            className={cn(
              'flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-heading text-label-sm transition-all active:scale-95',
              isActive
                ? 'bg-primary text-on-primary shadow-xs'
                : 'border border-outline-variant/60 bg-surface-container-lowest text-on-surface-variant hover:border-primary/50',
            )}
          >
            {isActive && filter.key === 'hoje' && <Zap aria-hidden="true" className="size-3.5 fill-current" />}
            {filter.label}
          </button>
        )
      })}
    </div>
  )
}

export function applyFilters<T extends { filters: FilterKey[] }>(items: T[], active: FilterKey[]) {
  if (active.length === 0) return items
  return items.filter((item) => active.every((key) => item.filters.includes(key)))
}
