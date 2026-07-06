import { useState } from 'react'
import { ArrowLeft, BadgeCheck, QrCode, ScanLine } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BanglaButton } from '../components/BanglaButton'
import { PaymentSuccessModal } from '../components/PaymentSuccessModal'
import { paymentDashboard } from '../data/mockData'
import { formatTaka } from '../utils/format'

export function PaymentQrPage() {
  const [showSuccess, setShowSuccess] = useState(false)
  const qrPayment = paymentDashboard.qrPayment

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
            <p className="text-lg font-bold text-slate-900">QR পেমেন্ট</p>
            <p className="text-sm text-slate-500">স্ক্যান করে দোকানে পেমেন্ট</p>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5">
        <div className="overflow-hidden rounded-[30px] bg-gradient-to-br from-emerald-700 via-teal-700 to-slate-900 p-5 text-center text-white">
          <p className="text-sm text-white/75">ক্যামেরা ভিউয়ের ডেমো</p>
          <div className="mx-auto mt-6 flex h-64 w-64 items-center justify-center rounded-[32px] border border-white/15 bg-white/10">
            <div className="flex h-40 w-40 items-center justify-center rounded-[28px] border-2 border-dashed border-white/50">
              <QrCode size={88} />
            </div>
          </div>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
            <ScanLine size={16} />
            <span>QR স্ক্যান</span>
          </div>
        </div>

        <div className="mt-5 card-soft p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-bold text-slate-900">{qrPayment.merchant}</p>
              <p className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-emerald-600">
                <BadgeCheck size={15} />
                <span>{qrPayment.status}</span>
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700">
              {formatTaka(qrPayment.amount)}
            </div>
          </div>
        </div>

        <div className="mt-5">
          <BanglaButton onClick={() => setShowSuccess(true)}>পেমেন্ট নিশ্চিত করুন</BanglaButton>
        </div>
      </div>

      {showSuccess ? (
        <PaymentSuccessModal
          amount={qrPayment.amount}
          transactionId={qrPayment.transactionId}
          onClose={() => setShowSuccess(false)}
        />
      ) : null}
    </div>
  )
}
