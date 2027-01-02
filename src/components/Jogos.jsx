import { useRef } from 'react'
import html2canvas from 'html2canvas'
import { jogosHoje } from '../data/jogos-hoje'
import { jogosAmanha } from '../data/jogos-amanha'
import '../styles/jogos.css'

export default function Jogos({ dia }) {
  const jogos = dia === 'amanha' ? jogosAmanha : jogosHoje
  const titulo = dia === 'amanha' ? 'JOGOS DE AMANHÃ' : 'JOGOS DE HOJE'
  const refs = useRef({})

  const baixar = async (pag) => {
    const el = refs.current[pag]
    const canvas = await html2canvas(el, { scale: 2, backgroundColor: '#111111', useCORS: true })
    const link = document.createElement('a')
    link.download = `${titulo}-parte-${pag + 1}.png`
    link.href = canvas.toDataURL()
    link.click()
  }

  const Card = (j) => (
    <div style={{ background: '#fff', borderRadius: '12px', padding: '8px', textAlign: 'center', color: '#000', marginBottom: '8px', border: '2px solid #d4af37' }}>
      <small style={{ color: '#b8860b', fontWeight: 'bold' }}>{j.campeonato}</small><br />
      <small style={{ fontWeight: 'bold' }}>{j.hora}</small>
      <div style={{ fontWeight: 'bold', fontSize: '13px', margin: '4px 0' }}>{j.casa} X {j.fora}</div>
      <small>📺 {j.onde}</small>
    </div>
  )

  // 7 POR IMAGEM, LATERAIS IGUAIS, MEIO COM O QUE SOBRAR
  const paginas = []
  for (let i = 0; i < jogos.length; i += 7) {
    paginas.push(jogos.slice(i, i + 7))
  }

  return (
    <>
      <h2 className="titulo">{dia === 'amanha' ? '📅 Jogos de Amanhã' : '⚽ Jogos de Hoje'}</h2>

      {paginas.map((jogosPag, pag) => {
        const total = jogosPag.length
        const meioQtd = total % 2 === 0 ? 2 : 1
        const ladoQtd = (total - meioQtd) / 2
        const esquerda = jogosPag.slice(0, ladoQtd)
        const meioJogos = jogosPag.slice(ladoQtd, ladoQtd + meioQtd)
        const direita = jogosPag.slice(ladoQtd + meioQtd)

        return (
          <div key={pag} style={{ marginBottom: '30px' }}>
            <button onClick={() => baixar(pag)} style={{ padding: '10px 16px', borderRadius: '20px', background: '#d4af37', border: 'none', fontWeight: 'bold', cursor: 'pointer', margin: '10px 0' }}>
              ⬇️ Baixar Parte {pag + 1} ({total} jogos)
            </button>

            <div ref={el => refs.current[pag] = el} style={{ background: '#111111', padding: '14px', borderRadius: '14px', display: 'grid', gridTemplateColumns: '1fr 0.8fr 1fr', gap: '10px', alignItems: 'start', border: '2px solid #d4af37' }}>
              <div>{esquerda.map((j, i) => <Card key={i} {...j} />)}</div>

              <div style={{ textAlign: 'center' }}>
                <h2 style={{ color: '#d4af37', fontSize: '20px', margin: '0 0 5px', lineHeight: '1.1' }}>{titulo} {paginas.length > 1 ? `- PARTE ${pag + 1}` : ''}</h2>
                <img src="/logo.jpg" alt="WF SPORTeS" style={{ width: '100%', maxWidth: '170px', borderRadius: '12px', display: 'block', margin: '5px auto' }} />
                <div style={{ background: '#d4af37', color: '#000', borderRadius: '20px', padding: '10px', fontWeight: 'bold', fontSize: '14px', lineHeight: '1.2', margin: '10px 0' }}>
                  VC VAI ASSISTIR<br />AONDE 🫵🏽👀
                </div>
                <p style={{ color: '#d4af37', fontWeight: 'bold', fontSize: '14px', margin: '5px 0 12px' }}>@WF_SPORTeS</p>
                {meioJogos.map((j, i) => <Card key={i} {...j} />)}
              </div>

              <div>{direita.map((j, i) => <Card key={i} {...j} />)}</div>
            </div>
          </div>
        )
      })}
    </>
  )
}