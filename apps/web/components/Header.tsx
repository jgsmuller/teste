import Link from 'next/link'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
export function Header() {
  return (
    <header className="bg-white border-b">
      <div className="container h-16 flex items-center gap-4">
        <Link href="/" className="text-xl font-semibold text-brand-700">M2M Trade</Link>
        <div className="flex-1" />
        <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-xl px-3 py-2 w-[420px]">
          <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
          <input className="bg-transparent focus:outline-none w-full" placeholder="Buscar fornecedores ou produtos" />
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/suppliers" className="text-sm">Fornecedores</Link>
          <Link href="/dashboard" className="btn-outline">Dashboard</Link>
          <Link href="#" className="btn-primary">Entrar</Link>
        </nav>
      </div>
    </header>
  )
}
