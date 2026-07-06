import { Edit3, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AppHeader } from '../components/AppHeader'
import { chatFilters, chatStoryItems, chatThreads } from '../data/mockData'

export function ChatPage() {
  return (
    <div className="pb-8">
      <AppHeader title="চ্যাট" subtitle="ব্যক্তিগত, ব্যবসা ও কমিউনিটি" compact />

      <div className="px-5 pt-5">
        <div className="flex items-center gap-3 rounded-[22px] border border-slate-100 bg-slate-50 px-4 py-3 text-slate-400">
          <Search size={18} />
          <span className="text-sm">চ্যাট খুঁজুন</span>
        </div>
      </div>

      <div className="no-scrollbar mt-5 overflow-x-auto px-5">
        <div className="flex min-w-max gap-3">
          {chatStoryItems.map((story) => (
            <div
              key={story.label}
              className="card-soft flex w-[82px] shrink-0 flex-col items-center p-3 text-center"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${story.accent} text-sm font-bold text-white ring-4 ring-white`}
              >
                {story.label.slice(0, 2)}
              </div>
              <p className="mt-3 text-[11px] font-bold leading-4 text-slate-800">
                {story.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="no-scrollbar mt-5 overflow-x-auto px-5">
        <div className="flex min-w-max gap-2">
          {chatFilters.map((filter, index) => (
            <button
              key={filter}
              type="button"
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                index === 0
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 px-5 pt-5">
        {chatThreads
          .filter((thread) =>
            ['রাকিব ভাই', 'মা', 'Green Mart', 'বাজার কমিটি', 'ফারহানা আপা', 'কৃষক গ্রুপ'].includes(
              thread.name,
            ),
          )
          .map((thread) => (
            <Link
              key={thread.id}
              to="/chat/1"
              className="card-soft flex items-center justify-between gap-3 p-4"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold text-white ${thread.accent}`}
                >
                  {thread.avatarLabel ?? thread.name.slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{thread.name}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{thread.preview}</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-xs font-medium text-slate-400">{thread.time}</p>
                {thread.unread ? (
                  <span className="mt-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-emerald-600 px-2 text-xs font-bold text-white">
                    {thread.unread}
                  </span>
                ) : null}
              </div>
            </Link>
          ))}
      </div>

      <button
        type="button"
        className="fixed bottom-28 right-8 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-[0_18px_35px_rgba(16,135,124,0.35)]"
      >
        <Edit3 size={22} />
      </button>
    </div>
  )
}
