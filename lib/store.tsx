'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'

export type ChatMessage = { id: string; from: 'me' | 'them'; text: string; time: string }

export type HireRequest = {
  id: string
  nannyId: string
  date: string
  period: string
  hours: number
  notes: string
  status: 'pendente'
}

type AppStore = {
  favorites: string[]
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => boolean
  chats: Record<string, ChatMessage[]>
  sendMessage: (nannyId: string, text: string) => void
  requests: HireRequest[]
  addRequest: (request: Omit<HireRequest, 'id' | 'status'>) => void
  unreadNotifications: number
  clearNotifications: () => void
}

const AppStoreContext = createContext<AppStore | null>(null)

const now = () =>
  new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

const AUTO_REPLIES = [
  'Oi! Obrigada pela mensagem. Fico feliz com o interesse.',
  'Claro! Podemos combinar uma conversa por vídeo para nos conhecermos melhor.',
  'Tenho disponibilidade sim. Qual a idade do pequeno e a rotina de vocês?',
]

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(['juliana-santos'])
  const [chats, setChats] = useState<Record<string, ChatMessage[]>>({
    'juliana-santos': [
      { id: 'm1', from: 'me', text: 'Oi Juliana! Vi seu perfil e adorei. Você atende bebês de 6 meses?', time: '09:12' },
      { id: 'm2', from: 'them', text: 'Oi Mariana! Atendo sim, é a faixa que mais amo cuidar. Podemos conversar?', time: '09:20' },
    ],
  })
  const [requests, setRequests] = useState<HireRequest[]>([])
  const [unreadNotifications, setUnread] = useState(2)

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites])

  const toggleFavorite = useCallback(
    (id: string) => {
      const next = !favorites.includes(id)
      setFavorites((prev) => (next ? [...prev, id] : prev.filter((fav) => fav !== id)))
      return next
    },
    [favorites],
  )

  const sendMessage = useCallback((nannyId: string, text: string) => {
    const message: ChatMessage = { id: crypto.randomUUID(), from: 'me', text, time: now() }
    setChats((prev) => ({ ...prev, [nannyId]: [...(prev[nannyId] ?? []), message] }))
    window.setTimeout(() => {
      setChats((prev) => {
        const thread = prev[nannyId] ?? []
        const reply: ChatMessage = {
          id: crypto.randomUUID(),
          from: 'them',
          text: AUTO_REPLIES[thread.filter((m) => m.from === 'them').length % AUTO_REPLIES.length],
          time: now(),
        }
        return { ...prev, [nannyId]: [...thread, reply] }
      })
    }, 1400)
  }, [])

  const addRequest = useCallback((request: Omit<HireRequest, 'id' | 'status'>) => {
    setRequests((prev) => [{ ...request, id: crypto.randomUUID(), status: 'pendente' }, ...prev])
  }, [])

  const value = useMemo<AppStore>(
    () => ({
      favorites,
      isFavorite,
      toggleFavorite,
      chats,
      sendMessage,
      requests,
      addRequest,
      unreadNotifications,
      clearNotifications: () => setUnread(0),
    }),
    [favorites, isFavorite, toggleFavorite, chats, sendMessage, requests, addRequest, unreadNotifications],
  )

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext)
  if (!ctx) throw new Error('useAppStore must be used within AppStoreProvider')
  return ctx
}
