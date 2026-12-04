import { BottomNav } from '@/components/ninho/bottom-nav'

export default function TabsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto flex min-h-dvh max-w-md flex-col bg-surface pb-28">
      {children}
      <BottomNav />
    </div>
  )
}
