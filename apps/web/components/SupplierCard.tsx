import Link from 'next/link'
import { CheckBadgeIcon } from '@heroicons/react/24/solid'
export type Supplier = { id:string; name:string; country:string; verified:boolean; rating:number; tags:string[] }
export function SupplierCard({ s }: { s: Supplier }) {
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            {s.name}
            {s.verified ? (<span className="badge-green"><CheckBadgeIcon className="h-4 w-4"/> Verificado</span>) : (<span className="badge-amber">Em análise</span>)}
          </h3>
          <p className="text-sm text-gray-500">{s.country}</p>
        </div>
        <div className="text-yellow-500">⭐ {s.rating.toFixed(1)}</div>
      </div>
      <div className="flex flex-wrap gap-2">
        {s.tags.map(t => <span key={t} className="badge bg-gray-100 text-gray-700">{t}</span>)}
      </div>
      <div className="flex gap-2">
        <Link className="btn-primary" href={`/supplier/${s.id}`}>Ver mais</Link>
        <Link className="btn-outline" href={`/supplier/${s.id}#chat`}>Conversar</Link>
      </div>
    </div>
  )
}
