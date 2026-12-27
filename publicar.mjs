import { writeFileSync } from 'node:fs'

const ID = '193LsZ3Om6jOjmSVp_ZaFcNr6AuzjWxIdw4i-B3ydiNs'
const url = `https://docs.google.com/spreadsheets/d/${ID}/export?format=csv&gid=0`

const csv = await (await fetch(url)).text()
console.log(csv.slice(0, 500))
if (csv.includes('<html')) throw new Error('Planilha não tá pública')

function parseCSV(texto) {
  const linhas = []
  let linha = [], campo = '', aspas = false
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i]
    if (aspas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++ }
      else if (c === '"') aspas = false
      else campo += c
    } else if (c === '"') aspas = true
    else if (c === ',') { linha.push(campo.trim()); campo = '' }
    else if (c === '\n') { linha.push(campo.trim()); linhas.push(linha); linha = []; campo = '' }
    else if (c !== '\r') campo += c
  }
  if (campo || linha.length) { linha.push(campo.trim()); linhas.push(linha) }
  return linhas
}

const [cabecalho, ...linhas] = parseCSV(csv)
console.log('Colunas:', cabecalho)

const jogos = linhas
  .filter(l => l.length >= 5 && l[0] && l[1] && l[2])
  .map(([hora, casa, fora, onde, campeonato]) => ({
    hora, casa, fora, onde, campeonato: campeonato.toUpperCase()
  }))

if (!jogos.length) throw new Error('Nenhum jogo válido. Não publiquei nada.')

console.table(jogos)
const conteudo = `export const jogosHoje = ${JSON.stringify(jogos, null, 2)}

export const links = {
  youtube: 'https://youtube.com/@wfsportes',
  kwai: 'https://kwai.com/@wfsportes',
  instagram: 'https://instagram.com/w___ferreira49',
}
`
writeFileSync('src/data/jogos-hoje.js', conteudo)
console.log('✅ jogos-hoje.js atualizado!')