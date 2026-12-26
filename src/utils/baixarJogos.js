import { jogos } from '../data/jogos'

export function baixarJogos() {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 420 + jogos.length * 240 + 320
  const ctx = canvas.getContext('2d')
  const H = canvas.height

  function desenhar(foto) {
    if (foto) {
      const escala = Math.max(1080 / foto.width, H / foto.height)
      const w = foto.width * escala
      const h = foto.height * escala
      ctx.drawImage(foto, (1080 - w) / 2, (H - h) / 2, w, h)
      ctx.fillStyle = 'rgba(0,0,0,0.55)'
      ctx.fillRect(0, 0, 1080, H)
    } else {
      ctx.fillStyle = '#0a0a0a'
      ctx.fillRect(0, 0, 1080, H)
    }
    ctx.fillStyle = '#d4af37'
    ctx.fillRect(0, 0, 1080, 14)
    ctx.font = 'bold 88px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('WF SPORTES', 540, 120)
    const hoje = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 36px Arial'
    ctx.fillText('⚽ JOGOS DE HOJE', 540, 195)
    ctx.fillStyle = '#d4af37'
    ctx.font = '30px Arial'
    ctx.fillText(hoje.toUpperCase(), 540, 240)
    jogos.forEach((j, i) => {
      const y = 300 + i * 240
      ctx.fillStyle = 'rgba(22,22,22,0.92)'
      ctx.beginPath()
      ctx.roundRect(50, y, 980, 200, 24)
      ctx.fill()
      ctx.strokeStyle = '#d4af37'
      ctx.lineWidth = 3
      ctx.stroke()
      ctx.fillStyle = '#d4af37'
      ctx.beginPath()
      ctx.roundRect(80, y + 30, 160, 60, 30)
      ctx.fill()
      ctx.fillStyle = '#000'
      ctx.font = 'bold 36px Arial'
      ctx.fillText(j.hora, 160, y + 72)
      // CAMPEONATO DO JOGO
      ctx.fillStyle = '#d4af37'
      ctx.font = 'bold 26px Arial'
      ctx.fillText(j.campeonato, 540, y + 42)
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 36px Arial'
      ctx.fillText(j.casa, 480, y + 100)
      ctx.fillStyle = '#d4af37'
      ctx.font = 'bold 48px Arial'
      ctx.fillText('X', 650, y + 105)
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 36px Arial'
      ctx.fillText(j.fora, 820, y + 100)
      ctx.fillStyle = '#aaa'
      ctx.font = '28px Arial'
      ctx.fillText(`📺 ${j.onde}`, 540, y + 165)
    })
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 42px Arial'
    ctx.fillText('▶️ SIGAM O WF SPORTES', 540, H - 110)
    ctx.fillStyle = '#d4af37'
    ctx.fillText('NO YOUTUBE', 540, H - 55)
    const link = document.createElement('a')
    link.download = 'jogos-de-hoje-wf-sportes.png'
    link.href = canvas.toDataURL()
    link.click()
  }
  const foto = new Image()
  foto.src = '/foto.jpg'
  foto.onload = () => desenhar(foto)
  foto.onerror = () => desenhar(null)
}