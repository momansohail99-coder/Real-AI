import {
  BarChart2,
  Bot,
  CreditCard,
  FileText,
  LayoutDashboard,
  LayoutTemplate,
  MessageSquare,
  Plus,
  Settings,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { useMemo } from 'react'
import { useDashboard } from '../context/DashboardContext'
import type { NavSection } from '../types/dashboard'
import { formatRelativeFromMs } from '../utils/formatRelativeTime'
import { NavItem } from './NavItem'

const NAV: {
  section: NavSection
  label: string
  icon: typeof LayoutDashboard
}[] = [
  { section: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { section: 'chat', label: 'AI Chat', icon: MessageSquare },
  { section: 'documents', label: 'Documents', icon: FileText },
  { section: 'tools', label: 'AI Tools', icon: Wrench },
  { section: 'templates', label: 'Templates', icon: LayoutTemplate },
  { section: 'analytics', label: 'Analytics', icon: BarChart2 },
  { section: 'billing', label: 'Billing', icon: CreditCard },
  { section: 'settings', label: 'Settings', icon: Settings },
]

export function LeftSidebar() {
  const {
    navSection,
    setNavSection,
    chats,
    activeChatId,
    selectChat,
    newChat,
  } = useDashboard()

  const orderedChats = useMemo(
    () => [...chats].sort((a, b) => b.updatedAt - a.updatedAt),
    [chats],
  )

  return (
    <aside className="dashboard-left flex min-h-0 flex-col overflow-y-auto border-r border-nova-border bg-nova-panel px-4 py-5">
      <div className="mb-6 flex items-center gap-2 px-1">
        <span className="flex size-9 items-center justify-center rounded-lg bg-nova-accent-soft text-nova-accent">
          <Bot className="size-5" strokeWidth={1.75} />
        </span>
        <div className="leading-tight">
          <p className="text-xs font-semibold tracking-wide text-nova-muted">
            NOVA
          </p>
          <p className="text-sm font-semibold text-white">AI COPILOT</p>
        </div>
      </div>

      <button
        type="button"
        onClick={newChat}
        className="mb-6 flex w-full items-center justify-center gap-2 rounded-xl bg-nova-accent py-3 text-sm font-semibold text-white shadow-lg shadow-nova-accent/25 transition-colors hover:bg-nova-accent-hover"
      >
        <Plus className="size-4" strokeWidth={2.5} />
        New Chat
      </button>

      <nav className="flex flex-col gap-0.5" aria-label="Primary">
        {NAV.map((item) => (
          <NavItem
            key={item.section}
            icon={item.icon}
            label={item.label}
            active={navSection === item.section}
            onClick={() => setNavSection(item.section)}
          />
        ))}
      </nav>

      <p className="mb-2 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-nova-muted">
        Recent Chats
      </p>
      <ul className="flex min-h-0 flex-col gap-1 overflow-y-auto">
        {orderedChats.map((c) => {
          const isActive = activeChatId === c.id && navSection === 'chat'
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => selectChat(c.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  isActive
                    ? 'bg-nova-accent-soft text-white'
                    : 'text-nova-subtle hover:bg-nova-surface hover:text-nova-text'
                }`}
              >
                <span className="truncate">{c.title}</span>
                <span className="shrink-0 text-xs text-nova-muted">
                  {formatRelativeFromMs(c.updatedAt)}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-auto rounded-xl border border-nova-border bg-gradient-to-br from-nova-surface to-nova-panel p-4 pt-5">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="size-5 text-nova-accent" strokeWidth={1.75} />
          <p className="text-sm font-semibold text-white">Upgrade to Pro</p>
        </div>
        <p className="mb-4 text-xs leading-relaxed text-nova-muted">
          Unlock advanced models, priority speed, and team features.
        </p>
        <button
          type="button"
          onClick={() => {
            setNavSection('plans')
          }}
          className="w-full rounded-lg bg-nova-accent py-2.5 text-xs font-semibold text-white transition-colors hover:bg-nova-accent-hover"
        >
          Upgrade Now
        </button>
      </div>
    </aside>
  )
}
