import type { Metadata } from 'next'
import { SearchResults } from '@/components/search/search-results'

export const metadata: Metadata = { title: 'Buscar babás' }

export default async function BuscarPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; filtros?: string }>
}) {
  const { q = '', filtros } = await searchParams
  return <SearchResults initialQuery={q} initialShowSort={filtros === '1'} />
}
