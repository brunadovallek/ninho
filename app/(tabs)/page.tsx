import { HomeHeader } from '@/components/home/home-header'
import { HomeSearch } from '@/components/home/home-search'
import { NearbyNannies } from '@/components/home/nearby-nannies'
import { SafetyBanner } from '@/components/home/safety-banner'
import { Testimonials } from '@/components/home/testimonials'
import { CURRENT_USER } from '@/lib/data'

export default function HomePage() {
  return (
    <>
      <HomeHeader />
      <main className="flex flex-1 flex-col gap-6 px-5 pt-4">
        <section className="flex flex-col gap-1">
          <p className="text-body-sm font-semibold tracking-wide text-primary uppercase">Bem-vinda de volta</p>
          <h1 className="text-balance font-heading text-headline-lg text-on-surface">
            Olá, {CURRENT_USER.name}! Que bom ter você por aqui.
          </h1>
          <p className="pt-1 text-pretty text-body-md text-on-surface-variant">
            Vamos encontrar alguém especial para cuidar de quem você ama?
          </p>
        </section>
        <HomeSearch />
        <NearbyNannies>
          <SafetyBanner />
        </NearbyNannies>
        <Testimonials />
      </main>
    </>
  )
}
