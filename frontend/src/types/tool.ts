export type ToolCatalogItem = {
  id: 'writer' | 'image' | 'code' | 'data'
  name: string
  description: string
}

export type ToolExecution = {
  id: number
  tool: string
  prompt: string
  response: string
  createdAt: string
}
