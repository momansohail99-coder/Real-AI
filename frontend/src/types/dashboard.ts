export type NavSection =
  | 'dashboard'
  | 'chat'
  | 'plans'
  | 'billing'
  | 'documents'
  | 'tools'
  | 'templates'
  | 'analytics'
  | 'settings'

export type IdeaBlock = {
  emoji: string
  title: string
  text: string
}

export type ChatMessage =
  | { id: string; role: 'user'; content: string }
  | {
      id: string
      role: 'assistant'
      intro?: string
      ideas?: IdeaBlock[]
      content?: string
    }

export type ChatThread = {
  id: string
  title: string
  updatedAt: number
  messages: ChatMessage[]
}

export type ToolId = 'writer' | 'image' | 'code' | 'data'

export type PlanId = 'starter' | 'pro' | 'business'
