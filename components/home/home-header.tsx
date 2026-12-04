'use client'

import Link from 'next/link'
import { Bell } from 'lucide-react'
import { toast } from 'sonner'
import { Brand } from '@/components/ninho/brand'
import { CURRENT_USER } from '@/lib/data'
import { useAppStore } from '@/lib/store'

export function HomeHeader() {
  const { unreadNotifications, clearNotifications } = useAppStore()

  const openNotifications = () => {
    if (unreadNotifications > 0) {
      toast('Juliana respondeu sua mensagem', { description: 'Toque em Conversas para continuar o papo.' })
      toast('Novo selo verificado', { description: 'Camila Duarte renovou o certificado de Primeiros Socorros.' })
      clearNotifications()
    } else {
      toast('Você está em dia', { description: 'Nenhuma notificação nova.' })
    }
  }

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-surface/90 px-5 pt-[max(env(safe-area-inset-top),0.75rem)] pb-3 backdrop-blur-md">
      <Brand />
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={openNotifications}
          aria-label={unreadNotifications ? `Notificações (${unreadNotifications} novas)` : 'Notificações'}
          className="relative flex size-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container"
        >
          <Bell aria-hidden="true" className="size-5.5" />
          {unreadNotifications > 0 && (
            <span className="absolute top-2 right-2 size-2 rounded-full bg-tertiary ring-2 ring-surface" />
          )}
        </button>
        <Link
          href="/perfil"
          aria-label="Meu perfil"
          className="flex size-8 items-center justify-center rounded-full border border-outline-variant/60 bg-surface-container-high shadow-xs"
        >
          <span className="font-heading text-label-md text-primary">{CURRENT_USER.initial}</span>
        </Link>
      </div>
    </header>
  )
}
