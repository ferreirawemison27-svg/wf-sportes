import { jogosHoje } from '../data/jogos-hoje'
import { jogosAmanha } from '../data/jogos-amanha'
import '../styles/jogos.css'

export default function Jogos({ dia }) {
  const jogos = dia === 'amanha' ? jogosAmanha : jogosHoje
  const titulo = dia === 'amanha' ? '📅 Jogos de Amanhã' : '⚽ Jogos de Hoje'

  return (
    <>
      <h2 className="titulo">{titulo}</h2>
      <div className="jogos">
        {jogos.map((j, i) => (
          <div className="jogo" key={i}>
            <span className="hora">{j.hora}</span>
            <div>
              <small style={{ color: '#d4af37', fontWeight: 'bold' }}>{j.campeonato}</small><br />
              <b>{j.casa} x {j.fora}</b>
              <p>📺 {j.onde}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}