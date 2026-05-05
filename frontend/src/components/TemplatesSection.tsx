import { useEffect, useMemo, useState } from 'react'
import {
  createTemplate,
  deleteTemplate,
  fetchTemplates,
  updateTemplate,
} from '../lib/templatesApi'
import type { PromptTemplate } from '../types/template'
import '../styles/templates.css'

export function TemplatesSection() {
  const [templates, setTemplates] = useState<PromptTemplate[]>([])
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('general')
  const [content, setContent] = useState('')
  const [isFavorite, setIsFavorite] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetchTemplates()
      .then((data) => {
        setTemplates(data)
        if (data[0]) {
          selectTemplate(data[0])
        }
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'templates_load_failed')
      })
      .finally(() => setIsLoading(false))
  }, [])

  const selected = useMemo(
    () => templates.find((item) => item.id === selectedId) ?? null,
    [templates, selectedId],
  )

  const selectTemplate = (template: PromptTemplate) => {
    setSelectedId(template.id)
    setTitle(template.title)
    setCategory(template.category)
    setContent(template.content)
    setIsFavorite(template.isFavorite)
  }

  const onCreate = async () => {
    if (!newTitle.trim()) return
    setIsSaving(true)
    setError(null)
    try {
      const created = await createTemplate({
        title: newTitle.trim(),
        category: 'general',
        content: 'Write your template prompt here...',
        isFavorite: false,
      })
      setTemplates((prev) => [created, ...prev])
      setNewTitle('')
      selectTemplate(created)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'template_create_failed')
    } finally {
      setIsSaving(false)
    }
  }

  const onSave = async () => {
    if (!selected || !title.trim() || !content.trim()) return
    setIsSaving(true)
    setError(null)
    try {
      const updated = await updateTemplate(selected.id, {
        title: title.trim(),
        category: category.trim() || 'general',
        content: content.trim(),
        isFavorite,
      })
      setTemplates((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item)),
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'template_save_failed')
    } finally {
      setIsSaving(false)
    }
  }

  const onDelete = async () => {
    if (!selected) return
    setIsSaving(true)
    setError(null)
    try {
      await deleteTemplate(selected.id)
      const next = templates.filter((item) => item.id !== selected.id)
      setTemplates(next)
      if (next[0]) {
        selectTemplate(next[0])
      } else {
        setSelectedId(null)
        setTitle('')
        setCategory('general')
        setContent('')
        setIsFavorite(false)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'template_delete_failed')
    } finally {
      setIsSaving(false)
    }
  }

  const onUseTemplate = async () => {
    if (!content.trim()) return
    await navigator.clipboard.writeText(content.trim())
    setCopied(true)
    setTimeout(() => setCopied(false), 1300)
  }

  if (isLoading) {
    return <main className="dashboard-main templates-page">Loading templates...</main>
  }

  return (
    <main className="dashboard-main templates-page">
      <div className="templates-layout">
        <aside className="templates-list">
          <h2 className="templates-heading">Templates</h2>
          <div className="templates-create-row">
            <input
              className="templates-input"
              placeholder="New template title"
              value={newTitle}
              onChange={(event) => setNewTitle(event.target.value)}
            />
            <button className="templates-btn" onClick={onCreate} disabled={isSaving}>
              Add
            </button>
          </div>
          <div className="templates-items">
            {templates.map((item) => (
              <button
                key={item.id}
                className={`templates-item ${selectedId === item.id ? 'active' : ''}`}
                onClick={() => selectTemplate(item)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </aside>

        <section className="templates-editor">
          {error ? <p className="templates-error">{error}</p> : null}
          {!selected ? (
            <p className="templates-empty">Create a template to get started.</p>
          ) : (
            <>
              <input
                className="templates-title-input"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
              <input
                className="templates-input"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                placeholder="Category"
              />
              <textarea
                className="templates-textarea"
                value={content}
                onChange={(event) => setContent(event.target.value)}
                placeholder="Template content..."
              />
              <label className="templates-favorite">
                <input
                  type="checkbox"
                  checked={isFavorite}
                  onChange={(event) => setIsFavorite(event.target.checked)}
                />
                Favorite template
              </label>
              <div className="templates-actions">
                <button className="templates-btn" onClick={onSave} disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Save'}
                </button>
                <button className="templates-btn" onClick={onUseTemplate}>
                  {copied ? 'Copied' : 'Use Template'}
                </button>
                <button
                  className="templates-btn templates-btn-danger"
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
