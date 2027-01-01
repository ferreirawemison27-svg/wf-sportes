import { useState } from 'react'
import Header from './components/Header'
import Jogos from './components/Jogos'
import Tabelas from './components/Tabelas'
import Footer from './components/Footer'
import { links } from './data/jogos-hoje'

export default function App() {
  const [visao, setVisao] = useState('hoje')
  return (
    <div className="site">
      <Header />
      <div className="redes redes-topo">
        <a href={links.youtube} target="_blank" rel="noreferrer"><span className="icone youtube">▶</span> YouTube</a>
        <a href={links.kwai} target="_blank" rel="noreferrer"><span className="icone kwai">K</span> Kwai</a>
        <a href={links.instagram} target="_blank" rel="noreferrer"><span className="icone instagram">◎</span> Instagram</a>
      </div>
      <nav>
        <button className={visao === 'hoje' ? 'ativo' : ''} onClick={() => setVisao('hoje')}>⚽ Jogos de Hoje</button>
        <button className={visao === 'amanha' ? 'ativo' : ''} onClick={() => setVisao('amanha')}>📅 Jogos de Amanhã</button>
        <button className={visao === 'tabelas' ? 'ativo' : ''} onClick={() => setVisao('tabelas')}>🏆 Tabelas</button>
      </nav>
      {visao === 'hoje' && <Jogos dia="hoje" />}
      {visao === 'amanha' && <Jogos dia="amanha" />}
      {visao === 'tabelas' && <Tabelas />}
      <Footer visao={visao} />
    </div>
  )
}