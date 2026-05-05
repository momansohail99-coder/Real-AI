import {
  BarChart3,
  CreditCard,
  MessageSquare,
  Settings,
  Sparkles,
  Wand2,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useDashboard } from '../context/DashboardContext'
import { fetchDashboardOverview } from '../lib/dashboardApi'
import { getAuthToken } from '../lib/authStorage'
import type { NavSection, ToolId } from '../types/dashboard'
import { formatRelativeFromMs } from '../utils/formatRelativeTime'

const QUICK_ACTIONS: Array<{
  label: string
  icon: typeof MessageSquare
  onClick: (
    setNavSection: (section: NavSection) => void,
    newChat: () => void,
  ) => void
}> = [
  {
    label: 'New Chat',
    icon: MessageSquare,
    onClick: (_setNavSection, newChat) => newChat(),
  },
  {
    label: 'Plans',
    icon: Sparkles,
    onClick: (setNavSection) => setNavSection('plans'),
  },
  {
    label: 'Billing',
    icon: CreditCard,
    onClick: (setNavSection) => setNavSection('billing'),
  },
  {
    label: 'Analytics',
    icon: BarChart3,
    onClick: (setNavSection) => setNavSection('analytics'),
  },
  {
    label: 'Settings',
    icon: Settings,
    onClick: (setNavSection) => setNavSection('settings'),
  },
]

const TOOL_SHORTCUTS: Array<{ id: ToolId; label: string }> = [
  { id: 'writer', label: 'Writer' },
  { id: 'image', label: 'Image' },
  { id: 'code', label: 'Code' },
  { id: 'data', label: 'Data' },
]

export function DashboardHome() {
  const {
    chats,
    selectedTool,
    selectTool,
    selectChat,
    setNavSection,
    newChat,
  } = useDashboard()

  const orderedChats = useMemo(
    () => [...chats].sort((a, b) => b.updatedAt - a.updatedAt),
    [chats],
  )
  const [overview, setOverview] = useState<{
    totalUsers: number
    activePlan: string
    activePlanPrice: string
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const token = getAuthToken()
    if (!token) {
      setLoading(false)
      setError('missing_auth_token')
      return
    }

    fetchDashboardOverview(token)
      .then((data) => {
        setOverview({
          totalUsers: data.totalUsers,
          activePlan: data.activePlan,
          activePlanPrice: data.activePlanPrice,
        })
        setError(null)
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'dashboard_load_failed')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  return (
    <main className="dashboard-main bg-nova-bg px-4 py-6 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-xl border border-nova-border bg-nova-surface p-4">
            <p className="text-xs uppercase tracking-wide text-nova-muted">Chats</p>
            <p className="mt-2 text-2xl font-semibold text-white">{chats.length}</p>
          </article>
          <article className="rounded-xl border border-nova-border bg-nova-surface p-4">
            <p className="text-xs uppercase tracking-wide text-nova-muted">
              Total Users
            </p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {loading ? '...' : (overview?.totalUsers ?? 0)}
            </p>
          </article>
          <article className="rounded-xl border border-nova-border bg-nova-surface p-4">
            <p className="text-xs uppercase tracking-wide text-nova-muted">
              Active Plan
            </p>
            <p className="mt-2 text-2xl font-semibold capitalize text-white">
              {loading ? '...' : (overview?.activePlan ?? 'starter')}
            </p>
          </article>
          <article className="rounded-xl border border-nova-border bg-nova-surface p-4">
            <p className="text-xs uppercase tracking-wide text-nova-muted">
              Plan Price
            </p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {loading ? '...' : (overview?.activePlanPrice ?? '$0/mo')}
            </p>
          </article>
        </section>

        {error ? (
          <section className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-200">
            Dashboard backend error: {error}
          </section>
        ) : null}

        <section className="rounded-xl border border-nova-border bg-nova-surface p-4">
          <h2 className="mb-3 text-sm font-semibold text-white">Quick Actions</h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon
              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => action.onClick(setNavSection, newChat)}
                  className="flex items-center gap-2 rounded-lg border border-nova-border bg-nova-panel px-3 py-2 text-sm text-nova-text transition-colors hover:bg-nova-elevated"
                >
                  <Icon className="size-4 text-nova-accent" />
                  {action.label}
                </button>
              )
            })}
          </div>
        </section>

        <section className="rounded-xl border border-nova-border bg-nova-surface p-4">
          <h2 className="mb-3 text-sm font-semibold text-white">Launch Tool In Chat</h2>
          <div className="flex flex-wrap gap-2">
            {TOOL_SHORTCUTS.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => {
                  selectTool(tool.id)
                  setNavSection('chat')
                }}
                className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                  selectedTool === tool.id
                    ? 'bg-nova-accent text-white'
                    : 'border border-nova-border bg-nova-panel text-nova-text hover:bg-nova-elevated'
                }`}
              >
                <Wand2 className="mr-1 inline size-4" />
                {tool.label}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-nova-border bg-nova-surface p-4">
          <h2 className="mb-3 text-sm font-semibold text-white">Recent Chats</h2>
          <div className="grid gap-2">
            {orderedChats.slice(0, 8).map((chat) => (
              <button
                key={chat.id}
                type="button"
                onClick={() => selectChat(chat.id)}
                className="flex items-center justify-between rounded-lg border border-nova-border bg-nova-panel px-3 py-2 text-left transition-colors hover:bg-nova-elevated"
              >
                <span className="truncate text-sm text-nova-text">{chat.title}</span>
                <span className="ml-3 shrink-0 text-xs text-nova-muted">
                  {formatRelativeFromMs(chat.updatedAt)}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
