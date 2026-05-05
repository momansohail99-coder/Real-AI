import { requestJson } from './httpClient'
import type { ToolCatalogItem, ToolExecution } from '../types/tool'

export async function fetchTools(): Promise<ToolCatalogItem[]> {
  const data = await requestJson<{ tools?: ToolCatalogItem[] }>('/api/tools/', {
    method: 'GET',
  })
  return data.tools ?? []
}

export async function fetchToolExecutions(): Promise<ToolExecution[]> {
  const data = await requestJson<{ executions?: ToolExecution[] }>(
    '/api/tools/executions/',
    {
      method: 'GET',
      auth: true,
    },
  )
  return data.executions ?? []
}

export async function runTool(payload: {
  tool: string
  prompt: string
}): Promise<ToolExecution> {
  return requestJson<ToolExecution>('/api/tools/run/', {
    method: 'POST',
    auth: true,
    body: payload,
  })
}
