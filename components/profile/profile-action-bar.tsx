'use client'

import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { formatPrice, type Nanny } from '@/lib/data'
import { HireDrawer } from './hire-drawer'

export function ProfileActionBar({ nanny }: { nanny: Nanny }) {
  return (
    <aside className="fixed inset-x-0 bottom-0 z-50 border-t border-outline-variant/30 bg-surface-container-lowest/95 px-5 pt-3.5 pb-[max(env(safe-area-inset-bottom),0.875rem)] shadow-bar backdrop-blur-md">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
        <div className="flex flex-col pr-1">
          <span className="font-heading text-label-sm tracking-wider text-on-surface-variant uppercase">Investimento</span>
          <p className="flex items-baseline gap-1">
            <span className="font-heading text-headline-lg font-bold text-primary">{formatPrice(nanny.rate)}</span>
            <span className="text-body-sm text-on-surface-variant">/h</span>
          </p>
        </div>
        <div className="flex flex-1 items-center justify-end gap-2.5">
          <Link
            href={`/chat/${nanny.id}`}
            aria-label={`Conversar com ${nanny.firstName}`}
            className="flex h-12 items-center justify-center gap-2 rounded-[14px] border border-secondary-container bg-secondary-container/30 px-4 font-heading font-semibold text-secondary transition-all hover:bg-secondary-container/50 active:scale-95"
          >
            <MessageCircle aria-hidden="true" className="size-5" />
            <span className="hidden sm:inline">Conversar</span>
          </Link>
          <HireDrawer nanny={nanny}>
            <button
              type="button"
              className="flex h-12 max-w-[220px] flex-1 items-center justify-center gap-2 rounded-[14px] bg-primary px-5 font-heading text-headline-sm text-on-primary shadow-sm transition-all hover:bg-primary-container active:scale-95"
            >
              <span className="truncate">Solicitar contratação</span>
              <ArrowRight aria-hidden="true" className="size-4.5 shrink-0" />
            </button>
          </HireDrawer>
        </div>
      </div>
    </aside>
  )
}
