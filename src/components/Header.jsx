import { NavLink, Link } from 'react-router-dom'
import { Home } from 'lucide-react'
const abas = [
  ['/', 'Início'], ['/informacoes', 'Informações'], ['/contatos', 'Contatos'],
  ['/duvidas', 'Dúvidas'], ['/suporte', 'Suporte'],
]
export default function Header() {
  return (
    <header className="topo">
      <div className="topo-linha">
        <Link to="/" className="marca" aria-label="Portal Para Todos, ir para o início">
          <span className="marca-selo" aria-hidden="true"><Home size={22} strokeWidth={2.5} /></span>
          Portal Para Todos
        </Link>
      </div>
      <nav aria-label="Menu principal" className="abas">
        {abas.map(([to, nome]) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => 'aba' + (isActive ? ' ativa' : '')}>
            {nome}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
