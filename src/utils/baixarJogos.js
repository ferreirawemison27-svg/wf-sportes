import { jogosHoje } from "../data/jogos-hoje";
import { jogosAmanha } from "../data/jogos-amanha";
import { criar } from "../data/campeonatos";

export function baixarJogos(visao = 'hoje') {
  if (visao === 'tabelas') return baixarTabela()

  const ehAmanha = visao === 'amanha'
  const jogos = ehAmanha ? jogosAmanha : jogosHoje
  const titulo = ehAmanha ? '📅 JOGOS DE AMANHÃ' : '⚽ JOGOS DE HOJE'
  const nomeArquivo = ehAmanha ? 'jogos-de-amanha-wf-sportes.png' : 'jogos-de-hoje-wf-sportes.png'
  const data = new Date()
  if (ehAmanha) data.setDate(data.getDate() + 1)
  const dataTexto = data.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })

  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 420 + jogos.length * 240 + 320
  const ctx = canvas.getContext('2d')
  const H = canvas.height

  function desenhar(foto) {
    if (foto) {
      const escala = Math.max(1080 / foto.width, H / foto.height)
      const w = foto.width * escala, h = foto.height * escala
      ctx.drawImage(foto, (1080 - w) / 2, (H - h) / 2, w, h)
      ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 0, 1080, H)
    } else { ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, 1080, H) }
    ctx.fillStyle = '#d4af37'; ctx.fillRect(0, 0, 1080, 14)
    ctx.font = 'bold 88px Arial'; ctx.textAlign = 'center'; ctx.fillText('WF SPORTES', 540, 120)
    ctx.fillStyle = '#fff'; ctx.font = 'bold 36px Arial'; ctx.fillText(titulo, 540, 195)
    ctx.fillStyle = '#d4af37'; ctx.font = '30px Arial'; ctx.fillText(dataTexto.toUpperCase(), 540, 240)
    jogos.forEach((j, i) => {
      const y = 300 + i * 240
      ctx.fillStyle = 'rgba(22,22,22,0.92)'; ctx.beginPath(); ctx.roundRect(50, y, 980, 200, 24); ctx.fill()
      ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3; ctx.stroke()
      ctx.fillStyle = '#d4af37'; ctx.beginPath(); ctx.roundRect(80, y + 30, 160, 60, 30); ctx.fill()
      ctx.fillStyle = '#000'; ctx.font = 'bold 36px Arial'; ctx.fillText(j.hora, 160, y + 72)
      ctx.fillStyle = '#d4af37'; ctx.font = 'bold 26px Arial'; ctx.fillText(j.campeonato, 540, y + 42)
      ctx.fillStyle = '#fff'; ctx.font = 'bold 36px Arial'; ctx.fillText(j.casa, 480, y + 100)
      ctx.fillStyle = '#d4af37'; ctx.font = 'bold 48px Arial'; ctx.fillText('X', 650, y + 105)
      ctx.fillStyle = '#fff'; ctx.font = 'bold 36px Arial'; ctx.fillText(j.fora, 820, y + 100)
      ctx.fillStyle = '#aaa'; ctx.font = '28px Arial'; ctx.fillText(`📺 ${j.onde}`, 540, y + 165)
    })
    ctx.fillStyle = '#fff'; ctx.font = 'bold 42px Arial'; ctx.fillText('▶️ SIGAM O WF SPORTES', 540, H - 110)
    ctx.fillStyle = '#d4af37'; ctx.fillText('NO YOUTUBE', 540, H - 55)
    const link = document.createElement('a'); link.download = nomeArquivo; link.href = canvas.toDataURL(); link.click()
  }
  const foto = new Image(); foto.src = '/foto.jpg'
  foto.onload = () => desenhar(foto); foto.onerror = () => desenhar(null)
}

function baixarTabela() {
  const atual = window.__tabelaAtual
  if (!atual) return alert('Abre uma tabela primeiro')
  const times = criar(atual.times)
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 360 + times.length * 64 + 220
  const ctx = canvas.getContext('2d')
  const H = canvas.height

  function desenhar(foto) {
    if (foto) {
      const escala = Math.max(1080 / foto.width, H / foto.height)
      const w = foto.width * escala, h = foto.height * escala
      ctx.drawImage(foto, (1080 - w) / 2, (H - h) / 2, w, h)
      ctx.fillStyle = 'rgba(0,0,0,0.72)'; ctx.fillRect(0, 0, 1080, H)
    } else { ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, 1080, H) }
    ctx.fillStyle = '#d4af37'; ctx.fillRect(0, 0, 1080, 14)
    ctx.textAlign = 'center'; ctx.font = 'bold 88px Arial'; ctx.fillText('WF SPORTES', 540, 120)
    ctx.fillStyle = '#fff'; ctx.font = 'bold 42px Arial'; ctx.fillText(`🏆 ${atual.nome.toUpperCase()}`, 540, 195)
    ctx.fillStyle = '#d4af37'; ctx.font = 'bold 28px Arial'
    ctx.fillText('#        TIME                         P    J    V    E    D    SG    %', 540, 270)
    times.forEach((t, i) => {
      const y = 330 + i * 64
      ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(22,22,22,0.92)'
      ctx.beginPath(); ctx.roundRect(40, y - 42, 1000, 56, 12); ctx.fill()
      ctx.fillStyle = '#d4af37'; ctx.font = 'bold 30px Arial'; ctx.textAlign = 'center'; ctx.fillText(t.pos, 90, y)
      ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(t.time, 140, y)
      ctx.textAlign = 'center'
      ctx.fillText(t.p, 640, y); ctx.fillText(t.j, 700, y); ctx.fillText(t.v, 760, y)
      ctx.fillText(t.e, 820, y); ctx.fillText(t.d, 880, y); ctx.fillText(t.sg, 940, y)
      ctx.fillText(`${t.aproveitamento}%`, 1000, y)
    })
    ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = 'bold 42px Arial'
    ctx.fillText('▶️ SIGAM O WF SPORTES', 540, H - 110)
    ctx.fillStyle = '#d4af37'; ctx.fillText('NO YOUTUBE', 540, H - 55)
    const link = document.createElement('a')
    link.download = `tabela-${atual.id}-wf-sportes.png`
    link.href = canvas.toDataURL(); link.click()
  }
  const foto = new Image(); foto.src = '/foto.jpg'
  foto.onload = () => desenhar(foto); foto.onerror = () => desenhar(null)
}