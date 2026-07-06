import { Bell, CalendarClock, ChevronRight, Wallet } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AppHeader } from '../components/AppHeader'
import { BalanceCard } from '../components/BalanceCard'
import { CreditScoreGauge } from '../components/CreditScoreGauge'
import { PageTitle } from '../components/PageTitle'
import { QuickActionGrid } from '../components/QuickActionGrid'
import { TransactionList } from '../components/TransactionList'
import { businessMetrics, homeDashboard, homeQuickActions, homeTransactions } from '../data/mockData'
import { formatTaka } from '../utils/format'

export function HomePage() {
  return (
    <div className="pb-8">
      <AppHeader
        title="Apon"
        subtitle={homeDashboard.greeting}
        showSearch={false}
        showMenu={false}
        brandMark
        avatarText="র"
        action={
          <Link
            to="/profile"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"
          >
            <Bell size={18} />
          </Link>
        }
      />
      <div className="mt-5">
        <BalanceCard
          name="ওয়ালেট ব্যালেন্স"
          balance={homeDashboard.walletBalance}
          actionLabel="টপ-আপ"
          actionTo="/payment"
        />
      </div>

      <div className="mt-5 px-5">
        <div className="card-soft p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-500">ক্রেডিট স্কোর</p>
              <p className="mt-1 text-sm font-bold text-emerald-700">
                {homeDashboard.creditStatus}
              </p>
            </div>
            <Link
              to="/credit-score"
              className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700"
            >
              বিস্তারিত দেখুন
              <ChevronRight size={14} />
            </Link>
          </div>
          <div className="mt-2">
            <CreditScoreGauge score={homeDashboard.creditScore} accent="purple" />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <PageTitle eyebrow="দ্রুত কাজ" title="যা বেশি ব্যবহার করেন" />
      </div>
      <div className="mt-3">
        <QuickActionGrid items={homeQuickActions} columns={3} />
      </div>

      <div className="mt-6 px-5">
        <div className="card-soft p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-bold text-slate-900">ব্যবসার সারাংশ</p>
              <p className="text-sm text-slate-500">আজকের আয়-ব্যয়</p>
            </div>
            <Link to="/business" className="text-xs font-semibold text-emerald-600">
              বিস্তারিত
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {businessMetrics.map((metric) => (
              <div key={metric.label} className="rounded-[22px] bg-slate-50 p-3">
                <p className="text-[11px] font-semibold text-slate-500">{metric.label}</p>
                <p className="mt-2 text-lg font-extrabold text-slate-900">
                  {formatTaka(metric.value)}
                </p>
                <div className="mt-2 h-1.5 rounded-full bg-white">
                  <div
                    className="h-1.5 rounded-full"
                    style={{
                      width: `${Math.min(100, metric.value / 100)}%`,
                      backgroundColor: metric.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <TransactionList items={homeTransactions} />
      </div>

      <div className="mt-6 px-5">
        <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-600 p-[1px] shadow-[0_18px_36px_rgba(88,80,180,0.18)]">
          <div className="rounded-[27px] bg-white/95 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-base font-bold text-slate-900">লোন রিমাইন্ডার</p>
                <p className="mt-1 text-sm text-slate-500">
                  কিস্তি দেওয়ার তারিখ: {homeDashboard.loanReminder.date}
                </p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-50 text-violet-700">
                <CalendarClock size={18} />
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between gap-3 rounded-[22px] bg-slate-50 p-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">পরিশোধযোগ্য</p>
                <p className="mt-1 text-3xl font-black text-slate-900">
                  {formatTaka(homeDashboard.loanReminder.amount)}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <Wallet size={20} />
              </div>
            </div>

            <Link
              to="/payment"
              className="mt-4 block w-full rounded-[18px] bg-gradient-to-r from-violet-600 to-sky-600 px-4 py-3.5 text-center text-sm font-semibold text-white"
            >
              {homeDashboard.loanReminder.cta}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
