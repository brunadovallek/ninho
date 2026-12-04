'use client'

import { Share2 } from 'lucide-react'
import { toast } from 'sonner'

export function ShareButton({ name }: { name: string }) {
  const share = async () => {
    const data = { title: `${name} no Ninho`, text: `Conheça ${name}, profissional verificada no Ninho.`, url: window.location.href }
    if (navigator.share) {
      try {
        await navigator.share(data)
      } catch {
        // User dismissed the share sheet.
      }
      return
    }
    await navigator.clipboard?.writeText(data.url)
    toast('Link do perfil copiado')
  }

  return (
    <button
      type="button"
      onClick={share}
      aria-label={`Compartilhar perfil de ${name}`}
      className="flex size-10 items-center justify-center rounded-full bg-surface-container-lowest/90 text-on-surface shadow-soft backdrop-blur-md transition-all hover:text-primary active:scale-95"
    >
      <Share2 aria-hidden="true" className="size-5" />
    </button>
  )
}
