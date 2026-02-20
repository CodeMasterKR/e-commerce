import { Navbar } from './Navbar'
import { Toaster } from 'sonner'
import type { ReactNode } from 'react'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between text-sm text-gray-400">
          <span>© 2024 ShopUz. Barcha huquqlar himoyalangan.</span>
          <span className="text-orange-500 font-medium">Made with ❤️</span>
        </div>
      </footer>
      <Toaster position="top-right" richColors />
    </div>
  )
}
