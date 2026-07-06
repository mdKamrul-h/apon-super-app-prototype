import { useState } from 'react'
import { ArrowLeft, CheckCircle2, PencilLine, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BanglaButton } from '../components/BanglaButton'
import { PaymentSuccessModal } from '../components/PaymentSuccessModal'
import { paymentDashboard } from '../data/mockData'
import { formatTaka } from '../utils/format'

export function PaymentSendPage() {
  const [showSuccess, setShowSuccess] = useState(false)
  const sendMoney = paymentDashboard.sendMoney

  return (
    <div className="pb-8">
      <div className="border-b border-slate-100 bg-white/90 px-5 pb-4 pt-5 backdrop-blur">
        <div className="flex items-center gap-3">
          <Link
            to="/payment"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <p className="text-lg font-bold text-slate-900">সেন্ড মানি</p>
            <p className="text-sm text-slate-500">নিরাপদে টাকা পাঠান</p>
          </div>
        </div>
      </div>

      <div className="space-y-4 px-5 pt-5">
        <div className="card-soft p-4">
          <p className="text-xs font-semibold text-slate-500">প্রাপক</p>
          <div className="mt-3 flex items-center justify-between rounded-[22px] bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-sm font-bold text-white">
                র
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">{sendMoney.recipient}</p>
                <p className="text-xs text-slate-500">{sendMoney.phone}</p>
              </div>
            </div>
            <PencilLine size={18} className="text-slate-400" />
          </div>
        </div>

        <div className="card-soft p-4">
          <p className="text-xs font-semibold text-slate-500">আপনি পাঠাচ্ছেন</p>
          <div className="mt-4 flex items-end gap-3">
            <span className="text-3xl font-black text-slate-400">৳</span>
            <span className="text-6xl font-black tracking-tight text-slate-900">
              {sendMoney.amount}
            </span>
            <span className="mb-2 text-slate-400">
              <X size={18} />
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {['+100', '+200', '+500', 'অন্য'].map((tag) => (
              <button
                key={tag}
                type="button"
                className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700"
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-[22px] bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">উদ্দেশ্য</p>
            <p className="mt-2 text-sm font-medium text-slate-900">{sendMoney.purpose}</p>
          </div>
        </div>

        <div className="card-soft p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-900">পেমেন্ট সোর্স</p>
            <span className="text-xs font-semibold text-emerald-600">পরিবর্তন</span>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <CheckCircle2 size={18} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Apon ওয়ালেট</p>
              <p className="mt-1 text-lg font-extrabold text-slate-900">
                ব্যালেন্স: {formatTaka(sendMoney.balance)}
              </p>
            </div>
          </div>
        </div>

        <BanglaButton onClick={() => setShowSuccess(true)}>এগিয়ে যান</BanglaButton>
      </div>

      {showSuccess ? (
        <PaymentSuccessModal
          amount={sendMoney.amount}
          transactionId={sendMoney.transactionId}
          onClose={() => setShowSuccess(false)}
        />
      ) : null}
    </div>
  )
}
