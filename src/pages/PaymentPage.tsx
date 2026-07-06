import { ArrowRight, QrCode, ScanLine } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AppHeader } from '../components/AppHeader'
import { PageTitle } from '../components/PageTitle'
import { QuickActionGrid } from '../components/QuickActionGrid'
import { TransactionList } from '../components/TransactionList'
import { paymentActions, paymentDashboard } from '../data/mockData'

export function PaymentPage() {
  return (
    <div className="pb-8">
      <AppHeader
        title="পেমেন্ট"
        subtitle="QR, পাঠান, বিল ও রিচার্জ"
        action={
          <Link
            to="/payment/qr"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"
          >
            <QrCode size={18} />
          </Link>
        }
      />

      <div className="mt-5 px-5">
        <div className="overflow-hidden rounded-[30px] bg-gradient-to-br from-emerald-700 via-teal-600 to-sky-600 p-5 text-white shadow-[0_20px_40px_rgba(17,130,119,0.26)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-white/80">QR স্ক্যান করে পেমেন্ট করুন</p>
              <p className="mt-2 max-w-[220px] text-xl font-bold leading-8">
                মার্চেন্ট, দোকান বা বিল পেমেন্ট এক স্ক্যানে
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-white/15">
              <ScanLine size={22} />
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-4 rounded-[24px] bg-white/10 p-4 backdrop-blur">
            <div className="rounded-[20px] bg-white/12 p-4">
              <QrCode size={52} />
            </div>
            <Link
              to="/payment/qr"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-bold text-emerald-700"
            >
              QR স্ক্যান
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <PageTitle eyebrow="দ্রুত কাজ" title="প্রতিদিনের পেমেন্ট" />
      </div>
      <div className="mt-3">
        <QuickActionGrid items={paymentActions} columns={3} />
      </div>

      <div className="mt-6">
        <TransactionList items={paymentDashboard.recentPayments} />
      </div>
    </div>
  )
}
