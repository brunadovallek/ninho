'use client'

import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { toast } from 'sonner'

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function InstallButton({ className, icon }: { className?: string; icon?: React.ReactNode }) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    setInstalled(window.matchMedia('(display-mode: standalone)').matches)
    const onPrompt = (e: Event) => {
      e.preventDefault()
      setDeferred(e as BeforeInstallPromptEvent)
    }
    const onInstalled = () => setInstalled(true)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const install = async () => {
    if (installed) {
      toast('O Ninho já está instalado neste dispositivo')
      return
    }
    if (deferred) {
      await deferred.prompt()
      const { outcome } = await deferred.userChoice
      if (outcome === 'accepted') setInstalled(true)
      setDeferred(null)
      return
    }
    toast('Instale pelo navegador', {
      description: 'No iPhone: toque em Compartilhar e depois em "Adicionar à Tela de Início". No Android: menu ⋮ > Instalar app.',
    })
  }

  return (
    <button type="button" onClick={install} className={className}>
      {icon}
      <span className="flex-1 font-heading text-label-md text-on-surface">
        {installed ? 'App instalado' : 'Instalar o app Ninho'}
      </span>
      <ChevronRight aria-hidden="true" className="size-4 text-outline" />
    </button>
  )
}
