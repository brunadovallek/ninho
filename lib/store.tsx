'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { getSupabase } from '@/lib/supabase'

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
  loading: boolean
}

const AppStoreContext = createContext<AppStore | null>(null)

const now = () =>
  new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

const AUTO_REPLIES = [
  'Oi! Obrigada pela mensagem. Fico feliz com o interesse.',
  'Claro! Podemos combinar uma conversa por vídeo para nos conhecermos melhor.',
  'Tenho disponibilidade sim. Qual a idade do pequeno e a rotina de vocês?',
]

const FAVORITES_ROW_ID = 'me'

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([])
  const [chats, setChats] = useState<Record<string, ChatMessage[]>>({})
  const [requests, setRequests] = useState<HireRequest[]>([])
  const [unreadNotifications, setUnread] = useState(2)
  const [loading, setLoading] = useState(true)
  const replyTimers = useRef<number[]>([])

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      const [favResult, chatResult, requestResult] = await Promise.all([
        getSupabase().from('favorites').select('nanny_ids').eq('id', FAVORITES_ROW_ID).maybeSingle(),
        getSupabase().from('chat_messages').select('id, nanny_id, sender, text, time').order('created_at', { ascending: true }),
        getSupabase()
          .from('hire_requests')
          .select('id, nanny_id, date, period, hours, notes, status')
          .order('created_at', { ascending: false }),
      ])

      if (cancelled) return

      if (!favResult.error && favResult.data) {
        setFavorites(favResult.data.nanny_ids ?? [])
      }

      if (!chatResult.error && chatResult.data) {
        const threads: Record<string, ChatMessage[]> = {}
        for (const row of chatResult.data) {
          ;(threads[row.nanny_id] ??= []).push({
            id: row.id,
            from: row.sender,
            text: row.text,
            time: row.time,
          })
        }
        setChats(threads)
      }

      if (!requestResult.error && requestResult.data) {
        setRequests(
          requestResult.data.map((row) => ({
            id: row.id,
            nannyId: row.nanny_id,
            date: row.date,
            period: row.period,
            hours: row.hours,
            notes: row.notes ?? '',
            status: 'pendente' as const,
          })),
        )
      }

      setLoading(false)
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => () => replyTimers.current.forEach((t) => window.clearTimeout(t)), [])

  const toggleFavorite = useCallback(
    (id: string) => {
      let next = false
      setFavorites((prev) => {
        next = !prev.includes(id)
        const updated = next ? [...prev, id] : prev.filter((fav) => fav !== id)
        getSupabase()
          .from('favorites')
          .upsert({ id: FAVORITES_ROW_ID, nanny_ids: updated, updated_at: new Date().toISOString() })
        return updated
      })
      return next
    },
    [],
  )

  const sendMessage = useCallback((nannyId: string, text: string) => {
    const message: ChatMessage = { id: crypto.randomUUID(), from: 'me', text, time: now() }
    setChats((prev) => ({ ...prev, [nannyId]: [...(prev[nannyId] ?? []), message] }))
    getSupabase()
      .from('chat_messages')
      .insert({ nanny_id: nannyId, sender: 'me', text: message.text, time: message.time })
      .then(({ data }) => {
        if (data && data[0]) {
          const realId = data[0].id as string
          setChats((prev) => ({
            ...prev,
            [nannyId]: (prev[nannyId] ?? []).map((m) =>
              m.id === message.id ? { ...m, id: realId } : m,
            ),
          }))
        }
      })

    const timer = window.setTimeout(() => {
      const reply: ChatMessage = {
        id: crypto.randomUUID(),
        from: 'them',
        text: AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)],
        time: now(),
      }
      getSupabase()
        .from('chat_messages')
        .insert({ nanny_id: nannyId, sender: 'them', text: reply.text, time: reply.time })
      setChats((prev) => ({ ...prev, [nannyId]: [...(prev[nannyId] ?? []), reply] }))
    }, 1400)
    replyTimers.current.push(timer)
  }, [])

  const addRequest = useCallback((request: Omit<HireRequest, 'id' | 'status'>) => {
    const localId = crypto.randomUUID()
    setRequests((prev) => [{ ...request, id: localId, status: 'pendente' }, ...prev])
    getSupabase()
      .from('hire_requests')
      .insert({
        nanny_id: request.nannyId,
        date: request.date,
        period: request.period,
        hours: request.hours,
        notes: request.notes,
      })
      .select('id')
      .then(({ data }) => {
        if (data && data[0]) {
          const realId = data[0].id as string
          setRequests((prev) =>
            prev.map((r) => (r.id === localId ? { ...r, id: realId } : r)),
          )
        }
      })
  }, [])

  const value = useMemo<AppStore>(
    () => ({
      favorites,
      isFavorite: (id: string) => favorites.includes(id),
      toggleFavorite,
      chats,
      sendMessage,
      requests,
      addRequest,
      unreadNotifications,
      clearNotifications: () => setUnread(0),
      loading,
    }),
    [favorites, toggleFavorite, chats, sendMessage, requests, addRequest, unreadNotifications, loading],
  )

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext)
  if (!ctx) throw new Error('useAppStore must be used within AppStoreProvider')
  return ctx
}
