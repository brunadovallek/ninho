import type { Metadata } from 'next'
import { ConversationList } from '@/components/chat/conversation-list'
import { PageHeader } from '@/components/ninho/page-header'

export const metadata: Metadata = { title: 'Conversas' }

export default function ConversasPage() {
  return (
    <>
      <PageHeader title="Conversas" subtitle="Mensagens com as profissionais" />
      <main className="flex flex-1 flex-col px-5 pt-1">
        <ConversationList />
      </main>
    </>
  )
}
