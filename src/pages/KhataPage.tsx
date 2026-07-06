import { Plus, Search } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { BanglaButton } from '../components/BanglaButton'
import { khataEntries } from '../data/mockData'
import { formatTaka } from '../utils/format'

export function KhataPage() {
  const totalPaben = khataEntries
    .filter((entry) => entry.status === 'পাবেন')
    .reduce((sum, entry) => sum + entry.due, 0)
  const totalDeben = khataEntries
    .filter((entry) => entry.status === 'দেবেন')
    .reduce((sum, entry) => sum + entry.due, 0)

  return (
    <div className="pb-8">
      <AppHeader title="ডিজিটাল খাতা" subtitle="পাওনা, দেনা ও বাকি" compact />

      <div className="mt-5 px-5">
        <div className="flex items-center gap-3 rounded-[22px] border border-slate-100 bg-slate-50 px-4 py-3 text-slate-400">
          <Search size={18} />
          <span className="text-sm">গ্রাহক বা নাম্বার খুঁজুন</span>
        </div>
      </div>

      <div className="no-scrollbar mt-5 overflow-x-auto px-5">
        <div className="flex min-w-max gap-2">
          {['সব', 'গ্রাহক', 'সরবরাহকারী', 'বাকি'].map((tab, index) => (
            <button
              key={tab}
              type="button"
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                index === 0
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 px-5">
        <div className="card-soft p-4">
          <p className="text-base font-bold text-slate-900">সারাংশ</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-[22px] bg-emerald-50 p-4">
              <p className="text-xs font-semibold text-emerald-700">মোট পাবেন</p>
              <p className="mt-2 text-2xl font-black text-slate-900">{formatTaka(totalPaben)}</p>
            </div>
            <div className="rounded-[22px] bg-orange-50 p-4">
              <p className="text-xs font-semibold text-orange-700">মোট দেবেন</p>
              <p className="mt-2 text-2xl font-black text-slate-900">{formatTaka(totalDeben)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-3 px-5">
        {khataEntries.map((entry) => (
          <div key={entry.name} className="card-soft p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-slate-900">{entry.name}</p>
                <p
                  className={`mt-1 text-xs font-semibold ${
                    entry.status === 'পাবেন' ? 'text-emerald-600' : 'text-orange-600'
                  }`}
                >
                  {entry.status} {formatTaka(entry.due)}
                </p>
              </div>
              <p className="text-base font-bold text-slate-900">
                {entry.status === 'পাবেন' ? 'পাওনা' : 'দেনা'}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 px-5">
        <BanglaButton>
          <span className="inline-flex items-center gap-2">
            <Plus size={16} />
            <span>Add transaction</span>
          </span>
        </BanglaButton>
      </div>
    </div>
  )
}
