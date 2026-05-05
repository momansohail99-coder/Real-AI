import type { LucideIcon } from 'lucide-react'

type ToolCardProps = {
  icon: LucideIcon
  label: string
  iconClass: string
  selected?: boolean
  onClick?: () => void
}

export function ToolCard({
  icon: Icon,
  label,
  iconClass,
  selected,
  onClick,
}: ToolCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex flex-col items-center justify-center gap-2 rounded-xl border bg-nova-surface p-4 text-center transition-colors hover:bg-nova-elevated ${
        selected
          ? 'border-nova-accent shadow-[0_0_0_1px_rgba(124,58,237,0.35)]'
          : 'border-nova-border hover:border-nova-accent/30'
      }`}
    >
      <span
        className={`flex size-10 items-center justify-center rounded-lg ${iconClass}`}
      >
        <Icon className="size-5 text-white" strokeWidth={1.75} />
      </span>
      <span className="text-xs font-medium text-nova-text">{label}</span>
    </button>
  )
}
