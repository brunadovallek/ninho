import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Stars({ rating, size = 16, className }: { rating: number; size?: number; className?: string }) {
  return (
    <div className={cn('flex items-center text-tertiary', className)} role="img" aria-label={`${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          style={{ width: size, height: size }}
          className={cn(i < Math.round(rating) ? 'fill-current' : 'fill-none opacity-40')}
          strokeWidth={1.5}
        />
      ))}
    </div>
  )
}
