import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BadgeCheck, HandHeart, Shield, Star } from 'lucide-react'
import { PageHeader } from '@/components/ninho/page-header'

export const metadata: Metadata = {
  title: 'Como verificamos',
  description: 'Conheça o processo de auditoria Ninho: identidade, certificados e referências de cada profissional.',
}

const STEPS = [
  {
    icon: Shield,
    tone: 'bg-primary-fixed text-primary',
    title: 'Identidade e antecedentes',
    text: 'Biometria facial comparada ao documento oficial e consulta de antecedentes criminais nas bases estaduais e federal.',
  },
  {
    icon: BadgeCheck,
    tone: 'bg-secondary-container text-secondary',
    title: 'Certificados conferidos',
    text: 'Diplomas e cursos (como Primeiros Socorros) são validados diretamente com as instituições emissoras.',
  },
  {
    icon: HandHeart,
    tone: 'bg-tertiary-fixed text-tertiary',
    title: 'Referências auditadas',
    text: 'Nossa equipe conversa por áudio com famílias anteriores antes de liberar o selo de referências.',
  },
  {
    icon: Star,
    tone: 'bg-surface-container-high text-primary',
    title: 'Avaliações reais',
    text: 'Só famílias verificadas que contrataram pelo Ninho podem deixar depoimentos.',
  },
]

export default function SegurancaPage() {
  return (
    <div className="mx-auto min-h-dvh max-w-xl bg-surface pb-12">
      <PageHeader title="Segurança em primeiro lugar" back />
      <main className="flex flex-col gap-6 px-5 pt-1">
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-outline-variant/40 shadow-soft">
          <Image
            src="/images/banner-seguranca.jpg"
            alt="Babá lendo um livro ilustrado para uma criança em uma sala iluminada"
            fill
            priority
            sizes="(max-width: 576px) 100vw, 576px"
            className="object-cover"
          />
        </div>
        <p className="text-pretty text-body-lg text-on-surface-variant">
          Cada profissional do Ninho passa por uma auditoria em quatro etapas antes de aparecer na sua busca. Os selos no
          perfil mostram exatamente o que foi conferido.
        </p>
        <ol className="flex flex-col gap-3">
          {STEPS.map(({ icon: Icon, tone, title, text }, i) => (
            <li
              key={title}
              className="flex items-start gap-3 rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-4 shadow-card"
            >
              <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="font-heading text-headline-sm text-on-surface">
                  <span className="sr-only">Etapa {i + 1}: </span>
                  {title}
                </h2>
                <p className="mt-0.5 text-body-sm text-on-surface-variant">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link
          href="/buscar"
          className="flex h-12 items-center justify-center rounded-[14px] bg-primary font-heading text-headline-sm text-on-primary hover:bg-primary-container"
        >
          Encontrar profissionais verificadas
        </Link>
      </main>
    </div>
  )
}
