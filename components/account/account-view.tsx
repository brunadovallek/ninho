'use client'

import Link from 'next/link'
import { Baby, CalendarClock, ChevronRight, Download, MapPin, ShieldCheck } from 'lucide-react'
import { InstallButton } from '@/components/pwa/install-button'
import { CURRENT_USER, getNanny } from '@/lib/data'
import { useAppStore } from '@/lib/store'

export function AccountView() {
  const { requests, favorites } = useAppStore()

  return (
    <>
      <section className="flex items-center gap-4 rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-soft">
        <span className="flex size-16 items-center justify-center rounded-full bg-secondary-container font-heading text-headline-lg text-secondary">
          {CURRENT_USER.initial}
        </span>
        <div className="min-w-0">
          <h2 className="font-heading text-headline-md text-on-surface">{CURRENT_USER.fullName}</h2>
          <p className="flex items-center gap-1 text-body-sm text-on-surface-variant">
            <MapPin aria-hidden="true" className="size-4 text-primary" />
            {CURRENT_USER.neighborhood} · {CURRENT_USER.city}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-primary-fixed px-2 py-0.5 font-heading text-label-sm text-on-primary-fixed-variant">
            <ShieldCheck aria-hidden="true" className="size-3.5" />
            Família Verificada Ninho
          </p>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-4 shadow-card">
          <p className="font-heading text-headline-lg text-primary">{favorites.length}</p>
          <p className="text-body-sm text-on-surface-variant">Favoritas</p>
        </div>
        <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-4 shadow-card">
          <p className="font-heading text-headline-lg text-tertiary">{requests.length}</p>
          <p className="text-body-sm text-on-surface-variant">Solicitações</p>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="px-1 font-heading text-headline-sm text-on-surface">Minhas crianças</h2>
        {CURRENT_USER.children.map((child) => (
          <div
            key={child.name}
            className="flex items-center gap-3 rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-3.5 shadow-card"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-tertiary-fixed text-tertiary">
              <Baby aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="font-heading text-label-md text-on-surface">{child.name}</p>
              <p className="text-body-sm text-on-surface-variant">{child.age}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="px-1 font-heading text-headline-sm text-on-surface">Solicitações de contratação</h2>
        {requests.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-outline-variant bg-surface-container-low p-4 text-body-sm text-on-surface-variant">
            Você ainda não enviou solicitações. Elas aparecerão aqui com o status de resposta.
          </p>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {requests.map((req) => {
              const nanny = getNanny(req.nannyId)
              return (
                <li
                  key={req.id}
                  className="flex items-center gap-3 rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-3.5 shadow-card"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary-fixed text-primary">
                    <CalendarClock aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-heading text-label-md text-on-surface">{nanny?.name}</p>
                    <p className="text-body-sm text-on-surface-variant">
                      {new Date(`${req.date}T12:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })} ·{' '}
                      {req.period} · {req.hours}h
                    </p>
                  </div>
                  <span className="rounded-full bg-secondary-container px-2.5 py-0.5 font-heading text-label-sm text-secondary">
                    Pendente
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <section className="flex flex-col overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-lowest shadow-card">
        <Link
          href="/seguranca"
          className="flex items-center gap-3 p-4 transition-colors hover:bg-surface-container-low"
        >
          <ShieldCheck aria-hidden="true" className="size-5 text-primary" />
          <span className="flex-1 font-heading text-label-md text-on-surface">Como verificamos as profissionais</span>
          <ChevronRight aria-hidden="true" className="size-4 text-outline" />
        </Link>
        <InstallButton
          className="flex items-center gap-3 border-t border-surface-container p-4 text-left transition-colors hover:bg-surface-container-low"
          icon={<Download aria-hidden="true" className="size-5 text-tertiary" />}
        />
      </section>
    </>
  )
}
