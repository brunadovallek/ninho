import type { Metadata } from 'next'
import { FavoritesList } from '@/components/favorites/favorites-list'
import { PageHeader } from '@/components/ninho/page-header'

export const metadata: Metadata = { title: 'Favoritos' }

export default function FavoritosPage() {
  return (
    <>
      <PageHeader title="Favoritos" subtitle="Profissionais que você salvou" />
      <main className="flex flex-1 flex-col gap-3.5 px-5 pt-1">
        <FavoritesList />
      </main>
    </>
  )
}
