import type { ReactNode } from 'react'
import { Bell, Menu, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { appMeta } from '../data/mockData'

type AppHeaderProps = {
  title?: string
  subtitle?: string
  compact?: boolean
  action?: ReactNode
  showSearch?: boolean
  showMenu?: boolean
  avatarText?: string
  brandMark?: boolean
}

export function AppHeader({
  title = appMeta.name,
  subtitle,
  compact = false,
  action,
  showSearch = !compact,
  showMenu = true,
  avatarText,
  brandMark = false,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/85 px-5 pb-4 pt-5 backdrop-blur">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {showMenu ? (
            <Link
              to="/home"
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"
            >
              <Menu size={20} />
            </Link>
          ) : brandMark ? (
            <img
              src="/apon-logo.png"
              alt="Apon logo"
              className="h-11 w-11 rounded-[18px] object-cover shadow-sm"
            />
          ) : null}
          <div>
            <p className="font-heading text-xl font-extrabold text-emerald-900">
              {title}
            </p>
            {subtitle ? (
              <p className="text-sm text-slate-500">{subtitle}</p>
            ) : compact ? null : (
              <p className="text-sm text-slate-500">{appMeta.tagline}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {action}
          <Link
            to="/profile"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"
          >
            {avatarText ? <span className="text-sm font-bold text-emerald-800">{avatarText}</span> : <Bell size={18} />}
          </Link>
        </div>
      </div>

      {showSearch ? (
        <div className="mt-4 flex items-center gap-3 rounded-[20px] border border-slate-100 bg-slate-50 px-4 py-3 text-slate-400">
          <Search size={18} />
          <span className="text-sm">খুঁজুন: সেবা, বাজার, চ্যাট বা বিল</span>
        </div>
      ) : null}
    </header>
  )
}
