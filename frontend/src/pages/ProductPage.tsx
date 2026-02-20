import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ShoppingCart, ArrowLeft, Package, CheckCircle, AlertCircle } from 'lucide-react'
import { productsApi } from '@/services/api'
import { useCartStore } from '@/store/cart.store'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { toast } from 'sonner'
import { useState } from 'react'

export function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const addItem = useCartStore((s) => s.addItem)
  const [qty, setQty] = useState(1)

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productsApi.getOne(id!),
  })

  if (isLoading) return (
    <div className="animate-pulse">
      <div className="h-8 w-24 bg-gray-200 rounded-lg mb-6" />
      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="h-80 bg-gray-100" />
          <div className="p-8 space-y-4">
            <div className="h-4 bg-gray-100 rounded w-1/3" />
            <div className="h-7 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-100 rounded w-full" />
            <div className="h-4 bg-gray-100 rounded w-2/3" />
          </div>
        </div>
      </div>
    </div>
  )

  if (isError || !product) return (
    <div className="text-center py-20">
      <p className="text-gray-500">Mahsulot topilmadi</p>
      <Link to="/" className="text-orange-500 hover:underline mt-2 inline-block">Asosiy sahifaga qaytish</Link>
    </div>
  )

  const handleAdd = () => {
    addItem(product, qty)
    toast.success(`${qty} ta "${product.name}" savatga qo'shildi`)
  }

  return (
    <div>
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 mb-6 transition-colors font-medium">
        <ArrowLeft className="w-4 h-4" />
        Orqaga
      </Link>

      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative h-80 md:h-auto bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-10 min-h-[320px]">
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.name} className="max-h-full max-w-full object-contain drop-shadow-xl" />
            ) : (
              <Package className="w-32 h-32 text-gray-200" />
            )}
            <span className="absolute top-4 left-4 bg-white text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
              {product.category.name}
            </span>
          </div>

          {/* Info */}
          <div className="p-8 flex flex-col">
            <h1 className="text-2xl font-bold text-gray-900 mb-3 leading-snug">{product.name}</h1>

            {product.description && (
              <p className="text-gray-500 text-sm leading-relaxed mb-6">{product.description}</p>
            )}

            <div className="mt-auto">
              {/* Price */}
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-extrabold text-slate-900">{formatPrice(product.price)}</span>
              </div>

              {/* Stock */}
              <div className={`flex items-center gap-2 text-sm font-medium mb-6 ${product.stock > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                {product.stock > 0
                  ? <><CheckCircle className="w-4 h-4" /> Mavjud — {product.stock} dona</>
                  : <><AlertCircle className="w-4 h-4" /> Tugagan</>
                }
              </div>

              {/* Qty selector */}
              {product.stock > 0 && (
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-sm font-medium text-gray-600">Miqdor:</span>
                  <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="px-4 py-2.5 text-gray-600 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer font-bold text-base"
                    >−</button>
                    <span className="px-5 py-2.5 text-sm font-bold min-w-[3rem] text-center border-x border-gray-200">{qty}</span>
                    <button
                      onClick={() => setQty(Math.min(product.stock, qty + 1))}
                      className="px-4 py-2.5 text-gray-600 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer font-bold text-base"
                    >+</button>
                  </div>
                </div>
              )}

              <Button
                size="lg"
                onClick={handleAdd}
                disabled={product.stock === 0}
                className="w-full bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/25"
              >
                <ShoppingCart className="w-5 h-5" />
                {product.stock === 0 ? 'Tugagan' : `Savatga qo'shish — ${formatPrice(product.price * qty)}`}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
