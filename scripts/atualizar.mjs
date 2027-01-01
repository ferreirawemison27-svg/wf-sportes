import { writeFileSync } from 'fs'

const chave = process.env.API_FOOTBALL_KEY

const campeonatos = {
  71: ['BRASILEIRÃO', 'Premiere / Globo'],
  72: ['SÉRIE B', 'Premiere'],
  73: ['COPA DO BRASIL', 'Premiere / Globo'],
  13: ['LIBERTADORES', 'ESPN / Paramount+'],
  11: ['SUL-AMERICANA', 'ESPN / Paramount+'],
  39: ['PREMIER LEAGUE', 'ESPN / Disney+'],
  140: ['LA LIGA', 'ESPN / Disney+'],
  135: ['SÉRIE A ITALIANA', 'ESPN / Disney+'],
  78: ['BUNDESLIGA', 'CazéTV / OneFootball'],
  61: ['LIGUE 1', 'CazéTV'],
  94: ['LIGA PORTUGAL', 'ESPN / Disney+'],
  2: ['CHAMPIONS LEAGUE', 'TNT / Max'],
  3: ['EUROPA LEAGUE', 'CazéTV / Band'],
  848: ['CONFERENCE LEAGUE', 'CazéTV'],
  188: ['A-LEAGUE', 'YouTube A-Leagues'],
  307: ['SAUDITA', 'CazéTV / Band'],
  253: ['MLS', 'Apple TV'],
  262: ['MEXICANO', 'ESPN / Disney+'],
  128: ['ARGENTINO', 'ESPN / Disney+'],
  88: ['HOLANDÊS', 'ESPN / Disney+'],
  203: ['TURCO', 'ESPN / Disney+'],
  179: ['ESCOCÊS', 'YouTube Canal Gol Brasil'],
  144: ['BELGA', 'DAZN'],
  136: ['SÉRIE B ITALIANA', 'SportyNet / YouTube'],
  40: ['CHAMPIONSHIP', 'ESPN / Disney+'],
  45: ['COPA DA INGLATERRA', 'ESPN / Disney+'],
  48: ['COPA DA LIGA INGLESA', 'ESPN / Disney+'],
}

function dataBR(dias = 0) {
  const d = new Date(Date.now() + dias * 86400000)
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(d)
}

async function buscar(dia) {
  const r = await fetch(`https://v3.football.api-sports.io/fixtures?date=${dia}&timezone=America/Sao_Paulo`, {
    headers: { 'x-apisports-key': chave }
  })
  const j = await r.json()
  return j.response
    .filter(x => campeonatos[x.league.id])
    .map(x => ({
      hora: x.fixture.date.slice(11, 16),
      casa: x.teams.home.name,
      fora: x.teams.away.name,
      onde: campeonatos[x.league.id][1],
      campeonato: campeonatos[x.league.id][0]
    }))
    .sort((a, b) => a.hora.localeCompare(b.hora))
}

const hoje = await buscar(dataBR(0))
const amanha = await buscar(dataBR(1))

const texto = `export const jogosHoje = ${JSON.stringify(hoje, null, 2)}

export const jogosAmanha = ${JSON.stringify(amanha, null, 2)}

export const links = {
  youtube: 'https://youtube.com/@wf_sportes?si=bdIGAmXfMlp1Z4hz',
  kwai: 'https://k.kwai.com/u/@WF_SPORTeS/CIRABgeJ',
  instagram: 'https://www.instagram.com/wf_sportes',
}
`

writeFileSync('src/data/jogos-hoje.js', texto)

const textoAmanha = `export const jogosAmanha = ${JSON.stringify(amanha, null, 2)}

export const links = {
  youtube: 'https://youtube.com/@wf_sportes?si=bdIGAmXfMlp1Z4hz',
  kwai: 'https://k.kwai.com/u/@WF_SPORTeS/CIRABgeJ',
  instagram: 'https://www.instagram.com/wf_sportes',
}
`

writeFileSync('src/data/jogos-amanha.js', textoAmanha)
console.log('Hoje:', hoje.length, 'Amanha:', amanha.length)
const ligasTabela = {
  serieA: [71, 'br'], serieB: [72, 'br'], serieC: [75, 'br'],
  premier: [39, 'eu'], laliga: [140, 'eu'], serieAIt: [135, 'eu'],
  mls: [253, 'br'], arabia: [307, 'eu'],
}

async function buscarTabela(id, tipo) {
  const ano = new Date().getFullYear()
  const mes = new Date().getMonth() + 1
  let temporada = tipo === 'eu' && mes < 7 ? ano - 1 : ano
  for (let i = 0; i < 2; i++) {
    const r = await fetch(`https://v3.football.api-sports.io/standings?league=${id}&season=${temporada}`, {
      headers: { 'x-apisports-key': chave }
    })
    const j = await r.json()
    const lista = j.response?.[0]?.league?.standings?.[0]
    if (lista?.length) return lista.map(t => ({
      pos: t.rank, time: t.team.name, p: t.points,
      j: t.all.played, v: t.all.win, e: t.all.draw, d: t.all.lose,
      gp: t.all.goals.for, gc: t.all.goals.against, sg: t.goalsDiff,
      aproveitamento: t.all.played ? Math.round(t.points / (t.all.played * 3) * 100) : 0
    }))
    temporada--
  }
  return []
}

const tabelas = {}
for (const [nome, [id, tipo]] of Object.entries(ligasTabela)) {
  tabelas[nome] = await buscarTabela(id, tipo)
  console.log('Tabela', nome, tabelas[nome].length)
}
writeFileSync('src/data/tabelas.js', `export const tabelas = ${JSON.stringify(tabelas, null, 2)}\n`)