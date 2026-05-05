import type { LucideIcon } from 'lucide-react'

type NavItemProps = {
  icon: LucideIcon
  label: string
  active?: boolean
  onClick?: () => void
}

export function NavItem({ icon: Icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
        active
          ? 'bg-nova-accent-soft text-white'
          : 'text-nova-subtle hover:bg-nova-surface hover:text-nova-text'
      }`}
    >
      <Icon className="size-4 shrink-0 opacity-90" strokeWidth={1.75} />
      {label}
    </button>
  )
}
