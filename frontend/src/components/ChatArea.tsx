import {
  Bot,
  Copy,
  Image as ImageIcon,
  Paperclip,
  Send,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Zap,
} from 'lucide-react'
import { useCallback, useState } from 'react'
import { useDashboard } from '../context/DashboardContext'
import type { ChatMessage, ToolId } from '../types/dashboard'

const TOOL_LABEL: Record<ToolId, string> = {
  writer: 'AI Writer',
  image: 'Image Gen',
  code: 'Code Helper',
  data: 'Data Analyzer',
}

const SUGGESTIONS = [
  'Explain Quantum Computing',
  'Write a Python script',
  'Summarize this quarter',
]

function assistantPlainText(m: Extract<ChatMessage, { role: 'assistant' }>) {
  if (m.ideas?.length) {
    const lines = m.ideas.map(
      (idea, i) =>
        `${i + 1}. ${idea.emoji} ${idea.title}: ${idea.text}`,
    )
    return [m.intro, ...lines].filter(Boolean).join('\n')
  }
  return m.content ?? ''
}

export function ChatArea() {
  const {
    activeChat,
    sendMessage,
    appendSuggestion,
    selectedTool,
    selectTool,
  } = useDashboard()
  const [draft, setDraft] = useState('')

  const submit = useCallback(() => {
    sendMessage(draft)
    setDraft('')
  }, [draft, sendMessage])

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        submit()
      }
    },
    [submit],
  )

  const copyAssistant = useCallback((m: ChatMessage) => {
    if (m.role !== 'assistant') return
    const text = assistantPlainText(m)
    void navigator.clipboard.writeText(text)
  }, [])

  const messages = activeChat?.messages ?? []

  return (
    <main className="dashboard-main flex min-h-0 flex-col bg-nova-bg">
      <div className="dashboard-main-inner flex flex-1 flex-col overflow-y-auto px-4 py-6 sm:px-8">
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6">
          {messages.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 py-16 text-center">
              <p className="text-sm font-medium text-nova-text">
                Start a new conversation
              </p>
              <p className="max-w-sm text-sm text-nova-muted">
                Type below or pick a suggestion. Use the right sidebar to choose
                a tool before you send.
              </p>
            </div>
          ) : (
            messages.map((m) =>
              m.role === 'user' ? (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-nova-accent px-4 py-3 text-sm leading-relaxed text-white shadow-lg shadow-nova-accent/20">
                    {m.content}
                  </div>
                </div>
              ) : (
                <div
                  key={m.id}
                  className="rounded-2xl border border-nova-border bg-nova-ai-card p-5 shadow-xl"
                >
                  <div className="mb-4 flex items-center gap-2">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-nova-surface text-nova-accent">
                      <Bot className="size-4" strokeWidth={1.75} />
                    </span>
                    <span className="text-sm font-semibold text-white">
                      NOVA
                    </span>
                  </div>
                  {m.intro ? (
                    <p className="mb-4 text-sm text-nova-subtle">{m.intro}</p>
                  ) : null}
                  {m.ideas && m.ideas.length > 0 ? (
                    <ol className="space-y-4">
                      {m.ideas.map((item, i) => (
                        <li key={item.title} className="flex gap-3 text-sm">
                          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-nova-surface text-xs font-semibold text-nova-accent">
                            {i + 1}
                          </span>
                          <div>
                            <p className="font-semibold text-nova-text">
                              <span className="mr-1.5">{item.emoji}</span>
                              {item.title}
                            </p>
                            <p className="mt-1 leading-relaxed text-nova-subtle">
                              {item.text}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <div className="whitespace-pre-wrap text-sm leading-relaxed text-nova-subtle">
                      {m.content}
                    </div>
                  )}
                  <div className="mt-5 flex gap-2 border-t border-nova-border pt-4">
                    <button
                      type="button"
                      className="rounded-lg p-2 text-nova-muted transition-colors hover:bg-nova-surface hover:text-nova-text"
                      aria-label="Copy"
                      onClick={() => copyAssistant(m)}
                    >
                      <Copy className="size-4" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      className="rounded-lg p-2 text-nova-muted transition-colors hover:bg-nova-surface hover:text-nova-text"
                      aria-label="Good response"
                    >
                      <ThumbsUp className="size-4" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      className="rounded-lg p-2 text-nova-muted transition-colors hover:bg-nova-surface hover:text-nova-text"
                      aria-label="Bad response"
                    >
                      <ThumbsDown className="size-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              ),
            )
          )}
        </div>
      </div>

      <div className="border-t border-nova-border bg-nova-panel/50 px-4 py-4 sm:px-8">
        <div className="mx-auto w-full max-w-3xl">
          {selectedTool ? (
            <div className="mb-2 flex items-center justify-between gap-2 rounded-lg border border-nova-accent/25 bg-nova-accent-soft px-3 py-2 text-xs text-nova-text">
              <span>
                Tool:{' '}
                <span className="font-semibold">{TOOL_LABEL[selectedTool]}</span>{' '}
                — applies to your next send.
              </span>
              <button
                type="button"
                className="shrink-0 font-medium text-nova-accent hover:underline"
                onClick={() => selectTool(null)}
              >
                Clear
              </button>
            </div>
          ) : null}
          <div className="mb-3 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                className="rounded-full border border-nova-border bg-nova-surface px-3 py-1.5 text-xs font-medium text-nova-subtle transition-colors hover:border-nova-accent/35 hover:text-nova-text"
                onClick={() => appendSuggestion(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="chat-input-wrap flex items-end gap-2 rounded-2xl border border-nova-border bg-nova-surface p-2 transition-shadow">
            <div className="flex shrink-0 gap-1 pb-1 pl-1">
              <button
                type="button"
                className="rounded-lg p-2 text-nova-muted hover:bg-nova-elevated hover:text-nova-text"
                aria-label="Attach file"
              >
                <Paperclip className="size-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                className="rounded-lg p-2 text-nova-muted hover:bg-nova-elevated hover:text-nova-text"
                aria-label="Attach image"
              >
                <ImageIcon className="size-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                className="rounded-lg p-2 text-nova-muted hover:bg-nova-elevated hover:text-nova-text"
                aria-label="Enhance prompt"
              >
                <Zap className="size-4" strokeWidth={1.75} />
              </button>
            </div>
            <textarea
              rows={1}
              placeholder="Ask me anything..."
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={onKeyDown}
              className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent py-3 text-sm text-nova-text placeholder:text-nova-muted outline-none"
            />
            <button
              type="button"
              className="mb-0.5 flex size-11 shrink-0 items-center justify-center rounded-full bg-nova-accent text-white shadow-md shadow-nova-accent/30 transition-colors hover:bg-nova-accent-hover disabled:opacity-40"
              aria-label="Send message"
              disabled={!draft.trim()}
              onClick={submit}
            >
              <Send className="size-4" strokeWidth={1.75} />
            </button>
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-nova-muted">
            <Sparkles className="size-3 shrink-0" />
            NOVA can make mistakes. Consider checking important information.
          </p>
        </div>
      </div>
    </main>
  )
}
