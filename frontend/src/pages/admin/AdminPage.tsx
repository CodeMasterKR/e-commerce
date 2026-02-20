import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Pencil, Trash2, Package, X, ShieldCheck } from 'lucide-react'
import { productsApi, categoriesApi } from '@/services/api'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { toast } from 'sonner'
import type { Product } from '@/types'

type Tab = 'products' | 'categories'

function ProductForm({ product, onClose }: { product?: Product; onClose: () => void }) {
  const qc = useQueryClient()
  const [form, setForm] = useState({
    name: product?.name ?? '',
    description: product?.description ?? '',
    price: product?.price.toString() ?? '',
    stock: product?.stock.toString() ?? '',
    imageUrl: product?.imageUrl ?? '',
    categoryId: product?.categoryId ?? '',
  })
  const [loading, setLoading] = useState(false)
  const { data: cats = [] } = useQuery({ queryKey: ['categories'], queryFn: categoriesApi.getAll })

  const handleSave = async () => {
    if (!form.name || !form.price || !form.categoryId) { toast.error('Majburiy maydonlarni to\'ldiring'); return }
    setLoading(true)
    try {
      const data = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock || '0') }
      if (product) {
        await productsApi.update(product.id, data)
        toast.success('Mahsulot yangilandi')
      } else {
        await productsApi.create(data)
        toast.success('Mahsulot qo\'shildi')
      }
      qc.invalidateQueries({ queryKey: ['products'] })
      onClose()
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Xato')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">{product ? 'Tahrirlash' : 'Yangi mahsulot'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer"><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-4">
          <Input label="Nomi *" value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} />
          <Input label="Tavsif" value={form.description} onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Narx (so'm) *" type="number" value={form.price} onChange={(e) => setForm(f => ({ ...f, price: e.target.value }))} />
            <Input label="Soni" type="number" value={form.stock} onChange={(e) => setForm(f => ({ ...f, stock: e.target.value }))} />
          </div>
          <Input label="Rasm URL" value={form.imageUrl} onChange={(e) => setForm(f => ({ ...f, imageUrl: e.target.value }))} placeholder="https://..." />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Kategoriya *</label>
            <select
              value={form.categoryId}
              onChange={(e) => setForm(f => ({ ...f, categoryId: e.target.value }))}
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400"
            >
              <option value="">Tanlang...</option>
              {cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <Button variant="outline" className="flex-1" onClick={onClose}>Bekor</Button>
          <Button className="flex-1" loading={loading} onClick={handleSave}>Saqlash</Button>
        </div>
      </div>
    </div>
  )
}

export function AdminPage() {
  const [tab, setTab] = useState<Tab>('products')
  const [editProduct, setEditProduct] = useState<Product | undefined>()
  const [showForm, setShowForm] = useState(false)
  const [newCat, setNewCat] = useState({ name: '', slug: '' })
  const qc = useQueryClient()

  const { data: products = [], isLoading: pLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => productsApi.getAll(),
  })

  const { data: categories = [], isLoading: cLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: categoriesApi.getAll,
  })

  const deleteProduct = useMutation({
    mutationFn: productsApi.remove,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['products'] }); toast.success('O\'chirildi') },
    onError: () => toast.error('Xato'),
  })

  const deleteCat = useMutation({
    mutationFn: categoriesApi.remove,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['categories'] }); toast.success('O\'chirildi') },
    onError: () => toast.error('Xato'),
  })

  const createCat = useMutation({
    mutationFn: categoriesApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['categories'] }); setNewCat({ name: '', slug: '' }); toast.success('Kategoriya qo\'shildi') },
    onError: (e: any) => toast.error(e?.response?.data?.message || 'Xato'),
  })

  return (
    <div>
      {showForm && (
        <ProductForm
          product={editProduct}
          onClose={() => { setShowForm(false); setEditProduct(undefined) }}
        />
      )}

      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center">
          <ShieldCheck className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-sm text-gray-500">Mahsulotlar va kategoriyalarni boshqaring</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-6">
        {(['products', 'categories'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${tab === t ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {t === 'products' ? 'Mahsulotlar' : 'Kategoriyalar'}
          </button>
        ))}
      </div>

      {/* Products */}
      {tab === 'products' && (
        <div>
          <div className="flex justify-end mb-4">
            <Button onClick={() => { setEditProduct(undefined); setShowForm(true) }}>
              <Plus className="w-4 h-4" />
              Yangi mahsulot
            </Button>
          </div>
          {pLoading ? (
            <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />)}</div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-5 py-3 font-medium text-gray-600">Mahsulot</th>
                    <th className="text-left px-5 py-3 font-medium text-gray-600">Kategoriya</th>
                    <th className="text-right px-5 py-3 font-medium text-gray-600">Narx</th>
                    <th className="text-right px-5 py-3 font-medium text-gray-600">Soni</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                            {p.imageUrl ? <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover rounded-lg" /> : <Package className="w-5 h-5 text-gray-300" />}
                          </div>
                          <span className="font-medium text-gray-900 line-clamp-1">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-gray-500">{p.category.name}</td>
                      <td className="px-5 py-4 text-right font-medium text-orange-600">{formatPrice(p.price)}</td>
                      <td className="px-5 py-4 text-right">
                        <span className={`font-medium ${p.stock === 0 ? 'text-red-500' : 'text-gray-900'}`}>{p.stock}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => { setEditProduct(p); setShowForm(true) }} className="p-2 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer">
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button onClick={() => { if (confirm('O\'chirishni tasdiqlang')) deleteProduct.mutate(p.id) }} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Categories */}
      {tab === 'categories' && (
        <div>
          <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-5">
            <h3 className="font-medium text-gray-900 mb-4">Yangi kategoriya qo'shish</h3>
            <div className="flex gap-3">
              <Input placeholder="Nomi (masalan: Electronics)" value={newCat.name} onChange={(e) => setNewCat(f => ({ ...f, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') }))} />
              <Input placeholder="Slug (masalan: electronics)" value={newCat.slug} onChange={(e) => setNewCat(f => ({ ...f, slug: e.target.value }))} />
              <Button onClick={() => createCat.mutate(newCat)} loading={createCat.isPending} className="whitespace-nowrap">
                <Plus className="w-4 h-4" />
                Qo'shish
              </Button>
            </div>
          </div>

          {cLoading ? (
            <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-14 bg-gray-100 rounded-xl animate-pulse" />)}</div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-5 py-3 font-medium text-gray-600">Nomi</th>
                    <th className="text-left px-5 py-3 font-medium text-gray-600">Slug</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {categories.map((c) => (
                    <tr key={c.id} className="hover:bg-gray-50">
                      <td className="px-5 py-4 font-medium text-gray-900">{c.name}</td>
                      <td className="px-5 py-4 text-gray-500 font-mono text-xs">{c.slug}</td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end">
                          <button onClick={() => { if (confirm('O\'chirishni tasdiqlang')) deleteCat.mutate(c.id) }} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
