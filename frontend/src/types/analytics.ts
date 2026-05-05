export type AnalyticsSummary = {
  chats: number
  messages: number
  documents: number
  templates: number
}

export type WeeklyUsagePoint = {
  day: string
  messages: number
}

export type ToolDistributionPoint = {
  tool: string
  count: number
}

export type AnalyticsOverview = {
  summary: AnalyticsSummary
  weeklyUsage: WeeklyUsagePoint[]
  toolDistribution: ToolDistributionPoint[]
}
