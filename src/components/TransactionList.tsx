import type { TransactionItem } from '../data/mockData'
import { formatTaka } from '../utils/format'

type TransactionListProps = {
  items: TransactionItem[]
}

export function TransactionList({ items }: TransactionListProps) {
  return (
    <div className="card-soft mx-5 p-4">
      <div className="flex items-center justify-between">
        <p className="text-base font-bold text-slate-900">সাম্প্রতিক লেনদেন</p>
        <span className="text-xs font-semibold text-emerald-600">সব দেখুন</span>
      </div>

      <div className="mt-3 space-y-3">
        {items.map(({ id, title, subtitle, amount, type, icon: Icon }) => (
          <div key={id} className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                <Icon size={18} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">{title}</p>
                <p className="truncate text-xs text-slate-500">{subtitle}</p>
              </div>
            </div>

            <p
              className={`shrink-0 text-sm font-bold ${
                type === 'in' ? 'text-emerald-600' : 'text-slate-800'
              }`}
            >
              {type === 'in' ? '+' : '-'} {formatTaka(amount)}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
