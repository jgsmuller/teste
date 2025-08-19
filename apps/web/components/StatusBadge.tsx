export function StatusBadge({ status }: { status:'Producao'|'Inspecao'|'Embarque'|'Entregue' }) {
  const map = { Producao:'bg-blue-100 text-blue-700', Inspecao:'bg-amber-100 text-amber-700', Embarque:'bg-purple-100 text-purple-700', Entregue:'bg-green-100 text-green-700' } as const
  return <span className={`badge ${map[status]}`}>{status}</span>
}
