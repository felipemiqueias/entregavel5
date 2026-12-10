import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-10 text-center shadow-sm mt-4 sm:mt-10">
      <span className="text-6xl mb-4">👋</span>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Bem-vindo à Mini Wiki</h1>
      <p className="text-slate-500 max-w-md mb-8">
        Esta é uma SPA (Single Page Application) construída com React Router. 
        Navegue pelas rotas sem recarregar a página!
      </p>
      <Link
        to="/listagem"
        className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Ver a Listagem →
      </Link>
    </div>
  )
}