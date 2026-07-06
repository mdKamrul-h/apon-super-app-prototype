import { useMemo, useState } from 'react'
import { AppHeader } from '../components/AppHeader'
import { BanglaButton } from '../components/BanglaButton'
import { creditScoreData, loanPrototype } from '../data/mockData'
import { formatTaka } from '../utils/format'

export function LoanPage() {
  const [amount, setAmount] = useState(50000)
  const [tenure, setTenure] = useState('১২ মাস')
  const [showApplied, setShowApplied] = useState(false)

  const serviceChargeRate = tenure === '৬ মাস' ? 0.09 : tenure === '১২ মাস' ? 0.12 : tenure === '১৮ মাস' ? 0.14 : 0.16
  const serviceCharge = Math.round(amount * serviceChargeRate)
  const totalRepayment = amount + serviceCharge
  const months = Number.parseInt(tenure, 10)
  const monthlyEmi = Math.round(totalRepayment / months)

  const sliderProgress = useMemo(
    () =>
      ((amount - loanPrototype.minAmount) /
        (loanPrototype.maxAmount - loanPrototype.minAmount)) *
      100,
    [amount],
  )

  return (
    <div className="pb-8">
      <AppHeader title="ঋণ সুবিধা" subtitle="ডেমো কনফিগারেশন - বাস্তব অনুমোদন নয়" />

      <div className="px-5 pt-5">
        <div className="overflow-hidden rounded-[30px] bg-gradient-to-br from-violet-600 via-fuchsia-600 to-sky-600 p-[1px] shadow-[0_18px_40px_rgba(117,88,196,0.24)]">
          <div className="rounded-[29px] bg-white/95 p-5">
            <p className="text-sm font-semibold text-slate-500">আপনি সম্ভাব্যভাবে পেতে পারেন</p>
            <p className="mt-3 text-5xl font-black tracking-tight text-slate-900">
              {formatTaka(creditScoreData.loanLimit)}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 px-5">
        <div className="card-soft p-4">
          <p className="text-base font-bold text-slate-900">ঋণের পরিমাণ</p>
          <p className="mt-3 text-3xl font-black text-violet-700">{formatTaka(amount)}</p>
          <div className="mt-4">
            <input
              type="range"
              min={loanPrototype.minAmount}
              max={loanPrototype.maxAmount}
              step={5000}
              value={amount}
              onChange={(event) => setAmount(Number(event.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200"
              style={{
                background: `linear-gradient(to right, #8b5cf6 0%, #8b5cf6 ${sliderProgress}%, #e2e8f0 ${sliderProgress}%, #e2e8f0 100%)`,
              }}
            />
            <div className="mt-2 flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>{formatTaka(loanPrototype.minAmount)}</span>
              <span>{formatTaka(loanPrototype.maxAmount)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 px-5">
        <div className="card-soft p-4">
          <p className="text-base font-bold text-slate-900">মেয়াদ বেছে নিন</p>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {loanPrototype.tenureOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setTenure(option)}
                className={`rounded-[18px] px-3 py-3 text-xs font-semibold ${
                  tenure === option
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 px-5">
        <div className="card-soft p-4">
          <p className="text-base font-bold text-slate-900">কিস্তির হিসাব</p>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-[20px] bg-slate-50 px-4 py-3">
              <span className="text-sm text-slate-600">মাসিক কিস্তি</span>
              <span className="text-base font-bold text-slate-900">{formatTaka(monthlyEmi)}</span>
            </div>
            <div className="flex items-center justify-between rounded-[20px] bg-slate-50 px-4 py-3">
              <span className="text-sm text-slate-600">মোট পরিশোধ</span>
              <span className="text-base font-bold text-slate-900">{formatTaka(totalRepayment)}</span>
            </div>
            <div className="flex items-center justify-between rounded-[20px] bg-slate-50 px-4 py-3">
              <span className="text-sm text-slate-600">সার্ভিস চার্জ</span>
              <span className="text-base font-bold text-slate-900">{formatTaka(serviceCharge)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 px-5">
        <div className="card-soft p-4">
          <p className="text-base font-bold text-slate-900">ঋণের অফার</p>
          <div className="mt-4 space-y-3">
            {loanPrototype.offers.map((offer) => (
              <div
                key={offer.id}
                className={`overflow-hidden rounded-[24px] bg-gradient-to-r ${offer.accent} p-[1px]`}
              >
                <div className="flex items-center justify-between rounded-[23px] bg-white/95 px-4 py-4">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{offer.name}</p>
                    <p className="mt-1 text-xs text-slate-500">সার্ভিস চার্জ {offer.rate}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowApplied(true)}
                    className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
                  >
                    আবেদন করুন
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 px-5">
        <BanglaButton onClick={() => setShowApplied(true)}>আবেদন করুন</BanglaButton>
      </div>

      {showApplied ? (
        <div className="mt-5 px-5">
          <div className="rounded-[24px] bg-emerald-50 p-4 text-sm leading-6 text-emerald-800">
            ডেমো আবেদন সংরক্ষণ করা হয়েছে। এটি শুধু প্রোটোটাইপ, বাস্তব ঋণ অনুমোদন নয়।
          </div>
        </div>
      ) : null}

      <div className="mt-5 px-5">
        <div className="rounded-[24px] bg-amber-50 p-4 text-sm leading-6 text-amber-800">
          এটি শুধু প্রোটোটাইপ। বাস্তব ঋণ অনুমোদন নয়।
        </div>
      </div>
    </div>
  )
}
