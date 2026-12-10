import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Listagem from './pages/Listagem'
import Detalhes from './pages/Detalhes'

export default function App() {
  return (
    <Routes>
      {/* O Layout é a rota pai. Tudo que estiver dentro dele usa <Outlet /> */}
      <Route path="/" element={<Layout />}>
        
        {/* Rota raiz (index) -> quando o path for "/" */}
        <Route index element={<Home />} />
        
        {/* Rota fixa */}
        <Route path="listagem" element={<Listagem />} />
        
        {/* Rota dinâmica -> Parte 3 */}
        <Route path="item/:id" element={<Detalhes />} />

        {/* Rota fallback (404) - se digitar qualquer coisa que não existe */}
        <Route path="*" element={
          <div className="text-center mt-20">
            <h1 className="text-4xl font-bold text-slate-300 mb-2">404</h1>
            <p className="text-slate-500">Página não encontrada</p>
          </div>
        } />
        
      </Route>
    </Routes>
  )
}