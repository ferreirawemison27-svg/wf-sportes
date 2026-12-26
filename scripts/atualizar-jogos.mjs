import fs from 'fs'
const url = process.env.SHEET_URL
const csv = await (await fetch(url)).text()
const linhas = csv.trim().split('\n').slice(1).filter(Boolean)
const jogos = linhas.map(l => {
  const partes = l.split(',').map(s => s.trim().replace(/^"|"$/g, ''))
  const [hora, casa, fora, onde, campeonato] = partes
  return { hora: hora.slice(0,5), casa, fora, onde, campeonato: campeonato || 'MARANHENSE' }
})
const conteudo = `export const jogos = ${JSON.stringify(jogos, null, 2)}\n\nexport const links = {\n  youtube: 'https://youtube.com/@wfsportes',\n  kwai: 'https://kwai.com/@wfsportes',\n  instagram: 'https://instagram.com/w___ferreira49',\n}\n`
fs.writeFileSync('src/data/jogos.js', conteudo)
console.log('Atualizado:', jogos.length)