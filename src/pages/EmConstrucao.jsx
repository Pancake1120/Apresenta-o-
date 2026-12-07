import { Link } from 'react-router-dom'
export default function EmConstrucao({ titulo }) {
  return (
    <section className="miolo">
      <h1>{titulo}</h1>
      <p>Esta página será feita nas próximas etapas.</p>
      <Link className="botao botao-roxo" to="/">Voltar ao início</Link>
    </section>
  )
}
