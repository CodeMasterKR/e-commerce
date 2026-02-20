import { useQuery } from '@tanstack/react-query'
import { Package, Clock, ShoppingBag } from 'lucide-react'
import { ordersApi } from '@/services/api'
import { formatPrice, formatDate, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'

export function OrdersPage() {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['my-orders'],
    queryFn: ordersApi.myOrders,
  })

  if (isLoading) return (
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="bg-white rounded-2xl border border-gray-100 h-40 animate-pulse shadow-sm" />
      ))}
    </div>
  )

  if (orders.length === 0) return (
    <div className="text-center py-24">
      <div className="w-24 h-24 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-5">
        <ShoppingBag className="w-12 h-12 text-orange-200" />
      </div>
      <h2 className="text-2xl font-bold text-gray-700 mb-2">Buyurtmalar yo'q</h2>
      <p className="text-gray-400">Hali hech narsa sotib olmadingiz</p>
    </div>
  )

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Mening buyurtmalarim</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-5">
              <div>
                <p className="text-xs text-gray-400 font-mono mb-1">
                  Buyurtma #{order.id.slice(-8).toUpperCase()}
                </p>
                <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  {formatDate(order.createdAt)}
                </div>
              </div>
              <Badge className={ORDER_STATUS_COLORS[order.status]}>
                {ORDER_STATUS_LABELS[order.status]}
              </Badge>
            </div>

            <div className="space-y-3 mb-5">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {item.product.imageUrl ? (
                      <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      <Package className="w-6 h-6 text-gray-200" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{item.product.name}</p>
                    <p className="text-xs text-gray-400">{item.quantity} × {formatPrice(item.price)}</p>
                  </div>
                  <p className="text-sm font-bold text-slate-800 whitespace-nowrap">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
              <span className="text-sm text-gray-400">{order.items.length} ta mahsulot</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xs text-gray-400">Jami:</span>
                <span className="font-extrabold text-orange-500 text-lg">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
