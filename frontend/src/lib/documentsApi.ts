import { requestJson, requestNoContent } from './httpClient'
import type { DocumentItem } from '../types/document'

export async function fetchDocuments(): Promise<DocumentItem[]> {
  const data = await requestJson<{ documents?: DocumentItem[] }>('/api/documents/', {
    method: 'GET',
    auth: true,
  })
  return data.documents ?? []
}

export async function createDocument(payload: {
  title: string
  content: string
}): Promise<DocumentItem> {
  return requestJson<DocumentItem>('/api/documents/', {
    method: 'POST',
    auth: true,
    body: payload,
  })
}

export async function updateDocument(
  id: number,
  payload: { title: string; content: string },
): Promise<DocumentItem> {
  return requestJson<DocumentItem>(`/api/documents/${id}/`, {
    method: 'PUT',
    auth: true,
    body: payload,
  })
}

export async function deleteDocument(id: number): Promise<void> {
  return requestNoContent(`/api/documents/${id}/`, {
    method: 'DELETE',
    auth: true,
  })
}
