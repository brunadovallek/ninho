import type { Metadata } from 'next'
import { AccountView } from '@/components/account/account-view'
import { PageHeader } from '@/components/ninho/page-header'

export const metadata: Metadata = { title: 'Meu perfil' }

export default function PerfilPage() {
  return (
    <>
      <PageHeader title="Meu perfil" />
      <main className="flex flex-1 flex-col gap-6 px-5 pt-1">
        <AccountView />
      </main>
    </>
  )
}
