import { useState } from 'react'
import Header from './components/Header'
import Jogos from './components/Jogos'
import Tabelas from './components/Tabelas'
import Footer from './components/Footer'

export default function App() {
  const [visao, setVisao] = useState('jogos')
  return (
    <div className="site">
      <Header />
      <nav>
        <button className={visao === 'jogos' ? 'ativo' : ''} onClick={() => setVisao('jogos')}>⚽ Jogos de Hoje</button>
        <button className={visao === 'tabelas' ? 'ativo' : ''} onClick={() => setVisao('tabelas')}>🏆 Tabelas</button>
      </nav>
      {visao === 'jogos' ? <Jogos /> : <Tabelas />}
      <Footer />
    </div>
  )
}