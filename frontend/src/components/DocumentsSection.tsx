import { useEffect, useMemo, useState } from 'react'
import {
  createDocument,
  deleteDocument,
  fetchDocuments,
  updateDocument,
} from '../lib/documentsApi'
import type { DocumentItem } from '../types/document'
import '../styles/documents.css'

export function DocumentsSection() {
  const [documents, setDocuments] = useState<DocumentItem[]>([])
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchDocuments()
      .then((docs) => {
        setDocuments(docs)
        if (docs[0]) {
          setSelectedId(docs[0].id)
          setTitle(docs[0].title)
          setContent(docs[0].content)
        }
        setError(null)
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'documents_load_failed')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])

  const selected = useMemo(
    () => documents.find((doc) => doc.id === selectedId) ?? null,
    [documents, selectedId],
  )

  const selectDoc = (doc: DocumentItem) => {
    setSelectedId(doc.id)
    setTitle(doc.title)
    setContent(doc.content)
  }

  const onCreate = async () => {
    if (!newTitle.trim()) return
    setIsSaving(true)
    setError(null)
    try {
      const created = await createDocument({ title: newTitle.trim(), content: '' })
      setDocuments((prev) => [created, ...prev])
      setNewTitle('')
      selectDoc(created)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'document_create_failed')
    } finally {
      setIsSaving(false)
    }
  }

  const onSave = async () => {
    if (!selected || !title.trim()) return
    setIsSaving(true)
    setError(null)
    try {
      const updated = await updateDocument(selected.id, {
        title: title.trim(),
        content,
      })
      setDocuments((prev) =>
        prev.map((doc) => (doc.id === updated.id ? updated : doc)),
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'document_save_failed')
    } finally {
      setIsSaving(false)
    }
  }

  const onDelete = async () => {
    if (!selected) return
    setIsSaving(true)
    setError(null)
    try {
      await deleteDocument(selected.id)
      const next = documents.filter((doc) => doc.id !== selected.id)
      setDocuments(next)
      if (next[0]) {
        selectDoc(next[0])
      } else {
        setSelectedId(null)
        setTitle('')
        setContent('')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'document_delete_failed')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return <main className="dashboard-main documents-page">Loading documents...</main>
  }

  return (
    <main className="dashboard-main documents-page">
      <div className="documents-layout">
        <aside className="documents-list">
          <h2 className="documents-heading">Documents</h2>
          <div className="documents-create-row">
            <input
              className="documents-input"
              placeholder="New document title"
              value={newTitle}
              onChange={(event) => setNewTitle(event.target.value)}
            />
            <button className="documents-btn" onClick={onCreate} disabled={isSaving}>
              Add
            </button>
          </div>
          <div className="documents-items">
            {documents.map((doc) => (
              <button
                key={doc.id}
                className={`documents-item ${selectedId === doc.id ? 'active' : ''}`}
                onClick={() => selectDoc(doc)}
              >
                {doc.title}
              </button>
            ))}
          </div>
        </aside>

        <section className="documents-editor">
          {error ? <p className="documents-error">{error}</p> : null}
          {!selected ? (
            <p className="documents-empty">Create a document to get started.</p>
          ) : (
            <>
              <input
                className="documents-title-input"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
              <textarea
                className="documents-textarea"
                value={content}
                onChange={(event) => setContent(event.target.value)}
                placeholder="Write your content..."
              />
              <div className="documents-actions">
                <button className="documents-btn" onClick={onSave} disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Save'}
                </button>
                <button
                  className="documents-btn documents-btn-danger"
                  onClick={onDelete}
                  disabled={isSaving}
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  )
}
