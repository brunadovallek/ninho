'use client'

import { Heart } from 'lucide-react'
import { toast } from 'sonner'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export function FavoriteButton({
  nannyId,
  name,
  variant = 'card',
  className,
}: {
  nannyId: string
  name: string
  variant?: 'card' | 'floating'
  className?: string
}) {
  const { isFavorite, toggleFavorite } = useAppStore()
  const active = isFavorite(nannyId)

  const onClick = () => {
    const added = toggleFavorite(nannyId)
    toast(added ? `${name} adicionada aos favoritos` : `${name} removida dos favoritos`)
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={active ? `Remover ${name} dos favoritos` : `Favoritar ${name}`}
      className={cn(
        'flex items-center justify-center transition-all active:scale-95',
        variant === 'card' &&
          'size-11 rounded-xl border border-outline-variant/60 text-on-surface-variant hover:bg-surface-container hover:text-tertiary',
        variant === 'floating' &&
          'size-10 rounded-full bg-surface-container-lowest/90 text-on-surface shadow-soft backdrop-blur-md hover:text-tertiary',
        active && 'text-tertiary',
        className,
      )}
    >
      <Heart aria-hidden="true" className={cn('size-5', active && 'fill-current')} />
    </button>
  )
}
