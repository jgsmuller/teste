export type Product = { id:string; name:string; priceUsd:number; moq:number; certs:string[] }
export function ProductCard({ p, onSelect }: { p: Product; onSelect?: (p: Product) => void }) {
  return (
    <div className="card flex flex-col gap-2">
      <h4 className="font-medium">{p.name}</h4>
      <div className="text-sm text-gray-600">MOQ: {p.moq}</div>
      <div className="flex gap-2 flex-wrap">{p.certs.map(c => <span key={c} className="badge bg-gray-100 text-gray-700">{c}</span>)}</div>
      <div className="flex items-center justify-between mt-2">
        <span className="font-semibold">${p.priceUsd.toLocaleString()}</span>
        {onSelect && <button className="btn-outline" onClick={() => onSelect(p)}>Selecionar</button>}
      </div>
    </div>
  )
}
