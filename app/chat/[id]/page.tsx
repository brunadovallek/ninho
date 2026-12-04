import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ChatThread } from '@/components/chat/chat-thread'
import { getNanny } from '@/lib/data'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  return { title: `Conversa com ${getNanny(id)?.firstName ?? 'profissional'}` }
}

export default async function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const nanny = getNanny(id)
  if (!nanny) notFound()
  return <ChatThread nannyId={nanny.id} />
}
