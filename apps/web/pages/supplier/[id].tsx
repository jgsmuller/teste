import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { getSupplier, type SupplierDetail } from '../../lib/api'
import { ProductCard } from '../../components/ProductCard'
export default function SupplierDetailPage() {
  const { query } = useRouter(); const id = String(query.id || '')
  const [supplier, setSupplier] = useState<SupplierDetail | null>(null)
  const [selected, setSelected] = useState<string>('')
  useEffect(() => { if(id) getSupplier(id).then(setSupplier).catch(console.error) }, [id])
  if (!supplier) return <div>Carregando...</div>
  return (
    <div className="space-y-6">
      <header className="card flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div><h1 className="text-2xl font-bold">{supplier.name}</h1><p className="text-gray-600">{supplier.country} · Certificados: {supplier.certificates.join(', ')}</p></div>
        <a href="#chat" className="btn-outline">Iniciar chat</a>
      </header>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Catálogo</h2>
        <div className="grid md:grid-cols-3 gap-4">{supplier.products.map(p => (<ProductCard key={p.id} p={p} onSelect={(prod)=>setSelected(prod.id)} />))}</div>
        {selected && <a className="btn-primary" href={`/checkout?sid=${supplier.id}&pid=${selected}`}>Fazer pedido</a>}
      </section>
      <section id="chat" className="card"><h2 className="font-semibold mb-2">Chat traduzido (placeholder)</h2><div className="text-sm text-gray-600">Integração futura com tradução PT↔CN (API).</div></section>
    </div>
  )
}
