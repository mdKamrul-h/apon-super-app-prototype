import {
  ArrowLeft,
  Camera,
  Check,
  ChevronRight,
  IdCard,
  ShieldCheck,
  UploadCloud,
  UserCircle2,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { BanglaButton } from '../components/BanglaButton'

const steps = ['মোবাইল', 'এনআইডি', 'সেলফি', 'সম্পন্ন']

export function KycPage() {
  const navigate = useNavigate()

  return (
    <div className="px-5 pb-10 pt-6">
      <Link
        to="/login"
        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-sm"
      >
        <ArrowLeft size={20} />
      </Link>

      <div className="mt-5 card-surface p-6">
        <p className="section-label">পরিচয় যাচাই</p>
        <h1 className="mt-3 text-[28px] font-extrabold text-slate-900">
          আপনার পরিচয় যাচাই করুন
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          এটি একটি প্রোডাক্ট ডেমো। কোনো বাস্তব পরিচয় যাচাই, আপলোড বা বায়োমেট্রিক যাচাই
          করা হবে না।
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {steps.map((step, index) => (
            <div key={step} className="flex items-center gap-2">
              <div
                className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold ${
                  index < 3
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {index < 3 ? <Check size={14} /> : <ChevronRight size={14} />}
                <span>{step}</span>
              </div>
              {index < steps.length - 1 ? <span className="h-px w-4 bg-emerald-200" /> : null}
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-[28px] bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm">
                <UploadCloud size={22} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">এনআইডি সামনের অংশ</p>
                <p className="text-xs text-slate-500">সামনের অংশের ভিজ্যুয়াল আপলোড কার্ড</p>
              </div>
            </div>
            <div className="mt-4 rounded-[22px] border border-dashed border-emerald-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">জাতীয় পরিচয়পত্র</p>
                  <p className="mt-1 text-xs text-slate-500">সামনের অংশ</p>
                </div>
                <IdCard size={20} className="text-emerald-600" />
              </div>
              <div className="mt-4 h-24 rounded-[18px] bg-gradient-to-r from-emerald-100 via-slate-50 to-sky-100 p-3">
                <div className="flex h-full items-end justify-between">
                  <div className="space-y-2">
                    <div className="h-2 w-20 rounded-full bg-slate-300" />
                    <div className="h-2 w-28 rounded-full bg-slate-200" />
                    <div className="h-2 w-16 rounded-full bg-slate-200" />
                  </div>
                  <div className="h-14 w-12 rounded-2xl bg-white/80" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] bg-gradient-to-br from-teal-50 via-white to-cyan-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm">
                <UploadCloud size={22} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">এনআইডি পেছনের অংশ</p>
                <p className="text-xs text-slate-500">পেছনের অংশের ভিজ্যুয়াল আপলোড কার্ড</p>
              </div>
            </div>

            <div className="mt-4 rounded-[22px] border border-dashed border-teal-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">জাতীয় পরিচয়পত্র</p>
                  <p className="mt-1 text-xs text-slate-500">পেছনের অংশ</p>
                </div>
                <IdCard size={20} className="text-teal-600" />
              </div>
              <div className="mt-4 h-24 rounded-[18px] bg-gradient-to-r from-slate-100 via-white to-teal-100 p-3">
                <div className="space-y-2">
                  <div className="h-2 w-full rounded-full bg-slate-200" />
                  <div className="h-2 w-[82%] rounded-full bg-slate-200" />
                  <div className="h-2 w-[64%] rounded-full bg-slate-200" />
                </div>
                <div className="mt-4 h-10 w-24 rounded-xl bg-slate-900/8" />
              </div>
            </div>
          </div>

          <div className="rounded-[28px] bg-gradient-to-br from-emerald-50 via-white to-violet-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm">
                <Camera size={22} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">মুখ যাচাই</p>
                <p className="text-xs text-slate-500">মুখ যাচাইয়ের ভিজ্যুয়াল ডেমো কার্ড</p>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              <div className="flex h-48 w-48 items-center justify-center rounded-full border-4 border-emerald-500 bg-gradient-to-br from-emerald-50 via-white to-sky-50">
                <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full bg-gradient-to-br from-slate-200 to-slate-100 text-slate-500">
                  <UserCircle2 size={58} />
                  <span className="mt-2 text-sm font-medium">সেলফি ডেমো</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-[22px] bg-emerald-50 p-4 text-sm text-emerald-800">
          <div className="flex gap-3">
            <ShieldCheck className="mt-0.5" size={18} />
            <p>আপনার তথ্য নিরাপদ ও এনক্রিপ্টেড থাকবে</p>
          </div>
        </div>

        <div className="mt-6">
          <BanglaButton onClick={() => navigate('/home')}>যাচাই করুন</BanglaButton>
        </div>
      </div>
    </div>
  )
}
