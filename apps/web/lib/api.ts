import type { Supplier } from '../components/SupplierCard'
import type { Product } from '../components/ProductCard'
const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
export type SupplierDetail = Supplier & { products: Product[]; certificates: string[] }
export async function listSuppliers(): Promise<Supplier[]> {
  const res = await fetch(`${BASE}/suppliers`); if (!res.ok) throw new Error('Erro ao buscar fornecedores (API)'); return res.json()
}
export async function getSupplier(id: string): Promise<SupplierDetail> {
  const res = await fetch(`${BASE}/suppliers/${id}`); if (!res.ok) throw new Error('Erro ao buscar fornecedor (API)'); return res.json()
}
export async function createOrder(input: { supplierId:string; productId:string; quantity:number; escrow:boolean; extras:string[] }) {
  const res = await fetch(`${BASE}/orders`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(input) })
  if (!res.ok) throw new Error('Erro ao criar pedido (API)'); return res.json()
}
