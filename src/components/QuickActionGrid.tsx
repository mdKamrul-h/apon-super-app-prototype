import { Link } from 'react-router-dom'
import type { ActionItem } from '../data/mockData'

type QuickActionGridProps = {
  items: ActionItem[]
  columns?: 2 | 3
}

export function QuickActionGrid({ items, columns = 2 }: QuickActionGridProps) {
  return (
    <div className={`grid gap-3 px-5 ${columns === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
      {items.map(({ title, subtitle, icon: Icon, path = '#', accent }) => (
        <Link key={title} to={path} className="card-soft min-w-0 p-4 transition hover:-translate-y-0.5">
          <div
            className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${
              accent ?? 'from-emerald-500 to-teal-600'
            } text-white`}
          >
            <Icon size={20} />
          </div>
          <p
            className={`mt-4 break-words font-bold text-slate-900 ${
              columns === 3 ? 'text-xs leading-5' : 'text-sm leading-5'
            }`}
          >
            {title}
          </p>
          <p
            className={`mt-1 break-words text-slate-500 ${
              columns === 3 ? 'text-[11px] leading-4' : 'text-xs leading-5'
            }`}
          >
            {subtitle}
          </p>
        </Link>
      ))}
    </div>
  )
}
