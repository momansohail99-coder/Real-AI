import { Bell, Moon, Search, Sun } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useDashboard } from '../context/DashboardContext'
import { useTheme } from '../context/ThemeContext'

export function TopBar() {
  const { user, signOut } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { chats, selectChat, setNavSection } = useDashboard()
  const [query, setQuery] = useState('')
  const [showResults, setShowResults] = useState(false)
  const userInitial = user?.name?.trim().charAt(0).toUpperCase() || 'U'
  const normalizedQuery = query.trim().toLowerCase()

  const results = useMemo(() => {
    if (!normalizedQuery) return []
    return chats
      .filter((chat) => {
        const titleMatch = chat.title.toLowerCase().includes(normalizedQuery)
        const messageMatch = chat.messages.some((msg) =>
          (msg.content ?? '').toLowerCase().includes(normalizedQuery),
        )
        return titleMatch || messageMatch
      })
      .slice(0, 6)
  }, [chats, normalizedQuery])

  const openChatResult = (chatId: string) => {
    selectChat(chatId)
    setNavSection('chat')
    setShowResults(false)
  }

  const runSearch = () => {
    if (!normalizedQuery) {
      setShowResults(false)
      return
    }
    setShowResults(true)
    if (results.length === 1) {
      openChatResult(results[0].id)
    }
  }

  return (
    <header className="dashboard-top flex items-center justify-between gap-4 border-b border-nova-border bg-nova-bg/90 px-4 py-3 backdrop-blur-md">
      <div className="flex flex-1 justify-center px-2">
        <div className="relative w-full max-w-xl">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-nova-muted"
            strokeWidth={1.75}
          />
          <input
            type="search"
            placeholder="Search chats, docs, tools..."
            aria-label="Search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setShowResults(false)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                runSearch()
              }
            }}
            className="w-full rounded-full border border-nova-border bg-nova-surface py-2.5 pl-10 pr-28 text-sm text-nova-text placeholder:text-nova-muted outline-none transition-colors focus:border-nova-accent/40"
          />
          <button
            type="button"
            onClick={runSearch}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-nova-accent px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-nova-accent-hover"
          >
            Search
          </button>
          {showResults ? (
            <div className="absolute left-0 right-0 z-10 mt-2 overflow-hidden rounded-xl border border-nova-border bg-nova-panel shadow-2xl">
              {results.length > 0 ? (
                results.map((chat) => (
                  <button
                    key={chat.id}
                    type="button"
                    onClick={() => openChatResult(chat.id)}
                    className="block w-full border-b border-nova-border px-3 py-2 text-left text-sm text-nova-text transition-colors hover:bg-nova-surface last:border-b-0"
                  >
                    {chat.title}
                  </button>
                ))
              ) : (
                <p className="px-3 py-2 text-sm text-nova-subtle">
                  No chat found for &quot;{query.trim()}&quot;
                </p>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          className="rounded-lg p-2 text-nova-subtle transition-colors hover:bg-nova-surface hover:text-nova-text"
          aria-label="Toggle theme"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? (
            <Sun className="size-5" strokeWidth={1.75} />
          ) : (
            <Moon className="size-5" strokeWidth={1.75} />
          )}
        </button>
        <button
          type="button"
          className="relative rounded-lg p-2 text-nova-subtle transition-colors hover:bg-nova-surface hover:text-nova-text"
          aria-label="Notifications"
        >
          <Bell className="size-5" strokeWidth={1.75} />
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-nova-accent" />
        </button>
        <div className="ml-1 flex items-center gap-2 rounded-lg border border-nova-border bg-nova-surface py-1 pl-1 pr-3">
          <span
            className="flex size-9 items-center justify-center rounded-md bg-gradient-to-br from-nova-accent to-violet-600 text-sm font-semibold text-white"
            aria-hidden
          >
            {userInitial}
          </span>
          <div className="hidden text-left sm:block">
            <p className="text-sm font-medium text-white">{user?.name ?? 'User'}</p>
            <p className="text-[10px] font-medium text-nova-accent">{user?.email ?? ''}</p>
          </div>
          <button
            type="button"
            className="ml-2 rounded-md border border-nova-border px-2 py-1 text-xs text-nova-subtle transition-colors hover:bg-nova-surface hover:text-nova-text"
            onClick={signOut}
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}
