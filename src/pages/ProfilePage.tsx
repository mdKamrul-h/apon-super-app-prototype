import { BadgeCheck, ChevronRight, LogOut, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AppHeader } from '../components/AppHeader'
import { profileData, profileMenu } from '../data/mockData'

export function ProfilePage() {
  return (
    <div className="pb-8">
      <AppHeader title="প্রোফাইল" subtitle="অ্যাকাউন্ট, পছন্দ ও সহায়তা" compact />

      <div className="px-5 pt-5">
        <div className="overflow-hidden rounded-[30px] bg-gradient-to-br from-emerald-800 via-teal-700 to-sky-700 p-5 text-white">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-white/15 text-2xl font-black">
              আ
            </div>
            <div className="min-w-0">
              <p className="text-xl font-extrabold leading-7">{profileData.name}</p>
              <p className="mt-1 text-sm text-white/75">{profileData.phone}</p>
              <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                <BadgeCheck size={14} />
                <span>{profileData.verified}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 px-5">
        <div className="rounded-[24px] bg-emerald-50 p-4 text-sm text-emerald-800">
          <div className="flex gap-3">
            <ShieldCheck size={18} className="mt-0.5" />
            <p>আপনার অ্যাকাউন্ট এবং ডেটা সুরক্ষিত রাখতে নিরাপত্তা সেটিংস নিয়মিত দেখুন।</p>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-3 px-5">
        {profileMenu.map((item) => {
          const isSecurity = item === 'নিরাপত্তা'
          const isLogout = item === 'লগ আউট'

          const content = (
            <div
              className={`card-soft flex w-full items-center justify-between p-4 text-left ${
                isLogout ? 'text-rose-600' : ''
              }`}
            >
              <span className="min-w-0 pr-3 text-sm font-semibold leading-6">{item}</span>
              {isLogout ? (
                <LogOut size={18} className="text-rose-400" />
              ) : (
                <ChevronRight size={18} className="shrink-0 text-slate-400" />
              )}
            </div>
          )

          return isSecurity ? (
            <Link key={item} to="/security">
              {content}
            </Link>
          ) : (
            <button key={item} type="button" className="w-full">
              {content}
            </button>
          )
        })}
      </div>
    </div>
  )
}
