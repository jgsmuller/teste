import { useEffect, useState } from 'react'
import { listSuppliers } from '../lib/api'
import { SupplierCard, type Supplier } from '../components/SupplierCard'
export default function SuppliersPage() {
  const [data,setData] = useState<Supplier[]>([])
  const [q,setQ] = useState(''); const [verified,setVerified] = useState<'all'|'yes'|'no'>('all')
  useEffect(() => { listSuppliers().then(setData).catch(console.error) }, [])
  const filtered = data.filter(s => s.name.toLowerCase().includes(q.toLowerCase()) && (verified==='all' || (verified==='yes'? s.verified : !s.verified)))
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Lista de Fornecedores</h1>
      <div className="card flex flex-col md:flex-row gap-3 md:items-center">
        <input className="border rounded-xl px-3 py-2 w-full md:w-80" placeholder="Buscar" value={q} onChange={e=>setQ(e.target.value)} />
        <select className="border rounded-xl px-3 py-2 w-full md:w-60" value={verified} onChange={e=>setVerified(e.target.value as any)}>
          <option value="all">Todos</option>
          <option value="yes">Somente verificados</option>
          <option value="no">Em análise</option>
        </select>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{filtered.map(s => <SupplierCard key={s.id} s={s} />)}</div>
    </div>
  )
}
