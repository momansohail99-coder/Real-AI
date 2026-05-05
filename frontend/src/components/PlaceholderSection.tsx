import type { LucideIcon } from 'lucide-react'
import { LayoutDashboard } from 'lucide-react'
import type { NavSection } from '../types/dashboard'

const META: Record<
  Exclude<
    NavSection,
    | 'chat'
    | 'plans'
    | 'billing'
    | 'settings'
    | 'documents'
    | 'tools'
    | 'templates'
    | 'analytics'
  >,
  { title: string; body: string; icon: LucideIcon }
> = {
  dashboard: {
    title: 'Dashboard',
    body: 'Overview cards and activity will appear here when you connect data.',
    icon: LayoutDashboard,
  },
}

export function PlaceholderSection({
  section,
}: {
  section: Exclude<
    NavSection,
    'chat'
      | 'plans'
      | 'billing'
      | 'settings'
      | 'documents'
      | 'tools'
      | 'templates'
      | 'analytics'
  >
}) {
  const { title, body, icon: Icon } = META[section]
  return (
    <main className="dashboard-main flex min-h-0 flex-col items-center justify-center bg-nova-bg px-6 py-10">
      <div className="max-w-md rounded-2xl border border-nova-border bg-nova-surface p-8 text-center shadow-xl">
        <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-xl bg-nova-accent-soft text-nova-accent">
          <Icon className="size-7" strokeWidth={1.5} />
        </span>
        <h1 className="text-lg font-semibold text-white">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-nova-subtle">{body}</p>
      </div>
    </main>
  )
}
