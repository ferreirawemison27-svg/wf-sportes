import { useState } from 'react'
import Header from './components/Header'
import Jogos from './components/Jogos'
import Tabelas from './components/Tabelas'
import Footer from './components/Footer'

export default function App() {
  const [visao, setVisao] = useState('hoje')
  return (
    <div className="site">
      <Header />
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