export function Footer() {
  return (
    <footer className="mt-10 border-t bg-white">
      <div className="container py-8 text-sm text-gray-600 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} M2M Trade — Pagamento protegido por escrow</p>
        <div className="flex gap-4">
          <a href="#">Termos</a>
          <a href="#">Privacidade</a>
          <a href="#">Suporte</a>
        </div>
      </div>
    </footer>
  )
}
