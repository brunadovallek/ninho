'use client'

import { useRouter } from 'next/navigation'
import { Search, SlidersHorizontal } from 'lucide-react'
import { SearchField } from '@/components/ninho/search-field'

export function HomeSearch() {
  const router = useRouter()

  return (
    <section>
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          const q = new FormData(event.currentTarget).get('q')?.toString().trim() ?? ''
          router.push(q ? `/buscar?q=${encodeURIComponent(q)}` : '/buscar')
        }}
      >
        <SearchField
          name="q"
          leading={<Search aria-hidden="true" className="size-5 text-outline" />}
          trailing={
            <button
              type="button"
              aria-label="Abrir filtros avançados"
              onClick={() => router.push('/buscar?filtros=1')}
              className="flex items-center justify-center rounded-lg p-1 text-primary transition-colors hover:bg-surface-container"
            >
              <SlidersHorizontal aria-hidden="true" className="size-5" />
            </button>
          }
        />
      </form>
    </section>
  )
}
