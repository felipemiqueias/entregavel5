import { Link } from 'react-router-dom'
import { ITEMS } from '../data/items'

export default function Listagem() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Frameworks e Bibliotecas</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {ITEMS.map((item) => (
          <div
            key={item.id}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{item.emoji}</span>
              <div>
                <h3 className="font-semibold text-slate-800">{item.nome}</h3>
                <p className="text-xs text-slate-500">Criado em {item.ano}</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 line-clamp-2 flex-1 mb-4">
              {item.descricao}
            </p>
            {/* Rota dinâmica: /item/:id */}
            <Link
              to={`/item/${item.id}`}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-800 text-right"
            >
              Ver detalhes →
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}