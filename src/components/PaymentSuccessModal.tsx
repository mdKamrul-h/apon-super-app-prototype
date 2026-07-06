import { CheckCircle2, Download, ReceiptText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BanglaButton } from './BanglaButton'
import { formatTaka } from '../utils/format'

type PaymentSuccessModalProps = {
  amount: number
  transactionId: string
  onClose?: () => void
}

export function PaymentSuccessModal({
  amount,
  transactionId,
  onClose,
}: PaymentSuccessModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/45 p-4 backdrop-blur-sm">
      <div className="w-full max-w-[398px] overflow-hidden rounded-[32px] bg-gradient-to-br from-emerald-600 via-teal-600 to-green-500 p-[1px] shadow-[0_24px_50px_rgba(17,130,119,0.35)]">
        <div className="rounded-[31px] bg-white p-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={34} />
          </div>

          <div className="mt-4 text-center">
            <p className="text-2xl font-black text-slate-900">পেমেন্ট সফল হয়েছে!</p>
            <p className="mt-2 text-4xl font-black tracking-tight text-emerald-700">
              {formatTaka(amount)}
            </p>
          </div>

          <div className="mt-5 rounded-[24px] bg-slate-50 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Transaction ID</span>
              <span className="font-bold text-slate-900">{transactionId}</span>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <BanglaButton variant="secondary" onClick={onClose}>
              <span className="inline-flex items-center gap-2">
                <Download size={16} />
                <span>রসিদ সংরক্ষণ করুন</span>
              </span>
            </BanglaButton>
            <Link to="/home" className="block">
              <BanglaButton>
                <span className="inline-flex items-center gap-2">
                  <ReceiptText size={16} />
                  <span>হোমে ফিরে যান</span>
                </span>
              </BanglaButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
