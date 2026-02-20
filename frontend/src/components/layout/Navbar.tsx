import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, User, LogOut, ShoppingBag, ShieldCheck, Package } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import { useCartStore } from '@/store/cart.store'

export function Navbar() {
  const { user, logout } = useAuthStore()
  const count = useCartStore((s) => s.count())
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-50 bg-slate-900 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center shadow-md shadow-orange-500/30">
            <ShoppingBag className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-white tracking-tight">Shop</span>
            <span className="text-lg font-bold text-orange-400 tracking-tight">Uz</span>
          </div>
        </Link>

        {/* Right */}
        <div className="flex items-center gap-1.5">

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-2 px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="text-sm font-medium hidden sm:block">Savat</span>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 rounded-full bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center px-1 shadow-md">
                {count > 99 ? '99+' : count}
              </span>
            )}
          </Link>

          {user ? (
            <>
              {user.role === 'ADMIN' && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-orange-400 bg-orange-500/10 border border-orange-500/20 rounded-xl hover:bg-orange-500/20 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Admin
                </Link>
              )}
              <Link
                to="/orders"
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
              >
                <Package className="w-4 h-4" />
                <span className="hidden sm:block">Buyurtmalar</span>
              </Link>
              <div className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-400">
                <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center">
                  <User className="w-3.5 h-3.5 text-slate-300" />
                </div>
                <span className="hidden md:block">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="p-2.5 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors cursor-pointer"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
              >
                Kirish
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 rounded-xl transition-colors shadow-md shadow-orange-500/25"
              >
                Ro'yxatdan o'tish
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
