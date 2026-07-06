import { ArrowRight, CheckCircle2, TrendingDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AppHeader } from '../components/AppHeader'
import { CreditScoreGauge } from '../components/CreditScoreGauge'
import { creditScoreData } from '../data/mockData'
import { formatTaka } from '../utils/format'

export function CreditScorePage() {
  return (
    <div className="pb-8">
      <AppHeader title="ক্রেডিট স্কোর" subtitle="ডেমো স্কোর ভিউ - বাস্তব মূল্যায়ন নয়" />

      <div className="mt-5 px-5">
        <div className="overflow-hidden rounded-[32px] bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-600 p-[1px] shadow-[0_20px_45px_rgba(99,102,241,0.22)]">
          <div className="rounded-[31px] bg-white/95 p-4">
            <div className="rounded-[28px] bg-gradient-to-br from-violet-50 via-white to-sky-50 p-4">
              <CreditScoreGauge score={creditScoreData.score} accent="purple" />
              <div className="mt-4 rounded-[22px] bg-white px-4 py-3 shadow-sm">
                <p className="text-sm font-semibold text-violet-700">{creditScoreData.status}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {creditScoreData.leadText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 px-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="card-soft p-4">
            <div className="flex items-center gap-2 text-emerald-700">
              <CheckCircle2 size={18} />
              <p className="text-sm font-bold">ইতিবাচক</p>
            </div>
            <div className="mt-4 space-y-3">
              {creditScoreData.positive.map((item) => (
                <div key={item} className="rounded-[18px] bg-emerald-50 px-3 py-3 text-sm font-semibold text-emerald-800">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="card-soft p-4">
            <div className="flex items-center gap-2 text-orange-700">
              <TrendingDown size={18} />
              <p className="text-sm font-bold">নেতিবাচক</p>
            </div>
            <div className="mt-4 space-y-3">
              {creditScoreData.negative.map((item) => (
                <div key={item} className="rounded-[18px] bg-orange-50 px-3 py-3 text-sm font-semibold text-orange-800">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 px-5">
        <div className="card-soft p-4">
          <p className="text-base font-bold text-slate-900">স্কোর ব্রেকডাউন</p>
          <div className="mt-4 space-y-4">
            {creditScoreData.breakdown.map((item, index) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-700">{item.label}</span>
                  <span className="font-bold text-slate-900">{item.value}%</span>
                </div>
                <div className="mt-2 h-2.5 rounded-full bg-slate-100">
                  <div
                    className={`h-2.5 rounded-full ${
                      index % 2 === 0
                        ? 'bg-gradient-to-r from-violet-500 to-sky-500'
                        : 'bg-gradient-to-r from-emerald-500 to-teal-500'
                    }`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 px-5">
        <div className="card-soft p-4">
          <p className="text-base font-bold text-slate-900">উন্নতির পরামর্শ</p>
          <div className="mt-4 space-y-3">
            {creditScoreData.tips.map((tip) => (
              <div key={tip} className="rounded-[20px] bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                {tip}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 px-5">
        <div className="overflow-hidden rounded-[30px] bg-gradient-to-br from-emerald-600 via-teal-600 to-sky-600 p-[1px] shadow-[0_18px_36px_rgba(16,135,124,0.22)]">
          <div className="rounded-[29px] bg-white/95 p-4">
            <p className="text-sm font-semibold text-slate-500">ঋণের প্রস্তুতি</p>
            <p className="mt-2 text-base font-bold text-slate-900">সম্ভাব্য ঋণ সীমা</p>
            <p className="mt-3 text-4xl font-black tracking-tight text-emerald-700">
              {formatTaka(creditScoreData.loanLimit)}
            </p>
            <Link
              to="/loan"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
            >
              ঋণের অফার দেখুন
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
