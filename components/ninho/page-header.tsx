'use client'

import { ChevronLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

export function BackButton({ className, fallback = '/' }: { className?: string; fallback?: string }) {
  const router = useRouter()
  return (
    <button
      type="button"
      aria-label="Voltar"
      onClick={() => (window.history.length > 1 ? router.back() : router.push(fallback))}
      className={cn(
        'flex size-10 items-center justify-center rounded-full text-on-surface transition-all hover:bg-surface-container active:scale-95',
        className,
      )}
    >
      <ChevronLeft aria-hidden="true" className="size-6" />
    </button>
  )
}

export function PageHeader({
  title,
  subtitle,
  back = false,
  action,
}: {
  title: string
  subtitle?: string
  back?: boolean
  action?: React.ReactNode
}) {
  return (
    <header className="sticky top-0 z-40 flex items-center gap-2 bg-surface/90 px-5 pt-[max(env(safe-area-inset-top),0.75rem)] pb-3 backdrop-blur-md">
      {back && <BackButton className="-ml-2" />}
      <div className="min-w-0 flex-1">
        <h1 className="truncate font-heading text-headline-md text-on-surface">{title}</h1>
        {subtitle && <p className="truncate text-body-sm text-on-surface-variant">{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}
