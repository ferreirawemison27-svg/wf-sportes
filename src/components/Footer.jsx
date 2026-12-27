import { links } from '../data/jogos-hoje'
import { baixarJogos } from '../utils/baixarJogos'
import '../styles/footer.css'

export default function Footer({ visao }) {
  const textoBotao = visao === 'amanha' ? '⬇️ BAIXAR JOGOS DE AMANHÃ' : visao === 'tabelas' ? '⬇️ BAIXAR TABELA' : '⬇️ BAIXAR JOGOS DE HOJE'

  return (
    <footer>
      <button className="btn-baixar" onClick={() => baixarJogos(visao)}>{textoBotao}</button>
      <h3>Siga o WF SPORTES</h3>
      <div className="redes">
        <a href={links.youtube} target="_blank" rel="noreferrer">▶️ YouTube</a>
        <a href={links.kwai} target="_blank" rel="noreferrer">🧡 Kwai</a>
        <a href={links.instagram} target="_blank" rel="noreferrer">📸 Instagram</a>
      </div>
      <p>© 2026 WF SPORTES - Todos os direitos reservados</p>
    </footer>
  )
}