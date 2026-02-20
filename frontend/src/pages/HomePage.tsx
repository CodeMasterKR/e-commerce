import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Search, Tag } from 'lucide-react'
import { productsApi, categoriesApi } from '@/services/api'
import { ProductCard } from '@/components/products/ProductCard'
import { cn } from '@/lib/utils'

export function HomePage() {
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState<string | undefined>()
  const [debouncedSearch, setDebouncedSearch] = useState('')

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: categoriesApi.getAll,
  })

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products', categoryId, debouncedSearch],
    queryFn: () => productsApi.getAll({ categoryId, search: debouncedSearch || undefined }),
  })

  const handleSearch = (val: string) => {
    setSearch(val)
    clearTimeout((window as any).__searchTimer)
    ;(window as any).__searchTimer = setTimeout(() => setDebouncedSearch(val), 400)
  }

  return (
    <div>
      {/* Hero */}
      <div className="relative rounded-3xl overflow-hidden mb-8 bg-slate-900">
        {/* background pattern */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }} />
        {/* orange glow */}
        <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute -left-10 -bottom-10 w-56 h-56 rounded-full bg-orange-400/10 blur-2xl" />

        <div className="relative z-10 px-8 py-12 md:px-12 md:py-16">
          <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/25 text-orange-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
            O'zbekistonning eng yaxshi do'koni
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-3">
            Sifatli mahsulotlarni<br />
            <span className="text-orange-400">qulay narxlarda</span> toping
          </h1>
          <p className="text-slate-400 text-base mb-8 max-w-md">
            Minglab mahsulotlar orasidan o'zingizga mosini tanlang va tez yetkazib oling.
          </p>

          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400 pointer-events-none" />
            <input
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Mahsulot qidiring..."
              className="w-full bg-slate-800/80 border border-slate-700 text-white placeholder:text-slate-500 pl-11 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Category filter */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider mr-1">
          <Tag className="w-3.5 h-3.5" />
          Kategoriya
        </div>
        <button
          onClick={() => setCategoryId(undefined)}
          className={cn(
            'px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer border',
            !categoryId
              ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/20'
              : 'bg-white border-gray-200 text-gray-600 hover:border-orange-300 hover:text-orange-600'
          )}
        >
          Barchasi
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategoryId(cat.id === categoryId ? undefined : cat.id)}
            className={cn(
              'px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer border',
              categoryId === cat.id
                ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/20'
                : 'bg-white border-gray-200 text-gray-600 hover:border-orange-300 hover:text-orange-600'
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Products */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 h-72 animate-pulse" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-24">
          <Search className="w-16 h-16 mx-auto mb-4 text-gray-200" />
          <p className="text-lg text-gray-400">Mahsulot topilmadi</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-500 mb-4 font-medium">{products.length} ta mahsulot topildi</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </>
      )}
    </div>
  )
}
