'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Heart, House, MessageCircle, Search, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const ITEMS = [
  { href: '/', label: 'Início', icon: House },
  { href: '/buscar', label: 'Buscar', icon: Search },
  { href: '/favoritos', label: 'Favoritos', icon: Heart },
  { href: '/conversas', label: 'Conversas', icon: MessageCircle },
  { href: '/perfil', label: 'Perfil', icon: User },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md bg-surface-container-lowest/95 pb-safe shadow-bar backdrop-blur-md"
    >
      <ul className="flex h-18 items-center justify-around px-4">
        {ITEMS.map(({ href, label, icon: Icon }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-w-14 flex-col items-center justify-center gap-0.5 transition-all duration-200 active:scale-95',
                  active ? 'font-semibold text-primary' : 'text-on-surface-variant hover:text-primary',
                )}
              >
                <Icon aria-hidden="true" className={cn('size-6', active && 'fill-primary/15')} strokeWidth={active ? 2.2 : 1.8} />
                <span className="font-heading text-label-sm">{label}</span>
                <span
                  aria-hidden="true"
                  className={cn('size-1 rounded-full', active ? 'bg-tertiary' : 'bg-transparent')}
                />
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
