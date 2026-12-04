import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ninho - Cuidado Infantil de Confiança',
    short_name: 'Ninho',
    description: 'Babás e educadoras verificadas perto de você.',
    lang: 'pt-BR',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#f4fbf2',
    theme_color: '#f4fbf2',
    categories: ['lifestyle', 'family'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      {
        src: '/icons/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      { name: 'Buscar babás', url: '/buscar' },
      { name: 'Conversas', url: '/conversas' },
    ],
  }
}
