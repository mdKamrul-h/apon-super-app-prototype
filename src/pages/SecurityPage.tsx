import { ShieldCheck } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { BanglaButton } from '../components/BanglaButton'
import { securityConsentItems, securityTrustFeatures } from '../data/mockData'

export function SecurityPage() {
  return (
    <div className="pb-8">
      <AppHeader title="নিরাপত্তা ও গোপনীয়তা" subtitle="বিশ্বস্ততা, সম্মতি ও নিয়ন্ত্রণ" compact />

      <div className="px-5 pt-5">
        <div className="overflow-hidden rounded-[30px] bg-gradient-to-br from-slate-950 via-teal-950 to-emerald-900 p-[1px] shadow-[0_20px_40px_rgba(15,23,42,0.26)]">
          <div className="rounded-[29px] bg-white/95 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900">আমার ডেটা, আমার নিয়ন্ত্রণে</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Apon আপনার ব্যক্তিগত ও ব্যবসার তথ্যকে নিরাপদ রাখতে এনক্রিপশন এবং
                  সম্মতি-ভিত্তিক ব্যবহারের ব্যবস্থা রাখে।
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 px-5">
        {securityTrustFeatures.map(({ title, description, icon: Icon }) => (
          <div key={title} className="card-soft min-w-0 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <Icon size={18} />
            </div>
            <p className="mt-3 break-words text-sm font-bold text-slate-900">{title}</p>
            <p className="mt-1 break-words text-xs leading-5 text-slate-500">{description}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 px-5">
        <div className="card-soft p-4">
          <p className="text-base font-bold text-slate-900">সম্মতি নিয়ন্ত্রণ</p>
          <div className="mt-4 space-y-3">
            {securityConsentItems.map((item, index) => (
              <div key={item} className="flex items-center justify-between rounded-[22px] bg-slate-50 px-4 py-4">
                <p className="max-w-[74%] text-sm font-semibold leading-6 text-slate-700">
                  {item}
                </p>
                <button
                  type="button"
                  className={`relative h-7 w-12 rounded-full transition ${
                    index < 2 ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition ${
                      index < 2 ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 px-5">
        <BanglaButton>পরিবর্তন সংরক্ষণ করুন</BanglaButton>
      </div>
    </div>
  )
}
