import { Link } from 'react-router-dom'
import type { ServiceItem } from '../data/mockData'

type ServiceGridProps = {
  items: ServiceItem[]
}

export function ServiceGrid({ items }: ServiceGridProps) {
  return (
    <div className="grid grid-cols-3 gap-3 px-5">
      {items.map(({ title, subtitle, icon: Icon, path = '/services', accent }) => (
        <Link key={title} to={path} className="card-soft min-w-0 p-3 text-center">
          <div
            className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${
              accent ?? 'bg-emerald-50 text-emerald-700'
            }`}
          >
            <Icon size={20} />
          </div>
          <p className="mt-3 break-words text-xs font-bold leading-5 text-slate-900">{title}</p>
          <p className="mt-1 break-words text-[11px] leading-4 text-slate-500">{subtitle}</p>
        </Link>
      ))}
    </div>
  )
}
