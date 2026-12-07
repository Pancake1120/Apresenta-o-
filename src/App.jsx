import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import EmConstrucao from './pages/EmConstrucao.jsx'

export default function App() {
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/informacoes" element={<EmConstrucao titulo="Informações" />} />
          <Route path="/contatos" element={<EmConstrucao titulo="Contatos" />} />
          <Route path="/duvidas" element={<EmConstrucao titulo="Dúvidas" />} />
          <Route path="/suporte" element={<EmConstrucao titulo="Suporte" />} />
          <Route path="*" element={<EmConstrucao titulo="Página não encontrada" />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
