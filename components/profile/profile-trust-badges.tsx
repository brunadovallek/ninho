import { BadgeCheck, HandHeart, Shield, ShieldCheck } from 'lucide-react'
import type { BadgeKind, Nanny } from '@/lib/data'
import { cn } from '@/lib/utils'

const STYLE: Record<BadgeKind, { icon: typeof Shield; box: string; dot: string; title: string }> = {
  identidade: { icon: Shield, box: 'bg-primary-fixed text-primary', dot: 'bg-primary', title: 'Identidade Verificada' },
  certificado: { icon: BadgeCheck, box: 'bg-secondary-container text-secondary', dot: 'bg-secondary', title: 'Certificado Conferido' },
  referencias: { icon: HandHeart, box: 'bg-tertiary-fixed text-tertiary', dot: 'bg-tertiary', title: 'Referências Auditadas' },
}

export function ProfileTrustBadges({ nanny }: { nanny: Nanny }) {
  const description: Record<BadgeKind, string> = {
    identidade: 'Biometria facial e antecedentes criminais conferidos com bases oficiais.',
    certificado: nanny.certificateText,
    referencias: nanny.referencesText,
  }

  return (
    <section className="mb-8">
      <div className="mb-3 flex items-center justify-between px-1">
        <h2 className="font-heading text-headline-sm text-on-surface">Selos de Confiança e Segurança</h2>
        <ShieldCheck aria-hidden="true" className="size-5 text-primary" />
      </div>
      <ul className="grid grid-cols-1 gap-2.5">
        {nanny.badges.map((kind) => {
          const { icon: Icon, box, dot, title } = STYLE[kind]
          return (
            <li
              key={kind}
              className="flex items-start gap-3 rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-3.5 shadow-card"
            >
              <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-xl', box)}>
                <Icon aria-hidden="true" className="size-5 fill-current/20" />
              </span>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-heading text-label-md text-on-surface">{title}</span>
                  <span aria-hidden="true" className={cn('size-1.5 rounded-full', dot)} />
                </div>
                <p className="mt-0.5 text-body-sm text-on-surface-variant">{description[kind]}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
