import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { createOrder, getSupplier, type SupplierDetail } from '../lib/api'
export default function CheckoutPage() {
  const { query, push } = useRouter()
  const sid = String(query.sid || ''); const pid = String(query.pid || '')
  const [supplier, setSupplier] = useState<SupplierDetail | null>(null)
  const [qty, setQty] = useState(100); const [escrow, setEscrow] = useState(true)
  const [extras, setExtras] = useState<string[]>([])
  useEffect(() => { if(sid) getSupplier(sid).then(setSupplier) }, [sid])
  const product = supplier?.products.find(p => p.id===pid)
  async function onPay() { await createOrder({ supplierId: sid, productId: pid, quantity: qty, escrow, extras }); alert('Pedido criado (mock front).'); push('/dashboard') }
  if (!supplier || !product) return <div>Carregando...</div>
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <section className="card space-y-2">
        <h1 className="text-xl font-semibold">Resumo do Pedido</h1>
        <div>Fornecedor: <b>{supplier.name}</b></div>
        <div>Produto: <b>{product.name}</b></div>
        <div className="flex items-center gap-2">Quantidade: <input type="number" className="border rounded-xl px-2 py-1 w-28" value={qty} onChange={e=>setQty(+e.target.value)} /></div>
        <div>Preço unitário: ${product.priceUsd.toLocaleString()}</div>
        <div className="font-semibold">Total: {(product.priceUsd*qty).toLocaleString()}</div>
      </section>
      <section className="space-y-4">
        <div className="card"><h2 className="font-semibold mb-2">Serviços Adicionais</h2>
          {['Inspeção de Lote','Auditoria de Fábrica'].map(opt => (
            <label key={opt} className="flex items-center gap-2">
              <input type="checkbox" checked={extras.includes(opt)} onChange={() => setExtras(v=> v.includes(opt)? v.filter(i=>i!==opt): [...v,opt])} /> {opt}
            </label>
          ))}
        </div>
        <div className="card"><h2 className="font-semibold mb-2">Pagamento (Escrow)</h2>
          <label className="flex items-center gap-2 mb-2"><input type="checkbox" checked={escrow} onChange={e=>setEscrow(e.target.checked)} />Manter pagamento protegido por escrow</label>
          <div className="grid grid-cols-2 gap-2">{['Pix','Cartão','Wire Transfer','Alipay'].map(m => <button key={m} className="btn-outline">{m}</button>)}</div>
          <button onClick={onPay} className="btn-primary mt-4 w-full">Pagar com proteção</button>
        </div>
      </section>
    </div>
  )
}
