import { LifeBuoy, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AppHeader } from '../components/AppHeader'
import { BanglaButton } from '../components/BanglaButton'
import { servicesMiniApps } from '../data/mockData'

export function ServicesPage() {
  return (
    <div className="pb-8">
      <AppHeader title="সেবা" subtitle="সব দরকারি সেবা এক জায়গায়" compact />

      <div className="px-5 pt-5">
        <div className="flex items-center gap-3 rounded-[22px] border border-slate-100 bg-slate-50 px-4 py-3 text-slate-400">
          <Search size={18} />
          <span className="text-sm">সেবা খুঁজুন</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 px-5">
        {servicesMiniApps.map(({ title, subtitle, icon: Icon, accent }) => (
          <div key={title} className="card-soft min-w-0 p-3 text-center">
            <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${accent}`}>
              <Icon size={20} />
            </div>
            <p className="mt-3 break-words text-xs font-bold leading-5 text-slate-900">{title}</p>
            <p className="mt-1 break-words text-[11px] leading-4 text-slate-500">{subtitle}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 px-5">
        <div className="overflow-hidden rounded-[30px] bg-gradient-to-br from-emerald-700 via-teal-600 to-sky-600 p-[1px] shadow-[0_18px_36px_rgba(16,135,124,0.22)]">
          <div className="rounded-[29px] bg-white/95 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <LifeBuoy size={20} />
              </div>
              <div>
                <p className="text-base font-bold text-slate-900">সাহায্য প্রয়োজন?</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  ২৪/৭ সাপোর্ট আপনার পাশে
                </p>
              </div>
            </div>
            <Link to="/chat/1" className="mt-5 block">
              <BanglaButton>চ্যাট করুন</BanglaButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
