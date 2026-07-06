import type { LoanOffer } from '../data/mockData'
import { formatCompactTaka } from '../utils/format'

type LoanOfferCardProps = {
  offer: LoanOffer
}

export function LoanOfferCard({ offer }: LoanOfferCardProps) {
  return (
    <div className={`overflow-hidden rounded-[26px] bg-gradient-to-br ${offer.accent} p-[1px]`}>
      <div className="h-full rounded-[25px] bg-white/95 p-4">
        <p className="text-sm font-bold text-slate-900">{offer.title}</p>
        <p className="mt-2 text-3xl font-black tracking-tight text-slate-900">
          {formatCompactTaka(offer.amount)}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span>APR {offer.apr}</span>
          <span>{offer.tenor}</span>
        </div>
        <button
          type="button"
          className="mt-4 w-full rounded-[18px] bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
        >
          আবেদন দেখুন
        </button>
      </div>
    </div>
  )
}
