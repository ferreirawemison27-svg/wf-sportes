import { writeFileSync } from 'node:fs'

const ID = '193LsZ3Om6jOjmSVp_ZaFcNr6AuzjWxIdw4i-B3ydiNs'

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

async function buscar(gid) {
  const url = `https://docs.google.com/spreadsheets/d/${ID}/export?format=csv&gid=${gid}`
  const csv = await (await fetch(url)).text()
  if (csv.includes('<html')) throw new Error('Planilha não tá pública')
  const [, ...linhas] = parseCSV(csv)
  return linhas
    .filter(l => l.length >= 5 && l[0] && l[1] && l[2])
    .map(([hora, casa, fora, onde, campeonato]) => ({
      hora, casa, fora, onde, campeonato: campeonato.toUpperCase()
    }))
}

const hoje = await buscar(0)
const amanha = await buscar(1020935075)

console.log('\n⚽ HOJE'); console.table(hoje)
console.log('\n📅 AMANHÃ'); console.table(amanha)

if (!hoje.length) throw new Error('Hoje tá vazio. Não publiquei nada.')

writeFileSync('src/data/jogos-hoje.js', `export const jogosHoje = ${JSON.stringify(hoje, null, 2)}

export const links = {
  youtube: 'https://youtube.com/@wfsportes',
  kwai: 'https://kwai.com/@wfsportes',
  instagram: 'https://instagram.com/w___ferreira49',
}
`)

if (amanha.length) {
  writeFileSync('src/data/jogos-amanha.js',
    `export const jogosAmanha = ${JSON.stringify(amanha, null, 2)}\n`)
  console.log('✅ Hoje e amanhã atualizados!')
} else {
  console.log('⚠️ Amanhã tá vazio na planilha, só atualizei hoje.')
}