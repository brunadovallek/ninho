import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProfileAbout } from '@/components/profile/profile-about'
import { ProfileActionBar } from '@/components/profile/profile-action-bar'
import { ProfileAvailability } from '@/components/profile/profile-availability'
import { ProfileHero } from '@/components/profile/profile-hero'
import { ProfileReviews } from '@/components/profile/profile-reviews'
import { ProfileTrustBadges } from '@/components/profile/profile-trust-badges'
import { SpecialtyIcon } from '@/components/ninho/specialty-icon'
import { getNanny, NANNIES } from '@/lib/data'

export function generateStaticParams() {
  return NANNIES.map((n) => ({ id: n.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const nanny = getNanny(id)
  if (!nanny) return { title: 'Perfil não encontrado' }
  return { title: `${nanny.name} · ${nanny.headline}`, description: nanny.bio }
}

export default async function NannyProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const nanny = getNanny(id)
  if (!nanny) notFound()

  return (
    <div className="mx-auto min-h-dvh max-w-xl bg-surface pb-32">
      <ProfileHero nanny={nanny} />
      <main className="px-5">
        <ProfileTrustBadges nanny={nanny} />
        <ProfileAbout nanny={nanny} />

        <section className="mb-8">
          <h2 className="mb-3 px-1 font-heading text-headline-sm text-on-surface">Especialidades e Cuidados</h2>
          <ul className="flex flex-wrap gap-2">
            {nanny.specialties.map((s) => (
              <li
                key={s.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/40 bg-surface-container-low px-3.5 py-2 font-heading text-label-md text-primary shadow-xs"
              >
                <SpecialtyIcon icon={s.icon} tone={s.tone} />
                {s.label}
              </li>
            ))}
          </ul>
        </section>

        <ProfileAvailability nanny={nanny} />
        <ProfileReviews nanny={nanny} />
      </main>
      <ProfileActionBar nanny={nanny} />
    </div>
  )
}
