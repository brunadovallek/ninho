'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { NANNIES } from '@/lib/data'
import { useAppStore } from '@/lib/store'

export function ConversationList() {
  const { chats } = useAppStore()
  const threads = NANNIES.filter((n) => (chats[n.id]?.length ?? 0) > 0)

  if (threads.length === 0) {
    return (
      <div className="mt-8 flex flex-col items-center gap-3 rounded-3xl border border-outline-variant/40 bg-surface-container-lowest p-8 text-center shadow-card">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-secondary-container text-secondary">
          <MessageCircle aria-hidden="true" className="size-7" />
        </span>
        <h2 className="font-heading text-headline-sm text-on-surface">Nenhuma conversa</h2>
        <p className="text-body-sm text-on-surface-variant">
          Abra um perfil e toque em Conversar para iniciar um papo.
        </p>
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-2.5">
      {threads.map((nanny) => {
        const messages = chats[nanny.id]
        const last = messages[messages.length - 1]
        return (
          <li key={nanny.id}>
            <Link
              href={`/chat/${nanny.id}`}
              className="flex items-center gap-3 rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-3.5 shadow-card transition-colors hover:border-primary/40"
            >
              <Image
                src={nanny.photo || '/placeholder.svg'}
                alt=""
                width={48}
                height={48}
                className="size-12 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate font-heading text-headline-sm text-on-surface">{nanny.name}</p>
                  <time className="shrink-0 text-body-sm text-outline">{last.time}</time>
                </div>
                <p className="truncate text-body-sm text-on-surface-variant">
                  {last.from === 'me' ? 'Você: ' : ''}
                  {last.text}
                </p>
              </div>
              {last.from === 'them' && <span className="size-2.5 shrink-0 rounded-full bg-tertiary" aria-label="Nova mensagem" />}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
