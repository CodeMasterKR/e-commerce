import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, ShoppingBag, Star, Truck, Headphones } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import { authApi } from '@/services/api'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { toast } from 'sonner'

const features = [
  { icon: ShoppingBag, text: '10,000+ mahsulot' },
  { icon: Star, text: 'Sifat kafolati' },
  { icon: Truck, text: 'Tez yetkazib berish' },
  { icon: Headphones, text: '24/7 mijozlarga xizmat' },
]

const PRIMARY = '#ea580c'

export function LoginPage() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const data = await authApi.login({ email, password })
      setAuth(data.user, data.token)
      toast.success('Xush kelibsiz!')
      navigate('/')
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Email yoki parol noto\'g\'ri')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left: Form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-14 bg-white">
        <div className="w-full max-w-[360px]">
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-10">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md" style={{ backgroundColor: PRIMARY }}>
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-gray-900">Shop</span>
              <span className="text-lg font-bold" style={{ color: PRIMARY }}>Uz</span>
            </div>
          </div>

          <div className="mb-7">
            <h1 className="text-2xl font-bold text-gray-900 mb-1.5">Xush kelibsiz!</h1>
            <p className="text-sm text-gray-500">Akkauntingizga kiring</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="siz@email.com"
              icon={<Mail className="w-4 h-4" />}
              required
              autoFocus
            />
            <Input
              label="Parol"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              icon={<Lock className="w-4 h-4" />}
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full text-white font-semibold py-3 rounded-xl transition-all text-sm disabled:opacity-60 !mt-6 flex items-center justify-center gap-2 shadow-lg cursor-pointer hover:opacity-90"
              style={{ backgroundColor: PRIMARY, boxShadow: `0 8px 24px ${PRIMARY}33` }}
            >
              {loading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              Kirish
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center text-sm text-gray-500">
            Akkauntingiz yo'qmi?{' '}
            <Link to="/register" className="font-semibold hover:opacity-80" style={{ color: PRIMARY }}>
              Ro'yxatdan o'ting
            </Link>
          </div>
        </div>
      </div>

      {/* Right: Brand panel */}
      <div className="hidden lg:flex w-[480px] flex-shrink-0 flex-col items-center justify-center p-14 relative overflow-hidden bg-slate-900">
        {/* Dot grid */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1.5px, transparent 0)',
          backgroundSize: '28px 28px',
        }} />
        {/* Orange glow */}
        <div className="absolute -right-10 top-1/3 w-64 h-64 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: PRIMARY }} />
        <div className="absolute -left-10 bottom-1/4 w-48 h-48 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: PRIMARY }} />

        <div className="relative z-10 text-white max-w-xs w-full">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${PRIMARY}25`, border: `1px solid ${PRIMARY}40` }}>
              <ShoppingBag className="w-6 h-6" style={{ color: PRIMARY }} />
            </div>
            <div>
              <span className="text-2xl font-bold text-white">Shop</span>
              <span className="text-2xl font-bold" style={{ color: PRIMARY }}>Uz</span>
            </div>
          </div>

          <h2 className="text-3xl font-extrabold leading-snug mb-4 text-white">
            Online xarid<br />
            <span style={{ color: PRIMARY }}>qulayligi</span>
          </h2>
          <p className="text-sm leading-relaxed mb-10 text-slate-400">
            Eng yaxshi mahsulotlarni qulay narxlarda toping va tez yetkazib oling.
          </p>

          <ul className="space-y-4">
            {features.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-slate-300">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${PRIMARY}20` }}>
                  <Icon size={15} style={{ color: PRIMARY }} />
                </div>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
