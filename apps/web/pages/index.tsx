import Link from 'next/link'
import { SupplierCard, type Supplier } from '../components/SupplierCard'
const featured: Supplier[] = [
  { id: 's1', name: 'Shenzhen Solar Co.', country: 'China', verified: true, rating: 4.7, tags: ['Energia Solar','ISO9001','CE'] },
  { id: 's2', name: 'Hangzhou Smart Home Ltd', country: 'China', verified: true, rating: 4.5, tags: ['Eletrônicos','FCC','RoHS'] },
]
export default function Home() {
  return (
    <div className="space-y-8">
      <section className="grid md:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold">Importe com segurança da China</h1>
          <p className="text-gray-600">Fornecedores verificados, pagamento com proteção <b>escrow</b> e serviços de inspeção.</p>
          <div className="flex gap-3">
            <Link href="/suppliers" className="btn-primary">Encontrar fornecedores</Link>
            <a href="#como-funciona" className="btn-outline">Como funciona</a>
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-2">Categorias em alta</h3>
          <div className="grid grid-cols-2 gap-3">
            {['Eletrônicos','Energia Solar','Têxtil','Casa Inteligente'].map(c => (<div key={c} className="card cursor-pointer hover:shadow">{c}</div>))}
          </div>
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Fornecedores em destaque</h2>
        <div className="grid md:grid-cols-2 gap-4">{featured.map(s => <SupplierCard key={s.id} s={s} />)}</div>
      </section>
      <section id="como-funciona" className="grid md:grid-cols-3 gap-4">
        {[{t:'Verifique',d:'Veja certificados e auditorias.'},{t:'Negocie',d:'Chat traduzido PT↔CN embutido.'},{t:'Pague com Escrow',d:'Valor liberado somente após confirmação.'}].map(step => (
          <div key={step.t} className="card"><h4 className="font-semibold mb-1">{step.t}</h4><p className="text-gray-600 text-sm">{step.d}</p></div>
        ))}
      </section>
    </div>
  )
}
