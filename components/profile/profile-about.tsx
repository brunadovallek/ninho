import { GraduationCap, History, Sparkles } from 'lucide-react'
import type { Nanny } from '@/lib/data'

export function ProfileAbout({ nanny }: { nanny: Nanny }) {
  return (
    <section className="mb-8 rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-soft">
      <div className="mb-3 flex items-center gap-2">
        <Sparkles aria-hidden="true" className="size-5.5 text-primary" />
        <h2 className="font-heading text-headline-sm text-on-surface">Sobre a {nanny.firstName}</h2>
      </div>
      <p className="mb-4 text-pretty text-body-lg text-on-surface-variant">&ldquo;{nanny.bio}&rdquo;</p>
      <dl className="grid grid-cols-2 gap-3 border-t border-surface-container pt-3">
        <div className="flex items-center gap-2.5">
          <GraduationCap aria-hidden="true" className="size-4.5 text-outline" />
          <div>
            <dt className="font-heading text-label-sm text-outline">Formação</dt>
            <dd className="text-body-sm font-medium text-on-surface">{nanny.formation}</dd>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <History aria-hidden="true" className="size-4.5 text-outline" />
          <div>
            <dt className="font-heading text-label-sm text-outline">Experiência</dt>
            <dd className="text-body-sm font-medium text-on-surface">{nanny.experienceLabel}</dd>
          </div>
        </div>
      </dl>
    </section>
  )
}
