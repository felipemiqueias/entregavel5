import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  // Função que ajuda a estilizar o NavLink se ele estiver ativo
  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-indigo-600 text-white shadow-sm'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* NavBar Fixa no topo */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-4 py-4 sm:flex-row">
          <NavLink to="/" className="text-xl font-bold tracking-tight text-indigo-600">
            📚 Mini Wiki
          </NavLink>

          {/* Links de navegação */}
          <nav className="flex w-full justify-center gap-2 sm:w-auto sm:justify-end">
            <NavLink to="/" className={navLinkClass} end>
              Home
            </NavLink>
            <NavLink to="/listagem" className={navLinkClass}>
              Listagem
            </NavLink>
            {/* Link fixo só para exemplo, na vida real seria dinâmico */}
            <NavLink to="/item/react" className={navLinkClass}>
              Detalhes (Ex)
            </NavLink>
          </nav>
        </div>
      </header>

      {/* O Outlet renderiza a página atual aqui dentro */}
      <main className="flex-1 mx-auto w-full max-w-4xl p-4 sm:p-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-400">
        Atividade React Router · Entrega 5
      </footer>
    </div>
  )
}