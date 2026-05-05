import { Sparkles, X } from 'lucide-react'
import { useDashboard } from '../context/DashboardContext'

export function UpgradeDialog() {
  const { upgradeOpen, setUpgradeOpen, setNavSection } = useDashboard()

  if (!upgradeOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={() => setUpgradeOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="upgrade-title"
        className="relative w-full max-w-md rounded-2xl border border-nova-border bg-nova-panel p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="absolute right-3 top-3 rounded-lg p-2 text-nova-muted hover:bg-nova-surface hover:text-white"
          aria-label="Close"
          onClick={() => setUpgradeOpen(false)}
        >
          <X className="size-4" />
        </button>
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="size-6 text-nova-accent" strokeWidth={1.75} />
          <h2 id="upgrade-title" className="text-lg font-semibold text-white">
            Upgrade to Pro
          </h2>
        </div>
        <p className="mb-6 text-sm leading-relaxed text-nova-subtle">
          Get faster models, higher limits, team seats, and priority support.
          Billing hooks up here when you&apos;re ready.
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            className="flex-1 rounded-xl border border-nova-border py-2.5 text-sm font-medium text-nova-subtle transition-colors hover:bg-nova-surface hover:text-white"
            onClick={() => setUpgradeOpen(false)}
          >
            Maybe later
          </button>
          <button
            type="button"
            className="flex-1 rounded-xl bg-nova-accent py-2.5 text-sm font-semibold text-white shadow-lg shadow-nova-accent/25 transition-colors hover:bg-nova-accent-hover"
            onClick={() => {
              setUpgradeOpen(false)
              setNavSection('plans')
            }}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}
