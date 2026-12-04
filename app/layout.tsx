import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Inter } from 'next/font/google'
import { AppStoreProvider } from '@/lib/store'
import { ServiceWorkerRegister } from '@/components/pwa/service-worker-register'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: {
    default: 'Ninho - Cuidado Infantil de Confiança',
    template: '%s | Ninho',
  },
  description:
    'Encontre babás e educadoras verificadas perto de você. Identidade, certificados e referências auditados pela equipe Ninho.',
  applicationName: 'Ninho',
  generator: 'v0.app',
  appleWebApp: {
    capable: true,
    title: 'Ninho',
    statusBarStyle: 'default',
  },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light',
  themeColor: '#f4fbf2',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${dmSans.variable} ${inter.variable} bg-background`}>
      <body className="min-h-dvh antialiased">
        <AppStoreProvider>{children}</AppStoreProvider>
        <Toaster position="top-center" />
        <ServiceWorkerRegister />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
