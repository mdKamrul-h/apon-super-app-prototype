import { useMemo, useState } from 'react'
import { CheckCircle2, Minus, Plus, Search, ShoppingCart, Store } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { BanglaButton } from '../components/BanglaButton'
import { ProductCard } from '../components/ProductCard'
import { marketplaceProducts, paymentDashboard } from '../data/mockData'
import { formatTaka } from '../utils/format'

const categories = ['সব', 'চাল', 'ডাল', 'তেল', 'মসলা', 'পরিষ্কার'] as const

type CartState = Record<string, number>

export function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('সব')
  const [cart, setCart] = useState<CartState>({})
  const [showCart, setShowCart] = useState(false)
  const [orderSuccess, setOrderSuccess] = useState(false)

  const filteredProducts = useMemo(
    () =>
      activeCategory === 'সব'
        ? marketplaceProducts
        : marketplaceProducts.filter((product) => product.category === activeCategory),
    [activeCategory],
  )

  const cartItems = marketplaceProducts.filter((product) => (cart[product.id] ?? 0) > 0)
  const itemCount = cartItems.reduce((sum, product) => sum + (cart[product.id] ?? 0), 0)
  const subtotal = cartItems.reduce(
    (sum, product) => sum + product.price * (cart[product.id] ?? 0),
    0,
  )
  const deliveryFee = itemCount > 0 ? 60 : 0
  const total = subtotal + deliveryFee

  function updateQuantity(productId: string, change: number) {
    setCart((current) => {
      const next = Math.max(0, (current[productId] ?? 0) + change)
      if (next === 0) {
        const { [productId]: _, ...rest } = current
        return rest
      }
      return { ...current, [productId]: next }
    })
  }

  function handleOrderConfirm() {
    setShowCart(false)
    setOrderSuccess(true)
  }

  return (
    <div className="pb-32">
      <AppHeader title="Green Mart" subtitle="মিরপুর-১০, ঢাকা" compact />

      <div className="px-5 pt-5">
        <div className="flex items-center gap-3 rounded-[22px] border border-slate-100 bg-slate-50 px-4 py-3 text-slate-400">
          <Search size={18} />
          <span className="text-sm">পণ্য খুঁজুন</span>
        </div>
      </div>

      <div className="no-scrollbar mt-5 overflow-x-auto px-5">
        <div className="flex min-w-max gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                activeCategory === category
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 px-5">
        <div className="overflow-hidden rounded-[30px] bg-gradient-to-br from-emerald-700 via-green-600 to-lime-500 p-5 text-white shadow-[0_20px_40px_rgba(35,125,90,0.24)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-white/80">নিত্য পণ্য, কম দাম</p>
              <p className="mt-2 max-w-[210px] text-2xl font-extrabold leading-8">
                আজকের প্রয়োজনীয় বাজার এক ট্যাপে
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-white/15">
              <Store size={22} />
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('সব')
              requestAnimationFrame(() => {
                document.getElementById('marketplace-products')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              })
            }}
            className="mt-5 rounded-full bg-white px-4 py-3 text-sm font-bold text-emerald-700"
          >
            দেখুন
          </button>
        </div>
      </div>

      <div id="marketplace-products" className="mt-5 grid grid-cols-2 gap-3 px-5">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            quantity={cart[product.id] ?? 0}
            onAdd={() => updateQuantity(product.id, 1)}
          />
        ))}
      </div>

      {itemCount > 0 ? (
        <div className="fixed bottom-24 left-1/2 z-30 w-[calc(100%-2rem)] max-w-[398px] -translate-x-1/2">
          <div className="overflow-hidden rounded-[28px] bg-gradient-to-r from-emerald-700 via-teal-600 to-sky-600 p-[1px] shadow-[0_24px_45px_rgba(16,66,74,0.22)]">
            <div className="flex items-center justify-between rounded-[27px] bg-white/95 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <ShoppingCart size={19} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">কার্টে পণ্য</p>
                  <p className="text-xs text-slate-500">
                    {itemCount} টি পণ্য • {formatTaka(total)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowCart(true)}
                className="rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white"
              >
                কার্ট দেখুন
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {showCart ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-[398px] rounded-[32px] bg-white p-5 shadow-[0_24px_50px_rgba(15,23,42,0.22)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xl font-extrabold text-slate-900">কার্ট</p>
                <p className="text-sm text-slate-500">চেকআউটের আগে দেখে নিন</p>
              </div>
              <button
                type="button"
                onClick={() => setShowCart(false)}
                className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600"
              >
                বন্ধ
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {cartItems.map((product) => (
                <div key={product.id} className="rounded-[22px] bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{product.title}</p>
                      <p className="mt-1 text-xs text-slate-500">{product.unit}</p>
                    </div>
                    <p className="text-sm font-extrabold text-slate-900">
                      {formatTaka(product.price * (cart[product.id] ?? 0))}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white px-2 py-2 shadow-sm">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, -1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="min-w-8 text-center text-sm font-bold text-slate-900">
                        {cart[product.id] ?? 0}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">পরিমাণ</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[24px] bg-emerald-50 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">পণ্যের মূল্য</span>
                <span className="font-bold text-slate-900">{formatTaka(subtotal)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-slate-600">ডেলিভারি ফি</span>
                <span className="font-bold text-slate-900">{formatTaka(deliveryFee)}</span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-emerald-100 pt-3">
                <span className="text-base font-bold text-slate-900">মোট</span>
                <span className="text-xl font-black text-emerald-700">{formatTaka(total)}</span>
              </div>
            </div>

            <div className="mt-5">
              <BanglaButton onClick={handleOrderConfirm}>অর্ডার নিশ্চিত করুন</BanglaButton>
            </div>
          </div>
        </div>
      ) : null}

      {orderSuccess ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-[398px] overflow-hidden rounded-[32px] bg-gradient-to-br from-emerald-600 via-teal-600 to-green-500 p-[1px] shadow-[0_24px_50px_rgba(17,130,119,0.35)]">
            <div className="rounded-[31px] bg-white p-5">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={34} />
              </div>
              <div className="mt-4 text-center">
                <p className="text-2xl font-black text-slate-900">অর্ডার সফল হয়েছে!</p>
                <p className="mt-2 text-sm text-slate-500">
                  {paymentDashboard.qrPayment.merchant} থেকে আপনার অর্ডার গ্রহণ করা হয়েছে
                </p>
                <p className="mt-3 text-3xl font-black text-emerald-700">{formatTaka(total)}</p>
              </div>
              <div className="mt-5">
                <BanglaButton
                  onClick={() => {
                    setOrderSuccess(false)
                    setCart({})
                  }}
                >
                  ঠিক আছে
                </BanglaButton>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
