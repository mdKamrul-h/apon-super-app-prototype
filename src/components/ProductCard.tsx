import { Egg, Leaf, Package2, Plus, ShoppingBasket, Wheat } from 'lucide-react'
import type { ProductItem } from '../data/mockData'
import { formatTaka } from '../utils/format'

type ProductCardProps = {
  product: ProductItem
  onAdd?: () => void
  quantity?: number
}

const productIcons = {
  চাল: Wheat,
  ডাল: Package2,
  তেল: ShoppingBasket,
  মসলা: Leaf,
  পরিষ্কার: Egg,
}

export function ProductCard({ product, onAdd, quantity = 0 }: ProductCardProps) {
  const Icon = productIcons[product.category]

  return (
    <div className="card-soft p-3">
      <div className={`flex h-24 items-center justify-center rounded-[20px] bg-gradient-to-br ${product.accent}`}>
        <Icon size={34} className="text-slate-700" />
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold leading-5 text-slate-900">{product.title}</p>
          <p className="text-xs text-slate-500">{product.unit}</p>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
          {product.badge}
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-sm font-extrabold text-slate-900">{formatTaka(product.price)}</p>
        <button
          type="button"
          onClick={onAdd}
          className="flex h-9 min-w-9 items-center justify-center rounded-2xl bg-emerald-600 px-3 text-white"
        >
          <Plus size={18} />
          {quantity > 0 ? <span className="ml-1 text-xs font-bold">{quantity}</span> : null}
        </button>
      </div>
    </div>
  )
}
