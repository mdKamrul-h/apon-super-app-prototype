import { AlertCircle, ChevronDown, Lightbulb } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { BusinessStatsCard } from '../components/BusinessStatsCard'
import { PageTitle } from '../components/PageTitle'
import { QuickActionGrid } from '../components/QuickActionGrid'
import { businessDashboard, businessMetrics, businessTrend } from '../data/mockData'

export function BusinessPage() {
  return (
    <div className="pb-8">
      <AppHeader title="ব্যবসা" subtitle="সহজ ব্যবসা ড্যাশবোর্ড" compact />

      <div className="mt-5 px-5">
        <div className="card-soft p-4">
          <p className="text-xs font-semibold text-slate-500">ব্যবসা প্রোফাইল</p>
          <div className="mt-3 flex items-center justify-between rounded-[22px] bg-slate-50 p-4">
            <div>
              <p className="text-base font-bold text-slate-900">
                {businessDashboard.profile.name}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {businessDashboard.profile.address}
              </p>
            </div>
            <ChevronDown className="text-slate-400" size={18} />
          </div>
        </div>
      </div>

      <div className="mt-5">
        <BusinessStatsCard title="আজকের সারাংশ" metrics={businessMetrics} trend={businessTrend} />
      </div>

      <div className="mt-6">
        <PageTitle eyebrow="দ্রুত কাজ" title="যা দিয়ে ব্যবসা চালাবেন" />
      </div>
      <div className="mt-3">
        <QuickActionGrid items={businessDashboard.quickActions} columns={3} />
      </div>

      <div className="mt-6 px-5">
        <div className="card-soft p-4">
          <div className="flex items-center gap-2">
            <AlertCircle size={18} className="text-orange-500" />
            <p className="text-base font-bold text-slate-900">স্টক সতর্কতা</p>
          </div>
          <div className="mt-4 space-y-3">
            {businessDashboard.inventoryAlerts.map((alert) => (
              <div key={alert} className="rounded-[20px] bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-700">
                {alert}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 px-5">
        <div className="rounded-[28px] bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm">
              <Lightbulb size={18} />
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">ব্যবসার পরামর্শ</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {businessDashboard.tip}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
