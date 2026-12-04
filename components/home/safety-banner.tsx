import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'

export function SafetyBanner() {
  return (
    <section>
      <div className="flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-outline-variant/40 bg-secondary-container/40 p-4 shadow-soft">
        <div className="flex max-w-[62%] flex-col items-start gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary-fixed px-2 py-0.5 font-heading text-label-sm text-on-primary-fixed-variant">
            <ShieldCheck aria-hidden="true" className="size-3.5" />
            Auditoria Ninho
          </span>
          <h2 className="font-heading text-headline-sm leading-tight text-on-surface">Segurança em primeiro lugar</h2>
          <p className="line-clamp-2 text-body-sm text-on-surface-variant">
            Saiba como conferimos identidades, atestados e certificados de cada profissional.
          </p>
          <Link
            href="/seguranca"
            className="inline-flex items-center gap-0.5 pt-1 font-heading text-label-md text-primary hover:underline"
          >
            Conhecer processo
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="relative size-24 shrink-0 overflow-hidden rounded-xl border border-outline-variant/40 bg-surface-container shadow-xs">
          <Image
            src="/images/banner-seguranca.jpg"
            alt="Babá lendo um livro ilustrado para uma criança em uma sala iluminada"
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
