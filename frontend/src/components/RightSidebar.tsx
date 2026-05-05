import { BarChart3, Code2, ImageIcon, PenLine } from 'lucide-react'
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
import { useDashboard } from '../context/DashboardContext'
import type { ToolId } from '../types/dashboard'
import { ToolCard } from './ToolCard'

const TOOLS: {
  id: ToolId
  icon: typeof PenLine
  label: string
  iconClass: string
}[] = [
  { id: 'writer', icon: PenLine, label: 'AI Writer', iconClass: 'bg-violet-500' },
  { id: 'image', icon: ImageIcon, label: 'Image Gen', iconClass: 'bg-fuchsia-500' },
  { id: 'code', icon: Code2, label: 'Code Helper', iconClass: 'bg-emerald-500' },
  {
    id: 'data',
    icon: BarChart3,
    label: 'Data Analyzer',
    iconClass: 'bg-sky-500',
  },
]

const DONUT = [
  { name: 'score', value: 87 },
  { name: 'rest', value: 13 },
]

const WEEK_USAGE = [
  { day: 'Mon', h: 1.1 },
  { day: 'Tue', h: 1.4 },
  { day: 'Wed', h: 0.9 },
  { day: 'Thu', h: 1.8 },
  { day: 'Fri', h: 2.75, active: true },
  { day: 'Sat', h: 0.5 },
  { day: 'Sun', h: 0.4 },
]

function UsageTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ payload: (typeof WEEK_USAGE)[number] }>
}) {
  if (!active || !payload?.length) return null
  const row = payload[0].payload
  const whole = Math.floor(row.h)
  const mins = Math.round((row.h - whole) * 60)
  return (
    <div className="rounded-lg border border-nova-border bg-nova-elevated px-2 py-1 text-xs text-white shadow-lg">
      {row.day}: {whole}h {mins}m
    </div>
  )
}

export function RightSidebar() {
  const { selectedTool, selectTool } = useDashboard()

  return (
    <aside className="dashboard-right flex min-h-0 flex-col gap-5 overflow-y-auto border-l border-nova-border bg-nova-panel px-4 py-5">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-nova-muted">
          AI Tools
        </p>
        <div className="grid grid-cols-2 gap-3">
          {TOOLS.map((t) => (
            <ToolCard
              key={t.id}
              icon={t.icon}
              label={t.label}
              iconClass={t.iconClass}
              selected={selectedTool === t.id}
              onClick={() =>
                selectTool(selectedTool === t.id ? null : t.id)
              }
            />
          ))}
        </div>
        {selectedTool ? (
          <p className="mt-3 text-center text-[11px] text-nova-muted">
            Active tool applies to the next message in chat.
          </p>
        ) : null}
      </div>

      <div className="rounded-xl border border-nova-border bg-nova-surface p-4">
        <p className="mb-1 text-sm font-semibold text-white">
          Productivity Score
        </p>
        <p className="mb-2 text-xs text-nova-muted">Today</p>
        <div className="relative h-44">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={DONUT}
                dataKey="value"
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={76}
                startAngle={90}
                endAngle={-270}
                stroke="none"
              >
                <Cell fill="#7c3aed" />
                <Cell fill="#252b38" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-2xl font-bold text-white">87%</p>
            <p className="text-xs font-medium text-emerald-400">Excellent</p>
          </div>
        </div>
        <p className="mt-2 text-center text-xs leading-relaxed text-nova-subtle">
          You&apos;re more productive than{' '}
          <span className="font-semibold text-nova-accent">92%</span> of users
          today!
        </p>
      </div>

      <div className="rounded-xl border border-nova-border bg-nova-surface p-4">
        <p className="mb-4 text-sm font-semibold text-white">Daily Usage</p>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={WEEK_USAGE}
              margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
            >
              <XAxis
                dataKey="day"
                tick={{ fill: '#6b7280', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide domain={[0, 3]} />
              <Tooltip
                content={<UsageTooltip />}
                cursor={{ fill: 'rgba(124, 58, 237, 0.08)' }}
              />
              <Bar dataKey="h" radius={[4, 4, 0, 0]} maxBarSize={28}>
                {WEEK_USAGE.map((entry) => (
                  <Cell
                    key={entry.day}
                    fill={entry.active ? '#7c3aed' : '#2d3548'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </aside>
  )
}
