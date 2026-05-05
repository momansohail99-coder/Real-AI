import { useEffect, useState } from 'react'
import { fetchToolExecutions, fetchTools, runTool } from '../lib/toolsApi'
import type { ToolCatalogItem, ToolExecution } from '../types/tool'
import '../styles/tools.css'

export function ToolsSection() {
  const [tools, setTools] = useState<ToolCatalogItem[]>([])
  const [executions, setExecutions] = useState<ToolExecution[]>([])
  const [selectedTool, setSelectedTool] = useState<string>('writer')
  const [prompt, setPrompt] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([fetchTools(), fetchToolExecutions()])
      .then(([toolData, executionData]) => {
        setTools(toolData)
        setExecutions(executionData)
        if (toolData[0]) setSelectedTool(toolData[0].id)
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'tools_load_failed')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])

  const onRunTool = async () => {
    if (!prompt.trim()) return
    setIsRunning(true)
    setError(null)
    try {
      const execution = await runTool({ tool: selectedTool, prompt: prompt.trim() })
      setExecutions((prev) => [execution, ...prev])
      setPrompt('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'tool_run_failed')
    } finally {
      setIsRunning(false)
    }
  }

  if (isLoading) {
    return <main className="dashboard-main tools-page">Loading tools...</main>
  }

  return (
    <main className="dashboard-main tools-page">
      <div className="tools-wrap">
        <section className="tools-panel">
          <h2 className="tools-title">AI Tools</h2>
          <div className="tools-grid">
            {tools.map((tool) => (
              <button
                key={tool.id}
                className={`tool-card ${selectedTool === tool.id ? 'active' : ''}`}
                onClick={() => setSelectedTool(tool.id)}
              >
                <p className="tool-card-name">{tool.name}</p>
                <p className="tool-card-desc">{tool.description}</p>
              </button>
            ))}
          </div>
          <textarea
            className="tools-prompt"
            placeholder="Enter prompt for selected tool..."
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
          />
          <button className="tools-run-btn" onClick={onRunTool} disabled={isRunning}>
            {isRunning ? 'Running...' : 'Run tool'}
          </button>
          {error ? <p className="tools-error">{error}</p> : null}
        </section>

        <section className="tools-history">
          <h3 className="tools-history-title">Execution History</h3>
          <div className="tools-history-list">
            {executions.map((item) => (
              <article key={item.id} className="tools-history-item">
                <p className="tools-history-tool">{item.tool}</p>
                <p className="tools-history-prompt">{item.prompt}</p>
                <p className="tools-history-response">{item.response}</p>
              </article>
            ))}
            {executions.length === 0 ? (
              <p className="tools-empty">No executions yet.</p>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  )
}
