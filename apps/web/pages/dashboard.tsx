import { StatusBadge } from '../components/StatusBadge'
const orders = [
  { id: 'o-1001', supplier: 'Shenzhen Solar Co.', item: 'Painel 500W', status: 'Producao' as const, eta: '2025-09-12' },
  { id: 'o-1002', supplier: 'Hangzhou Smart Home Ltd', item: 'Câmera Wi‑Fi', status: 'Embarque' as const, eta: '2025-09-05' }
]
export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Meus Pedidos</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {orders.map(o => (
          <div key={o.id} className="card space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">#{o.id} — {o.item}</h3>
              <StatusBadge status={o.status} />
            </div>
            <div className="text-sm text-gray-600">Fornecedor: {o.supplier}</div>
            <div className="text-sm">ETA: {new Date(o.eta).toLocaleDateString()}</div>
            <a className="btn-outline" href="#">Ver detalhes</a>
          </div>
        ))}
      </div>
      <section className="card"><h2 className="font-semibold mb-2">Documentos & Relatórios</h2><div className="text-sm text-gray-600">Upload/download de faturas, NF, relatórios de inspeção (em breve).</div></section>
    </div>
  )
}
