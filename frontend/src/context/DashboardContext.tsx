import {
  createContext,
  useCallback,
  useEffect,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { INITIAL_CHATS } from '../data/initialChats'
import { fetchChatThreads, postChat, type ChatThreadDto } from '../lib/api'
import type {
  ChatMessage,
  ChatThread,
  NavSection,
  PlanId,
  ToolId,
} from '../types/dashboard'

type DashboardContextValue = {
  navSection: NavSection
  setNavSection: (s: NavSection) => void
  chats: ChatThread[]
  activeChatId: string | null
  activeChat: ChatThread | undefined
  selectChat: (id: string) => void
  newChat: () => void
  sendMessage: (text: string) => void
  appendSuggestion: (text: string) => void
  selectedTool: ToolId | null
  selectTool: (id: ToolId | null) => void
  selectedPlan: PlanId
  setSelectedPlan: (id: PlanId) => void
  upgradeOpen: boolean
  setUpgradeOpen: (open: boolean) => void
}

const DashboardContext = createContext<DashboardContextValue | null>(null)

function newId() {
  return crypto.randomUUID()
}

function mapThreadDto(thread: ChatThreadDto): ChatThread {
  return {
    id: thread.id,
    title: thread.title,
    updatedAt: new Date(thread.updatedAt).getTime(),
    messages: thread.messages.map((msg) => ({
      id: String(msg.id),
      role: msg.role,
      content: msg.content,
    })),
  }
}

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [navSection, setNavSection] = useState<NavSection>('chat')
  const [chats, setChats] = useState<ChatThread[]>(() => [...INITIAL_CHATS])
  const [activeChatId, setActiveChatId] = useState<string | null>(
    () => INITIAL_CHATS[0]?.id ?? null,
  )
  const [selectedTool, setSelectedTool] = useState<ToolId | null>(null)
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('pro')
  const [upgradeOpen, setUpgradeOpen] = useState(false)

  useEffect(() => {
    fetchChatThreads()
      .then((threads) => {
        const mapped = threads.map(mapThreadDto)
        setChats(mapped)
        setActiveChatId(mapped[0]?.id ?? null)
      })
      .catch(() => {
        // Keep local state fallback if backend is unavailable.
      })
  }, [])

  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId),
    [chats, activeChatId],
  )

  const selectChat = useCallback((id: string) => {
    setActiveChatId(id)
    setNavSection('chat')
  }, [])

  const newChat = useCallback(() => {
    const id = `local-${newId()}`
    const thread: ChatThread = {
      id,
      title: 'New chat',
      updatedAt: Date.now(),
      messages: [],
    }
    setChats((prev) => [thread, ...prev])
    setActiveChatId(id)
    setNavSection('chat')
  }, [])

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim()
      if (!trimmed || !activeChatId) return

      const chatId = activeChatId
      const tool = selectedTool
      const backendThreadId =
        chatId && !chatId.startsWith('local-') ? chatId : undefined

      const userMsg: ChatMessage = {
        id: newId(),
        role: 'user',
        content: trimmed,
      }

      setChats((prev) =>
        prev.map((c) => {
          if (c.id !== chatId) return c
          const nextTitle =
            c.messages.length === 0
              ? trimmed.slice(0, 48) + (trimmed.length > 48 ? '…' : '')
              : c.title
          return {
            ...c,
            title: nextTitle,
            updatedAt: Date.now(),
            messages: [...c.messages, userMsg],
          }
        }),
      )

      void (async () => {
        let assistantContent: string
        let returnedThreadId: string | null = null
        try {
          const { reply, threadId } = await postChat({
            message: trimmed,
            tool: tool ?? null,
            threadId: backendThreadId,
          })
          assistantContent = reply
          returnedThreadId = threadId
        } catch (err) {
          const reason = err instanceof Error ? err.message : 'unknown_error'
          assistantContent = `AI request failed: ${reason}. Ensure backend is running and AI env vars are configured (AI_API_KEY, AI_MODEL, AI_BASE_URL).`
        }
        const replyMsg: ChatMessage = {
          id: newId(),
          role: 'assistant',
          content: assistantContent,
        }
        setChats((prev) =>
          prev.map((c) =>
            c.id === chatId
              ? {
                  ...c,
                  id: returnedThreadId ?? c.id,
                  updatedAt: Date.now(),
                  messages: [...c.messages, replyMsg],
                }
              : c,
          ),
        )
        if (returnedThreadId && activeChatId === chatId) {
          setActiveChatId(returnedThreadId)
        }
      })()
    },
    [activeChatId, selectedTool],
  )

  const appendSuggestion = useCallback(
    (text: string) => {
      sendMessage(text)
    },
    [sendMessage],
  )

  const value = useMemo<DashboardContextValue>(
    () => ({
      navSection,
      setNavSection,
      chats,
      activeChatId,
      activeChat,
      selectChat,
      newChat,
      sendMessage,
      appendSuggestion,
      selectedTool,
      selectTool: setSelectedTool,
      selectedPlan,
      setSelectedPlan,
      upgradeOpen,
      setUpgradeOpen,
    }),
    [
      navSection,
      chats,
      activeChatId,
      activeChat,
      selectChat,
      newChat,
      sendMessage,
      appendSuggestion,
      selectedTool,
      selectedPlan,
      upgradeOpen,
    ],
  )

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  const ctx = useContext(DashboardContext)
  if (!ctx) {
    throw new Error('useDashboard must be used within DashboardProvider')
  }
  return ctx
}
