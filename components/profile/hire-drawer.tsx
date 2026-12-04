'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { CircleCheck, Minus, Plus } from 'lucide-react'
import { toast } from 'sonner'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { formatPrice, type Nanny } from '@/lib/data'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const PERIODS = ['Manhã', 'Tarde', 'Integral', 'Noite']

const tomorrow = () => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().slice(0, 10)
}

export function HireDrawer({ nanny, children }: { nanny: Nanny; children: React.ReactNode }) {
  const router = useRouter()
  const { addRequest } = useAppStore()
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState(tomorrow)
  const [period, setPeriod] = useState('Manhã')
  const [hours, setHours] = useState(4)
  const [notes, setNotes] = useState('')

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    addRequest({ nannyId: nanny.id, date, period, hours, notes: notes.trim() })
    setOpen(false)
    toast.success('Solicitação enviada', {
      description: `${nanny.firstName} costuma responder em até 2 horas.`,
      action: { label: 'Ver', onClick: () => router.push('/perfil') },
    })
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>{children}</DrawerTrigger>
      <DrawerContent className="mx-auto max-w-xl bg-surface-container-lowest">
        <form onSubmit={submit} className="flex flex-col">
          <DrawerHeader className="text-left">
            <DrawerTitle className="font-heading text-headline-md text-on-surface">
              Solicitar {nanny.firstName}
            </DrawerTitle>
            <DrawerDescription className="text-body-sm text-on-surface-variant">
              Escolha a data e o período. Você só paga após a confirmação.
            </DrawerDescription>
          </DrawerHeader>

          <div className="flex flex-col gap-5 px-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="hire-date" className="font-heading text-label-md text-on-surface">
                Data de início
              </label>
              <input
                id="hire-date"
                type="date"
                required
                min={tomorrow()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="h-12 rounded-xl border border-outline-variant/70 bg-surface-container-lowest px-3.5 text-body-md text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>

            <fieldset className="flex flex-col gap-1.5">
              <legend className="mb-1.5 font-heading text-label-md text-on-surface">Período</legend>
              <div className="grid grid-cols-4 gap-2">
                {PERIODS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={period === p}
                    onClick={() => setPeriod(p)}
                    className={cn(
                      'h-10 rounded-xl font-heading text-label-md transition-colors',
                      period === p
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline-variant/60 text-on-surface-variant hover:border-primary/50',
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="flex items-center justify-between">
              <span id="hours-label" className="font-heading text-label-md text-on-surface">
                Horas por dia
              </span>
              <div className="flex items-center gap-3" role="group" aria-labelledby="hours-label">
                <button
                  type="button"
                  aria-label="Diminuir horas"
                  disabled={hours <= 2}
                  onClick={() => setHours((h) => h - 1)}
                  className="flex size-9 items-center justify-center rounded-full border border-outline-variant/60 text-primary disabled:opacity-40"
                >
                  <Minus aria-hidden="true" className="size-4" />
                </button>
                <output aria-live="polite" className="w-8 text-center font-heading text-headline-sm text-on-surface">
                  {hours}h
                </output>
                <button
                  type="button"
                  aria-label="Aumentar horas"
                  disabled={hours >= 12}
                  onClick={() => setHours((h) => h + 1)}
                  className="flex size-9 items-center justify-center rounded-full border border-outline-variant/60 text-primary disabled:opacity-40"
                >
                  <Plus aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="hire-notes" className="font-heading text-label-md text-on-surface">
                Recado para a {nanny.firstName} <span className="font-normal text-outline">(opcional)</span>
              </label>
              <textarea
                id="hire-notes"
                rows={3}
                maxLength={400}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Idade da criança, rotina, alergias..."
                className="resize-none rounded-xl border border-outline-variant/70 bg-surface-container-lowest p-3.5 text-body-md text-on-surface outline-none placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>

            <div className="flex items-center justify-between rounded-xl bg-surface-container-low px-4 py-3">
              <span className="text-body-sm text-on-surface-variant">Estimativa por dia</span>
              <span className="font-heading text-headline-sm text-primary">{formatPrice(nanny.rate * hours)}</span>
            </div>
          </div>

          <DrawerFooter className="pb-[max(env(safe-area-inset-bottom),1rem)]">
            <button
              type="submit"
              className="flex h-12 items-center justify-center gap-2 rounded-[14px] bg-primary font-heading text-headline-sm text-on-primary hover:bg-primary-container active:scale-[0.98]"
            >
              <CircleCheck aria-hidden="true" className="size-5" />
              Enviar solicitação
            </button>
            <DrawerClose asChild>
              <button type="button" className="h-11 rounded-[14px] font-heading text-label-md text-on-surface-variant hover:bg-surface-container">
                Cancelar
              </button>
            </DrawerClose>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  )
}
