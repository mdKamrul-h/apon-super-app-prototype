import type { ReactNode } from 'react'
import { appMeta } from '../data/mockData'
import { cn } from '../utils/format'

type MobileShellProps = {
  children: ReactNode
  bottomInset?: boolean
}

export function MobileShell({ children, bottomInset = false }: MobileShellProps) {
  return (
    <div className="bangla-text min-h-screen bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.12),transparent_28%),linear-gradient(180deg,#f7fffd_0%,#eff5ff_52%,#f7fbff_100%)] px-3 py-6 font-sans sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-10">
        <div className="hidden max-w-sm xl:block">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-3 rounded-full border border-emerald-100 bg-white/90 px-4 py-2 shadow-sm">
              <img
                src="/apon-logo.png"
                alt="Apon logo"
                className="h-11 w-11 rounded-2xl object-cover"
              />
              <div>
                <p className="font-heading text-3xl font-extrabold tracking-tight text-emerald-900">
                  {appMeta.name}
                </p>
                <p className="text-sm text-slate-500">{appMeta.tagline}</p>
              </div>
            </div>

            <div className="card-surface p-6">
              <p className="section-label">প্রোটোটাইপ</p>
              <h1 className="mt-3 text-4xl font-extrabold leading-tight text-slate-900">
                বাংলা-প্রথম সুপার অ্যাপের হাই-ফিডেলিটি ক্লিকেবল ডেমো
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-600">
                সামাজিক সংযোগ, পেমেন্ট, ক্ষুদ্র ব্যবসা, বাজার, সেবা ও আর্থিক
                সক্ষমতা, সব এক জায়গায়।
              </p>
            </div>
          </div>
        </div>

        <div className="relative w-full max-w-[430px]">
          <div className="absolute inset-x-6 top-0 z-0 h-24 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="relative overflow-hidden rounded-[38px] border border-white/70 bg-white/85 shadow-[0_30px_80px_rgba(15,62,69,0.18)] backdrop-blur-xl">
            <div className="mx-auto mt-3 h-1.5 w-24 rounded-full bg-slate-900/10" />
            <div className={cn('min-h-[880px]', bottomInset && 'pb-24')}>{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
