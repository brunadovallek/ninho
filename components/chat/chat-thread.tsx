'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { SendHorizontal, ShieldCheck } from 'lucide-react'
import { BackButton } from '@/components/ninho/page-header'
import { getNanny } from '@/lib/data'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const SUGGESTIONS = ['Você tem disponibilidade esta semana?', 'Podemos fazer uma chamada de vídeo?', 'Atende bebês de 1 ano?']

export function ChatThread({ nannyId }: { nannyId: string }) {
  const nanny = getNanny(nannyId)!
  const { chats, sendMessage } = useAppStore()
  const messages = chats[nannyId] ?? []
  const [text, setText] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages.length])

  const send = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) return
    sendMessage(nannyId, trimmed)
    setText('')
  }

  return (
    <div className="mx-auto flex h-dvh max-w-xl flex-col bg-surface">
      <header className="flex items-center gap-3 border-b border-outline-variant/30 bg-surface-container-lowest/95 px-3 pt-[max(env(safe-area-inset-top),0.75rem)] pb-3 backdrop-blur-md">
        <BackButton fallback="/conversas" />
        <Link href={`/baba/${nanny.id}`} className="flex min-w-0 flex-1 items-center gap-3">
          <Image src={nanny.photo || '/placeholder.svg'} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
          <div className="min-w-0">
            <p className="truncate font-heading text-headline-sm text-on-surface">{nanny.name}</p>
            <p className="flex items-center gap-1 text-body-sm text-primary">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              Identidade verificada
            </p>
          </div>
        </Link>
      </header>

      <main className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-4 py-4" aria-live="polite">
        <p className="mx-auto mb-2 max-w-xs rounded-xl bg-primary-fixed/60 px-3 py-2 text-center text-body-sm text-on-primary-fixed-variant">
          Para sua segurança, mantenha as conversas e pagamentos dentro do Ninho.
        </p>
        {messages.map((m) => (
          <div key={m.id} className={cn('flex', m.from === 'me' ? 'justify-end' : 'justify-start')}>
            <div
              className={cn(
                'max-w-[80%] rounded-2xl px-3.5 py-2.5 shadow-xs',
                m.from === 'me'
                  ? 'rounded-br-md bg-primary text-on-primary'
                  : 'rounded-bl-md border border-outline-variant/30 bg-surface-container-lowest text-on-surface',
              )}
            >
              <p className="text-body-md">{m.text}</p>
              <time className={cn('mt-0.5 block text-right text-[11px]', m.from === 'me' ? 'text-on-primary/70' : 'text-outline')}>
                {m.time}
              </time>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </main>

      <footer className="border-t border-outline-variant/30 bg-surface-container-lowest px-4 pt-3 pb-[max(env(safe-area-inset-bottom),0.75rem)]">
        {messages.length < 3 && (
          <div className="no-scrollbar -mx-4 mb-2.5 flex gap-2 overflow-x-auto px-4">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="shrink-0 rounded-full border border-secondary-container bg-secondary-container/30 px-3 py-1.5 font-heading text-label-sm text-secondary"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            send(text)
          }}
          className="flex items-center gap-2"
        >
          <label htmlFor="chat-input" className="sr-only">
            Mensagem para {nanny.firstName}
          </label>
          <input
            id="chat-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.nativeEvent.isComposing || e.keyCode === 229)) e.preventDefault()
            }}
            placeholder="Escreva uma mensagem..."
            autoComplete="off"
            enterKeyHint="send"
            className="h-12 flex-1 rounded-xl border border-outline-variant/70 bg-surface px-3.5 text-body-md text-on-surface outline-none placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
          <button
            type="submit"
            aria-label="Enviar mensagem"
            disabled={!text.trim()}
            className="flex size-12 items-center justify-center rounded-xl bg-primary text-on-primary transition-all hover:bg-primary-container active:scale-95 disabled:opacity-40"
          >
            <SendHorizontal aria-hidden="true" className="size-5" />
          </button>
        </form>
      </footer>
    </div>
  )
}
