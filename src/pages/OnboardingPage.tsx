import {
  BadgeCheck,
  CreditCard,
  Landmark,
  MessageCircleMore,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BanglaButton } from '../components/BanglaButton'
import { appMeta } from '../data/mockData'

const featureChips = [
  { label: 'সহজ পেমেন্ট', icon: CreditCard, tone: 'bg-emerald-50 text-emerald-700' },
  { label: 'নিরাপদ অ্যাকাউন্ট', icon: ShieldCheck, tone: 'bg-teal-50 text-teal-700' },
  { label: 'ব্যবসার হিসাব', icon: Landmark, tone: 'bg-sky-50 text-sky-700' },
  { label: 'ক্রেডিট স্কোর', icon: TrendingUp, tone: 'bg-violet-50 text-violet-700' },
]

export function OnboardingPage() {
  return (
    <div className="px-5 pb-10 pt-7">
      <div className="card-surface overflow-hidden p-6">
        <div className="flex items-center gap-3">
          <img
            src="/apon-logo.png"
            alt="Apon logo"
            className="h-14 w-14 rounded-[22px] object-cover"
          />
          <div>
            <p className="font-heading text-[34px] font-extrabold leading-none text-emerald-900">
              {appMeta.name}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-500">{appMeta.tagline}</p>
          </div>
        </div>

        <div className="mt-7">
          <p className="section-label">স্বাগতম</p>
          <h1 className="mt-3 text-[31px] font-extrabold leading-tight text-slate-900">
            বাংলাদেশের নিজের সুপার অ্যাপ
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            চ্যাট, পেমেন্ট, ব্যবসা, সেবা ও ক্রেডিট স্কোর — সব এক অ্যাপে
          </p>
        </div>

        <div className="mt-6 overflow-hidden rounded-[32px] bg-gradient-to-br from-emerald-600 via-teal-600 to-sky-600 p-5 text-white shadow-[0_20px_40px_rgba(14,116,144,0.24)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold tracking-normal text-white/75">
                Apon অভিজ্ঞতা
              </p>
              <p className="mt-2 max-w-[200px] text-lg font-bold leading-7">
                যোগাযোগ, পেমেন্ট ও আয়ের অগ্রগতি একসাথে
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-white/15">
              <Sparkles size={22} />
            </div>
          </div>

          <div className="relative mt-6 rounded-[28px] bg-white/12 p-4 backdrop-blur">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
            <div className="absolute -bottom-8 left-14 h-20 w-20 rounded-full bg-emerald-300/20" />
            <div className="relative flex items-end justify-between gap-3">
              <div className="w-[52%] rounded-[24px] bg-white/90 p-4 text-slate-900 shadow-lg">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <MessageCircleMore size={14} />
                  <span>চ্যাট ও পেমেন্ট</span>
                </div>
                <div className="mt-4 rounded-[18px] bg-emerald-50 p-3">
                  <p className="text-xs text-slate-500">ওয়ালেট</p>
                  <p className="mt-1 text-2xl font-black">৳ ১২,৮৫০</p>
                </div>
                <div className="mt-3 flex gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                    <CreditCard size={18} />
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-50 text-violet-700">
                    <TrendingUp size={18} />
                  </div>
                </div>
              </div>

              <div className="flex w-[40%] flex-col gap-3">
                <div className="rounded-[22px] bg-white/90 p-3 text-slate-900 shadow-lg">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                    <BadgeCheck size={18} />
                  </div>
                  <p className="mt-3 text-xs font-bold leading-5">বিশ্বস্ত অ্যাকাউন্ট</p>
                </div>
                <div className="rounded-[22px] bg-white/20 p-3 text-white">
                  <p className="text-xs text-white/70">স্কোর</p>
                  <p className="mt-1 text-2xl font-black">৭৫৮</p>
                  <p className="text-[11px] text-white/75">খুব ভালো</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {featureChips.map(({ label, icon: Icon, tone }) => (
            <div
              key={label}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold ${tone}`}
            >
              <Icon size={15} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <Link to="/login">
          <BanglaButton>শুরু করুন</BanglaButton>
        </Link>
        <p className="text-center text-sm text-slate-500">
          আগে থেকেই অ্যাকাউন্ট আছে?{' '}
          <Link to="/login" className="font-semibold text-emerald-700">
            লগইন করুন
          </Link>
        </p>
      </div>
    </div>
  )
}
