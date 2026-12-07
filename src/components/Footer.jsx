import { Link } from 'react-router-dom'
export default function Footer() {
  return (
    <footer className="rodape">
      <div className="miolo rodape-grade">
        <div>
          <p className="rodape-marca">Portal Para Todos</p>
          <p>Informação acessível, cidadania e inclusão para todos.</p>
        </div>
        <nav aria-label="Links do rodapé">
          <Link to="/informacoes">Informações</Link>
          <Link to="/contatos">Contatos</Link>
          <Link to="/duvidas">Dúvidas</Link>
          <Link to="/suporte">Suporte</Link>
        </nav>
        <p className="rodape-aviso">
          Projeto educacional (TCC). Não é um site oficial do governo. Confira sempre os dados nas fontes oficiais.
        </p>
      </div>
    </footer>
  )
}
