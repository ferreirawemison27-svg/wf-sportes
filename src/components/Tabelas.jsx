import { useState, useEffect } from 'react'
import { criar, campeonatos, categorias } from '../data/campeonatos'
import { tabelas } from '../data/tabelas'
import '../styles/tabelas.css'

const Bandeira = ({ codigo }) => {
  if (!codigo) return null
  const src = codigo.startsWith('http') ? codigo : `https://flagcdn.com/w40/${codigo}.png`
  return <img src={src} alt="" style={{ width: 22, height: 15, borderRadius: 3, verticalAlign: 'middle', marginRight: 6, objectFit: 'cover' }} />
}

export default function Tabelas() {
  const [aba, setAba] = useState('serieA')
  const [categoria, setCategoria] = useState('brasileiro')
  const lista = campeonatos.filter((c) => c.categoria === categoria)
  const atual = campeonatos.find((c) => c.id === aba) || lista[0]
  const linhasBrutas = tabelas[atual.id]?.length ? tabelas[atual.id] : criar(atual.times || [])
  const linhas = linhasBrutas.map((t, i) => ({
    pos: t.pos ?? i + 1,
    time: typeof t.time === 'string' ? t.time : (t.time?.name || ''),
    p: t.p ?? 0, j: t.j ?? 0, v: t.v ?? 0, e: t.e ?? 0, d: t.d ?? 0,
    gp: t.gp ?? 0, gc: t.gc ?? 0, sg: t.sg ?? 0,
    aproveitamento: t.aproveitamento ?? 0
  }))

  useEffect(() => { window.__tabelaAtual = atual }, [atual])

  return (
    <div translate="no" className="notranslate">
      <h2 className="titulo">🏆 Tabelas</h2>
      <nav>
        {categorias.map((cat) => (
          <button key={cat.id} className={categoria === cat.id ? 'ativo' : ''} onClick={() => { setCategoria(cat.id); setAba(campeonatos.find((c) => c.categoria === cat.id).id) }}>
            {cat.id === 'mundo' ? '🌍 ' : <Bandeira codigo={cat.bandeira} />}
            {cat.nome}
          </button>
        ))}
      </nav>
      <nav>
        {lista.map((c) => (
          <button key={c.id} className={aba === c.id ? 'ativo' : ''} onClick={() => setAba(c.id)}>
            <Bandeira codigo={c.bandeira} />
            {c.nome}
          </button>
        ))}
      </nav>
      <div className="tabela-wrap" key={aba}>
        <table>
          <thead>
            <tr><th>#</th><th>Time</th><th>P</th><th>J</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th><th>%</th></tr>
          </thead>
          <tbody>
            {linhas.map((t, i) => (
              <tr key={aba + '-' + i}>
                <td>{t.pos}</td>
                <td className="time">{t.time}</td>
                <td><b>{t.p}</b></td>
                <td>{t.j}</td><td>{t.v}</td><td>{t.e}</td><td>{t.d}</td>
                <td>{t.gp}</td><td>{t.gc}</td><td>{t.sg}</td>
                <td>{t.aproveitamento}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}AnimationPlaybackEvent