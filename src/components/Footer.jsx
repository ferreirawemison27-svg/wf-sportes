import { baixarJogos } from '../utils/baixarJogos'
import '../styles/footer.css'

export default function Footer({ visao }) {
  const textoBotao = visao === 'amanha' ? '⬇️ BAIXAR JOGOS DE AMANHÃ' : visao === 'tabelas' ? '⬇️ BAIXAR TABELA' : '⬇️ BAIXAR JOGOS DE HOJE'

  return (
    <footer>
      <button className="btn-baixar" onClick={() => baixarJogos(visao)}>{textoBotao}</button>
      <p>© 2027 WF SPORTES - Todos os direitos reservados</p>
    </footer>
  )
}