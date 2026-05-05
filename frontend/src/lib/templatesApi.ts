import { requestJson, requestNoContent } from './httpClient'
import type { PromptTemplate } from '../types/template'

export async function fetchTemplates(): Promise<PromptTemplate[]> {
  const data = await requestJson<{ templates?: PromptTemplate[] }>('/api/templates/', {
    method: 'GET',
    auth: true,
  })
  return data.templates ?? []
}

export async function createTemplate(payload: {
  title: string
  category: string
  content: string
  isFavorite: boolean
}): Promise<PromptTemplate> {
  return requestJson<PromptTemplate>('/api/templates/', {
    method: 'POST',
    auth: true,
    body: payload,
  })
}

export async function updateTemplate(
  id: number,
  payload: { title: string; category: string; content: string; isFavorite: boolean },
): Promise<PromptTemplate> {
  return requestJson<PromptTemplate>(`/api/templates/${id}/`, {
    method: 'PUT',
    auth: true,
    body: payload,
  })
}

export async function deleteTemplate(id: number): Promise<void> {
  return requestNoContent(`/api/templates/${id}/`, {
    method: 'DELETE',
    auth: true,
  })
}
