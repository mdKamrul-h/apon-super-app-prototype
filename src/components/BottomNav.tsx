import { NavLink } from 'react-router-dom'
import { bottomNavItems } from '../data/mockData'
import { cn } from '../utils/format'

export function BottomNav() {
  return (
    <nav className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-2rem)] max-w-[398px] -translate-x-1/2 rounded-[26px] border border-white/70 bg-white/92 p-2 shadow-[0_24px_45px_rgba(16,66,74,0.18)] backdrop-blur-xl">
      <div className="grid grid-cols-5 gap-1">
        {bottomNavItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center rounded-[20px] px-2 py-2 text-[11px] font-semibold transition',
                isActive
                  ? 'bg-gradient-to-b from-emerald-500 to-teal-600 text-white shadow-lg'
                  : 'text-slate-500 hover:bg-slate-50',
              )
            }
          >
            <Icon size={18} />
            <span className="mt-1 min-w-0 text-center leading-tight">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
