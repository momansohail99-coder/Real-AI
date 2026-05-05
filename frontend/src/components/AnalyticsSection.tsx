import { useEffect, useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { fetchAnalyticsOverview } from '../lib/analyticsApi'
import type { AnalyticsOverview } from '../types/analytics'
import '../styles/analytics.css'

const COLORS = ['#7c3aed', '#06b6d4', '#22c55e', '#f59e0b']

export function AnalyticsSection() {
  const [data, setData] = useState<AnalyticsOverview | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchAnalyticsOverview()
      .then((next) => {
        setData(next)
        setError(null)
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'analytics_load_failed')
      })
      .finally(() => setIsLoading(false))
  }, [])

  const summaryCards = useMemo(() => {
    if (!data) return []
    return [
      { label: 'Chats', value: data.summary.chats },
      { label: 'Messages', value: data.summary.messages },
      { label: 'Documents', value: data.summary.documents },
      { label: 'Templates', value: data.summary.templates },
    ]
  }, [data])

  if (isLoading) {
    return <main className="dashboard-main analytics-page">Loading analytics...</main>
  }

  return (
    <main className="dashboard-main analytics-page">
      <div className="analytics-wrap">
        <h1 className="analytics-title">Analytics</h1>
        {error ? <p className="analytics-error">{error}</p> : null}

        <section className="analytics-cards">
          {summaryCards.map((card) => (
            <article key={card.label} className="analytics-card">
              <p className="analytics-card-label">{card.label}</p>
              <p className="analytics-card-value">{card.value}</p>
            </article>
          ))}
        </section>

        <section className="analytics-charts">
          <article className="analytics-chart-card">
            <h2>Weekly Messages</h2>
            <div className="analytics-chart-area">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.weeklyUsage ?? []}>
                  <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="messages" radius={[6, 6, 0, 0]} animationDuration={900}>
                    {(data?.weeklyUsage ?? []).map((entry, index) => (
                      <Cell key={entry.day} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </article>

          <article className="analytics-chart-card">
            <h2>Tool Distribution</h2>
            <div className="analytics-chart-area">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data?.toolDistribution ?? []}
                    dataKey="count"
                    nameKey="tool"
                    innerRadius={55}
                    outerRadius={88}
                    animationDuration={900}
                  >
                    {(data?.toolDistribution ?? []).map((entry, index) => (
                      <Cell key={entry.tool} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </article>
        </section>
      </div>
    </main>
  )
}
