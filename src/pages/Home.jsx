import { Link } from 'react-router-dom'
import { ArrowRight, Phone, ShieldCheck, Type, Volume2, Contrast, Keyboard } from 'lucide-react'
import IlustracaoGeracoes from '../assets/IlustracaoGeracoes.jsx'
import { atalhos } from '../data/atalhos.js'

const recursos = [
  [Type, 'Letras maiores', 'Aumente ou diminua o texto quando precisar.'],
  [Volume2, 'Leitura em voz alta', 'Ouça cada assunto, uma seção por vez.'],
  [Contrast, 'Alto contraste', 'Cores mais fortes para enxergar melhor.'],
  [Keyboard, 'Uso pelo teclado', 'Todas as páginas funcionam sem mouse.'],
]

export default function Home() {
  return (
    <>
      <section className="heroi">
        <div className="miolo heroi-grade">
          <div>
            <h1>Seus direitos, explicados do jeito simples.</h1>
            <p className="heroi-texto">
              O Portal Para Todos reúne informações sobre saúde, aposentadoria, assistência social e serviços públicos.
              Sem cadastro, sem pressa e sem termos difíceis.
            </p>
            <div className="heroi-botoes">
              <Link className="botao botao-neon" to="/informacoes">Conhecer meus direitos <ArrowRight size={22} aria-hidden="true" /></Link>
              <Link className="botao botao-contorno" to="/contatos"><Phone size={20} aria-hidden="true" /> Ver telefones</Link>
            </div>
          </div>
          <IlustracaoGeracoes />
        </div>
      </section>

      <section className="miolo bloco" aria-labelledby="t-atalhos">
        <h2 id="t-atalhos">Para onde você quer ir?</h2>
        <ul className="atalhos">
          {atalhos.map(({ to, icone: Icone, titulo, texto, cor }) => (
            <li key={to}>
              <Link to={to} className={`atalho cor-${cor}`}>
                <Icone size={34} aria-hidden="true" />
                <span className="atalho-titulo">{titulo}</span>
                <span>{texto}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="miolo bloco" aria-labelledby="t-urgencia">
        <div className="destaque cor-amarelo">
          <ShieldCheck size={36} aria-hidden="true" />
          <div>
            <h2 id="t-urgencia">Em caso de emergência, ligue</h2>
            <p className="emerg">
              <a href="tel:190"><strong>190</strong> Polícia</a>
              <a href="tel:192"><strong>192</strong> SAMU</a>
              <a href="tel:193"><strong>193</strong> Bombeiros</a>
            </p>
            <p>A lista completa, com serviços de saúde e INSS, está na página <Link to="/contatos">Contatos</Link>.</p>
          </div>
        </div>
      </section>

      <section className="miolo bloco duas" aria-labelledby="t-porque">
        <div>
          <h2 id="t-porque">Por que a informação importa?</h2>
          <p>Quem conhece seus direitos consegue pedir ajuda no lugar certo, evita golpes e resolve as coisas com mais autonomia.</p>
          <p>Por isso este portal explica tudo em frases curtas, com exemplos do dia a dia e fontes oficiais para conferir.</p>
        </div>
        <div className="destaque cor-azul">
          <div>
            <h3>Informação é um direito</h3>
            <p>A Constituição garante o acesso à informação. Aqui você aprende como usá-lo.</p>
          </div>
        </div>
      </section>

      <section className="bloco-cheio" aria-labelledby="t-acess">
        <div className="miolo">
          <h2 id="t-acess">Feito para todo mundo usar</h2>
          <ul className="recursos">
            {recursos.map(([Icone, nome, texto]) => (
              <li key={nome}><Icone size={30} aria-hidden="true" /><strong>{nome}</strong><span>{texto}</span></li>
            ))}
          </ul>
          <Link className="botao botao-roxo" to="/suporte">Aprender a usar os recursos</Link>
        </div>
      </section>
    </>
  )
}
