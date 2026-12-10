import { useParams, Link } from 'react-router-dom'
import { ITEMS } from '../data/items'

export default function Detalhes() {
  // useParams captura os parâmetros da URL dinâmica (ex: /item/:id)
  const { id } = useParams()

  // Procura o item que bate com o ID da URL
  const item = ITEMS.find((i) => i.id === id)

  // Se o usuário digitar uma URL que não existe (ex: /item/banana)
  if (!item) {
    return (
      <div className="mt-10 text-center rounded-2xl bg-red-50 p-10 border border-red-200">
        <h2 className="text-2xl font-bold text-red-700 mb-2">Item não encontrado 😢</h2>
        <p className="text-red-600 mb-6">O ID "{id}" não existe no nosso banco de dados.</p>
        <Link to="/listagem" className="text-indigo-600 font-medium hover:underline">
          ← Voltar para a listagem
        </Link>
      </div>
    )
  }

  return (
    <div className="mt-4 rounded-2xl bg-white p-6 sm:p-10 shadow-sm">
      <Link to="/listagem" className="text-sm text-slate-500 hover:text-slate-800 mb-6 inline-block">
        ← Voltar
      </Link>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
        <span className="text-7xl bg-slate-50 p-4 rounded-2xl">{item.emoji}</span>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">{item.nome}</h1>
          <p className="text-slate-500 text-sm">
            Criado por <strong className="text-slate-700">{item.criador}</strong> em {item.ano}
          </p>
        </div>
      </div>

      <div className="prose prose-slate max-w-none">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Sobre</h3>
        <p className="text-slate-600 leading-relaxed">{item.descricao}</p>
      </div>
      
      <div className="mt-8 pt-6 border-t border-slate-100">
         <p className="text-xs text-slate-400">ID da URL capturado: <code>{id}</code></p>
      </div>
    </div>
  )
}