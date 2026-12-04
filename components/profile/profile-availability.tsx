'use client'

import { useState } from 'react'
import { CircleCheck, Minus } from 'lucide-react'
import type { DayStatus, Nanny } from '@/lib/data'
import { cn } from '@/lib/utils'

const LABEL: Record<DayStatus, string> = {
  full: 'M/T',
  morning: 'Manhã',
  afternoon: 'Tarde',
  busy: 'Ocup.',
  free: 'Livre',
}

export function ProfileAvailability({ nanny }: { nanny: Nanny }) {
  const [open, setOpen] = useState(false)

  return (
    <section className="mb-8 rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-soft">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="font-heading text-headline-sm text-on-surface">Disponibilidade Semanal</h2>
          <p className="mt-0.5 text-body-sm text-on-surface-variant">Horários recorrentes para início imediato</p>
        </div>
        <span className="shrink-0 rounded-full bg-primary-fixed/50 px-2.5 py-1 font-heading text-label-sm text-primary">
          {nanny.availabilityTag}
        </span>
      </div>

      <ul className="mb-4 grid grid-cols-7 gap-1.5 text-center">
        {nanny.week.map(({ day, status }) => {
          const available = status === 'full' || status === 'morning' || status === 'afternoon'
          return (
            <li
              key={day}
              aria-label={`${day}: ${available ? `disponível (${LABEL[status]})` : status === 'busy' ? 'ocupada' : 'não atende'}`}
              className={cn(
                'flex flex-col items-center rounded-xl p-2',
                available ? 'border border-primary/20 bg-primary/10' : 'bg-surface-container/60 opacity-45',
              )}
            >
              <span className={cn('font-heading text-label-sm font-medium', available ? 'text-on-surface-variant' : 'text-outline')}>
                {day}
              </span>
              {available ? (
                <CircleCheck aria-hidden="true" className="my-1 size-4.5 fill-primary text-surface-container-lowest" />
              ) : (
                <Minus aria-hidden="true" className="my-1 size-4.5 text-outline" />
              )}
              <span className={cn('text-[10px] leading-tight', available ? 'font-semibold text-primary' : 'text-outline')}>
                {LABEL[status]}
              </span>
            </li>
          )
        })}
      </ul>

      <div className="flex items-center justify-between gap-2 rounded-xl bg-surface-container-low px-3 py-2 text-body-sm text-on-surface-variant">
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-primary" />
          Período: {nanny.periodText}
        </span>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="agenda-detalhada"
          onClick={() => setOpen((v) => !v)}
          className="shrink-0 font-heading text-label-sm text-tertiary hover:underline"
        >
          {open ? 'Ocultar' : 'Ver agenda'}
        </button>
      </div>

      {open && (
        <dl id="agenda-detalhada" className="mt-3 flex flex-col divide-y divide-surface-container">
          {nanny.schedule.map((row) => (
            <div key={row.day} className="flex items-center justify-between py-2 text-body-sm">
              <dt className="font-medium text-on-surface">{row.day}</dt>
              <dd className="text-on-surface-variant">{row.slots}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}
