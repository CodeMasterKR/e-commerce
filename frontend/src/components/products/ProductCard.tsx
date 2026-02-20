import { ShoppingCart, Package } from 'lucide-react'
import { useCartStore } from '@/store/cart.store'
import { formatPrice } from '@/lib/utils'
import { toast } from 'sonner'
import { Link } from 'react-router-dom'
import type { Product } from '@/types'

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    if (product.stock === 0) return
    addItem(product)
    toast.success(`${product.name} savatga qo'shildi`)
  }

  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1 hover:border-orange-200 transition-all duration-300">

        {/* Image */}
        <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <Package className="w-14 h-14 text-gray-200" />
          )}

          {/* Out of stock overlay */}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white text-xs font-bold bg-red-500 px-3 py-1 rounded-full">Tugagan</span>
            </div>
          )}

          {/* Category badge */}
          <span className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur-sm text-slate-700 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
            {product.category.name}
          </span>

          {/* Add to cart hover btn */}
          <button
            onClick={handleAdd}
            disabled={product.stock === 0}
            className="absolute bottom-2.5 right-2.5 w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/40 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm leading-snug mb-2 group-hover:text-orange-600 transition-colors">
            {product.name}
          </h3>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-bold text-slate-900">{formatPrice(product.price)}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">
                {product.stock > 0
                  ? <span className="text-emerald-500 font-medium">{product.stock} dona bor</span>
                  : <span className="text-red-400 font-medium">Tugagan</span>
                }
              </p>
            </div>
            <button
              onClick={handleAdd}
              disabled={product.stock === 0}
              className="flex items-center gap-1 px-3 py-2 bg-orange-50 border border-orange-200 text-orange-600 text-xs font-semibold rounded-xl hover:bg-orange-500 hover:text-white hover:border-orange-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer sm:hidden"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
