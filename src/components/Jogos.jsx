import { jogos } from '../data/jogos'
import '../styles/jogos.css'
export default function Jogos() {
  return (
    <>
      <h2 className="titulo">⚽ Jogos de Hoje</h2>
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