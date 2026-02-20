import { Link, useNavigate } from 'react-router-dom'
import { Trash2, ShoppingCart, Package, ArrowLeft, CreditCard, Tag } from 'lucide-react'
import { useCartStore } from '@/store/cart.store'
import { useAuthStore } from '@/store/auth.store'
import { ordersApi } from '@/services/api'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { toast } from 'sonner'
import { useState } from 'react'

export function CartPage() {
  const { items, removeItem, updateQty, clearCart, total } = useCartStore()
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleCheckout = async () => {
    if (!user) {
      toast.error('Buyurtma berish uchun kiring')
      navigate('/login')
      return
    }
    setLoading(true)
    try {
      await ordersApi.create(items.map((i) => ({ productId: i.product.id, quantity: i.quantity })))
      clearCart()
      toast.success('Buyurtma muvaffaqiyatli berildi!')
      navigate('/orders')
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Xato yuz berdi')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-24">
        <div className="w-24 h-24 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-5">
          <ShoppingCart className="w-12 h-12 text-orange-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Savat bo'sh</h2>
        <p className="text-gray-400 mb-8">Xarid qilishni boshlang!</p>
        <Link to="/">
          <Button className="bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/25" size="lg">
            Xarid qilish
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div>
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 mb-6 transition-colors font-medium">
        <ArrowLeft className="w-4 h-4" />
        Xarid davom ettirish
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Savat <span className="text-gray-400 font-normal text-lg">({items.length} xil mahsulot)</span>
      </h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-20 h-20 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0 overflow-hidden border border-gray-100">
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <Package className="w-8 h-8 text-gray-200" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 line-clamp-1 text-sm">{product.name}</h3>
                <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                  <Tag className="w-3 h-3" />{product.category.name}
                </p>
                <p className="text-orange-500 font-bold mt-1.5 text-sm">{formatPrice(product.price)}</p>
              </div>
              <div className="flex flex-col items-end gap-3">
                <button
                  onClick={() => removeItem(product.id)}
                  className="text-gray-300 hover:text-red-500 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button onClick={() => updateQty(product.id, quantity - 1)} className="px-3 py-1 text-gray-600 hover:bg-orange-50 hover:text-orange-500 cursor-pointer font-bold">−</button>
                  <span className="px-3 py-1 text-sm font-bold border-x border-gray-200 min-w-[2.5rem] text-center">{quantity}</span>
                  <button onClick={() => updateQty(product.id, quantity + 1)} className="px-3 py-1 text-gray-600 hover:bg-orange-50 hover:text-orange-500 cursor-pointer font-bold">+</button>
                </div>
                <p className="text-sm font-bold text-slate-800">{formatPrice(product.price * quantity)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div>
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-5 text-lg">Buyurtma xulosasi</h2>

            <div className="space-y-2.5 mb-5">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between text-sm">
                  <span className="text-gray-500 truncate flex-1 mr-2">{product.name} × {quantity}</span>
                  <span className="font-medium whitespace-nowrap text-slate-700">{formatPrice(product.price * quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 mb-6">
              <div className="flex justify-between font-extrabold text-xl">
                <span>Jami</span>
                <span className="text-orange-500">{formatPrice(total())}</span>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/25"
              onClick={handleCheckout}
              loading={loading}
            >
              <CreditCard className="w-5 h-5" />
              Buyurtma berish
            </Button>

            <button
              onClick={clearCart}
              className="w-full mt-3 text-sm text-gray-400 hover:text-red-500 transition-colors cursor-pointer py-2"
            >
              Savatni tozalash
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
