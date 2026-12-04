import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Sem conexão' }

export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 bg-surface px-8 text-center">
      <Image src="/icons/icon-192.png" alt="" width={72} height={72} className="rounded-2xl" />
      <h1 className="font-heading text-headline-lg text-on-surface">Você está sem conexão</h1>
      <p className="text-body-md text-on-surface-variant">
        Assim que a internet voltar, o Ninho atualiza as profissionais e mensagens automaticamente.
      </p>
      <Link href="/" className="rounded-xl bg-primary px-5 py-2.5 font-heading text-label-md text-on-primary">
        Tentar novamente
      </Link>
    </main>
  )
}
