import { Apple, ArrowLeft, KeyRound, MessageCircleMore, Smartphone } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { BanglaButton } from '../components/BanglaButton'

export function LoginPage() {
  const navigate = useNavigate()

  return (
    <div className="px-5 pb-10 pt-6">
      <Link
        to="/onboarding"
        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-sm"
      >
        <ArrowLeft size={20} />
      </Link>

      <div className="mt-5 card-surface p-6">
        <p className="section-label">লগইন / মোবাইল ওটিপি</p>
        <h1 className="mt-3 text-[30px] font-extrabold leading-tight text-slate-900">
          আপনার মোবাইল নম্বর দিন
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Apon অ্যাকাউন্ট খোলা বা লগইন করার জন্য ওটিপি পাঠানো হবে।
        </p>

        <div className="mt-6 rounded-[28px] bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-4">
          <label className="text-xs font-semibold text-slate-500">মোবাইল নম্বর</label>
          <div className="mt-2 flex items-center gap-3 rounded-[18px] border border-slate-200 px-4 py-3">
            <span className="rounded-full bg-emerald-50 px-2 py-1 text-sm font-semibold text-emerald-700">
              +880
            </span>
            <input
              defaultValue="1712 345678"
              className="w-full border-0 bg-transparent text-base font-semibold text-slate-900 outline-none"
            />
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-[20px] bg-white p-3 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <KeyRound size={18} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">ওটিপি নিরাপদে পাঠানো হবে</p>
              <p className="text-xs text-slate-500">এই স্ক্রিনটি শুধুই প্রোটোটাইপ ডেমো</p>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <BanglaButton onClick={() => navigate('/kyc')}>ওটিপি পাঠান</BanglaButton>
        </div>

        <div className="mt-6 rounded-[28px] border border-slate-100 bg-slate-50 p-4">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-bold text-slate-900">নাম্বার প্যাড</p>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm">
              শুধু ডেমো
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((key) => (
            <button
              key={key || 'spacer'}
              type="button"
              className={`rounded-[18px] py-4 text-lg font-bold ${
                key
                  ? 'bg-white text-slate-800 shadow-sm'
                  : 'pointer-events-none opacity-0'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="h-px flex-1 bg-slate-200" />
            <span>অন্যভাবে প্রবেশ করুন</span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: 'গুগল', icon: Smartphone },
              { label: 'ফেসবুক', icon: MessageCircleMore },
              { label: 'অ্যাপল', icon: Apple },
            ].map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                className="flex flex-col items-center justify-center gap-2 rounded-[22px] border border-slate-200 bg-white px-3 py-4 text-slate-700 shadow-sm"
              >
                <Icon size={22} />
                <span className="text-[11px] font-semibold">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
