import { ArrowLeft, Mic, Paperclip, Phone, Play, SendHorizonal } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { BanglaButton } from '../components/BanglaButton'
import { chatMessages, chatThreads } from '../data/mockData'

export function ChatDetailPage() {
  const { id } = useParams()
  const thread = chatThreads.find((item) => item.id === id) ?? chatThreads[0]

  return (
    <div className="flex min-h-[880px] flex-col bg-[linear-gradient(180deg,#eefdf7_0%,#f9fffc_20%,#ffffff_100%)]">
      <div className="border-b border-slate-100 bg-white/92 px-5 pb-4 pt-5 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/chat"
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"
            >
              <ArrowLeft size={18} />
            </Link>
            <div className={`flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-bold text-white ${thread.accent}`}>
              {thread.avatarLabel ?? 'রা'}
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">রাকিব ভাই</p>
              <p className="text-xs text-emerald-600">অনলাইনে</p>
            </div>
          </div>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"
          >
            <Phone size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-4 px-5 py-5">
        {chatMessages.map((message) => {
          if (message.type === 'voice') {
            return (
              <div
                key={message.id}
                className="max-w-[78%] rounded-[24px] rounded-bl-md bg-white px-4 py-3 text-sm shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"
                  >
                    <Play size={16} />
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <span className="h-1.5 w-8 rounded-full bg-emerald-400" />
                      <span className="h-1.5 w-10 rounded-full bg-emerald-300" />
                      <span className="h-1.5 w-6 rounded-full bg-emerald-200" />
                      <span className="h-1.5 w-12 rounded-full bg-emerald-300" />
                    </div>
                    <p className="mt-2 text-[11px] text-slate-400">{message.duration}</p>
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-slate-400">{message.time}</p>
              </div>
            )
          }

          return (
            <div
              key={message.id}
              className={`max-w-[80%] rounded-[24px] px-4 py-3 text-sm shadow-sm ${
                message.sender === 'me'
                  ? 'ml-auto rounded-br-md bg-emerald-100 text-slate-800'
                  : 'rounded-bl-md bg-white text-slate-700'
              }`}
            >
              <p className="leading-6">{message.text}</p>
              <p className="mt-2 text-[11px] text-slate-400">{message.time}</p>
            </div>
          )
        })}

        <div className="ml-auto max-w-[84%] rounded-[26px] border border-emerald-100 bg-emerald-50 p-4 shadow-sm">
          <p className="text-xs font-semibold text-emerald-700">পেমেন্ট রিকোয়েস্ট</p>
          <p className="mt-3 text-sm font-bold text-slate-900">চা খাওয়ার বিল</p>
          <p className="mt-2 text-3xl font-black text-slate-900">৳ ৪৫০</p>
          <p className="mt-1 text-xs text-slate-500">রাকিব ভাই আপনাকে পেমেন্ট করতে বলছেন</p>
          <Link to="/payment/send" className="mt-4 block">
            <BanglaButton>পেমেন্ট করুন</BanglaButton>
          </Link>
        </div>
      </div>

      <div className="border-t border-slate-100 bg-white/95 px-5 py-4 backdrop-blur">
        <div className="flex items-center gap-2 rounded-[24px] border border-slate-200 bg-white px-3 py-2 shadow-sm">
          <input
            className="w-full border-0 bg-transparent text-sm outline-none"
            placeholder="মেসেজ লিখুন"
          />
          <button type="button" className="text-slate-400">
            <Paperclip size={18} />
          </button>
          <button type="button" className="text-slate-400">
            <Mic size={18} />
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-white"
          >
            <SendHorizonal size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
