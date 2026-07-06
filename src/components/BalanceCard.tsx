import { Eye, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatTaka } from '../utils/format'

type BalanceCardProps = {
  name?: string
  balance: number
  actionLabel?: string
  actionTo?: string
}

export function BalanceCard({
  name = 'ওয়ালেট ব্যালেন্স',
  balance,
  actionLabel = 'টপ-আপ',
  actionTo = '/payment',
}: BalanceCardProps) {
  return (
    <div className="mx-5 overflow-hidden rounded-[28px] bg-gradient-to-br from-emerald-700 via-teal-600 to-sky-600 p-5 text-white shadow-[0_18px_40px_rgba(23,125,117,0.32)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white/75">{name}</p>
          <p className="mt-3 text-3xl font-extrabold">{formatTaka(balance)}</p>
          <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
            <Eye size={14} />
            <span>আজকের অ্যাকাউন্ট</span>
          </div>
        </div>

        <Link
          to={actionTo}
          className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-emerald-700 shadow-md"
        >
          <Plus size={18} />
          <span>{actionLabel}</span>
        </Link>
      </div>
    </div>
  )
}
