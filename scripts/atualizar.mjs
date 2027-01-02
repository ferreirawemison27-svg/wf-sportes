import { writeFileSync } from 'fs'

const chave = process.env.API_FOOTBALL_KEY

const campeonatos = {
  71: ['BRASILEIRÃO', 'Globo / Record / CazéTV / Prime Video / Premiere / SporTV'],
  72: ['SÉRIE B', 'SportyNet / ESPN / Disney+ / Premiere / XSports'],
  73: ['COPA DO BRASIL', 'Globo / Prime Video / ESPN / Disney+'],
  13: ['LIBERTADORES', 'Globo / ESPN / Disney+ / HBO Max / SporTV'],
  11: ['SUL-AMERICANA', 'ESPN / Disney+ / TNT Sports YouTube'],
  39: ['PREMIER LEAGUE', 'ESPN / Disney+ / CazéTV'],
  140: ['LA LIGA', 'CazéTV / SportyNet'],
  135: ['SÉRIE A ITALIANA', 'ESPN / Disney+ / SportyNet'],
  78: ['BUNDESLIGA', 'SporTV / CazéTV / SportyNet / Canal GOAT / XSports / OneFootball'],
  61: ['LIGUE 1', 'CazéTV / XSports / CNN Brasil'],
  94: ['LIGA PORTUGAL', 'ESPN / Disney+'],
  2: ['CHAMPIONS LEAGUE', 'HBO Max / TNT / SBT'],
  3: ['EUROPA LEAGUE', 'ESPN / Disney+ / CazéTV / Band / Prime Video / Canal GOAT'],
  848: ['CONFERENCE LEAGUE', 'ESPN / Disney+ / CazéTV / Canal GOAT / Prime Video'],
  188: ['A-LEAGUE', 'YouTube A-Leagues'],
  307: ['SAUDITA', 'Canal GOAT / XSports / Band Sports'],
  253: ['MLS', 'Apple TV'],
  262: ['MEXICANO', 'ESPN / Disney+ / SportyNet'],
  128: ['ARGENTINO', 'ESPN / Disney+'],
  88: ['HOLANDÊS', 'ESPN / Disney+'],
  203: ['TURCO', 'ESPN / Disney+ / DAZN'],
  179: ['ESCOCÊS', 'ESPN / Disney+'],
  144: ['BELGA', 'ESPN / Disney+'],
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
  serieA: 'bra.1', serieB: 'bra.2', serieC: 'bra.3', serieD: 'bra.4',
  premier: 'eng.1', laliga: 'esp.1', serieAIt: 'ita.1',
  mls: 'usa.1', arabia: 'ksa.1',
  carioca: 'bra.carioca', paulista: 'bra.paulista', maranhense: 'bra.maranhense',
}

async function buscarTabela(slug) {
  const r = await fetch(`https://site.api.espn.com/apis/v2/sports/soccer/${slug}/standings`)
  const j = await r.json()
  const lista = (j.children || []).flatMap(c => c.standings?.entries || c.entries || [])
  return lista.map((e, i) => {
    const s = Object.fromEntries(e.stats.map(x => [x.name, x.value]))
    const jogos = s.gamesPlayed || 0
    return {
      pos: i + 1, time: e.team.displayName, p: s.points || 0,
      j: jogos, v: s.wins || 0, e: s.ties || 0, d: s.losses || 0,
      gp: s.pointsFor || 0, gc: s.pointsAgainst || 0,
      sg: (s.pointsFor || 0) - (s.pointsAgainst || 0),
      aproveitamento: jogos ? Math.round((s.points || 0) / (jogos * 3) * 100) : 0
    }
  })
}

const tabelas = {}
for (const [nome, slug] of Object.entries(ligasTabela)) {
  tabelas[nome] = await buscarTabela(slug)
  console.log('Tabela', nome, tabelas[nome].length)
}

const ligasGoal = {
  serieC: ['Serie C', 'Serie C'],
  paulista: ['Paulista A1', 'Paulista A1'],
  maranhense: ['Maranhense 1', 'Maranhense 1'],
}

async function buscarGoal(busca, exato) {
  const auth = { Authorization: `Bearer ${process.env.GOAL_API_KEY}` }
  const r = await fetch(`https://api.goal-api.com/v1/leagues?search=${encodeURIComponent(busca)}&limit=20`, { headers: auth })
  const j = await r.json()
  const lista = j.data || []
  const liga = lista.find(l => l.name === exato && (l.country?.name || l.country) === 'Brazil') || lista[0]
  if (!liga) return []
  const r2 = await fetch(`https://api.goal-api.com/v1/standings/${liga.id}?limit=200`, { headers: auth })
  const j2 = await r2.json()
  const linhas = Array.isArray(j2.data) ? j2.data : []
  const mapa = new Map()
  for (const t of linhas) {
    const jogos = Number(t.overallLeaguePlayed ?? t.played ?? 0)
    const pontos = Number(t.overallLeaguePTS ?? t.points ?? 0)
    const gp = Number(t.overallLeagueGF ?? t.goalsFor ?? 0)
    const gc = Number(t.overallLeagueGA ?? t.goalsAgainst ?? 0)
    const nome = t.team?.name || t.teamName || ''
    const linha = {
      pos: 0, time: nome, p: pontos, j: jogos,
      v: Number(t.overallLeagueW ?? t.won ?? 0),
      e: Number(t.overallLeagueD ?? t.drawn ?? 0),
      d: Number(t.overallLeagueL ?? t.lost ?? 0),
      gp, gc, sg: gp - gc,
      aproveitamento: jogos ? Math.round(pontos / (jogos * 3) * 100) : 0
    }
    if (!mapa.has(nome) || jogos > mapa.get(nome).j) mapa.set(nome, linha)
  }
  return [...mapa.values()].sort((a, b) => b.p - a.p || b.sg - a.sg || b.gp - a.gp).map((t, i) => ({ ...t, pos: i + 1 }))
}

for (const [nome, par] of Object.entries(ligasGoal)) {
  try {
    const tabela = await buscarGoal(par[0], par[1])
    if (tabela.length) tabelas[nome] = tabela
    console.log('Tabela GOAL', nome, tabela.length, tabela.slice(0, 3).map(t => t.time))
  } catch (err) {
    console.log('Tabela GOAL erro', nome, err.message)
  }
}

const ligasJogos = {
  serieD: ['Serie D', 'Serie D', '2026'],
  carioca: ['Carioca', 'Carioca Série A', '2027'],
}

async function tabelaDosJogos(busca, exato, ano) {
  const auth = { Authorization: `Bearer ${process.env.GOAL_API_KEY}` }
  const r = await fetch(`https://api.goal-api.com/v1/leagues?search=${encodeURIComponent(busca)}&limit=20`, { headers: auth })
  const j = await r.json()
  const liga = (j.data || []).find(l => l.name === exato && (l.country?.name || l.country) === 'Brazil')
  if (!liga) return []
  const jogos = []
  let offset = 0
  while (true) {
    const rr = await fetch(`https://api.goal-api.com/v1/leagues/${liga.id}/fixtures?limit=1000&offset=${offset}`, { headers: auth })
    const jj = await rr.json()
    jogos.push(...(jj.data || []))
    if (!jj.pagination?.hasMore) break
    offset += jj.data.length
  }
  const doAno = jogos.filter(x => x.leagueYear === ano)
  console.log('Jogos', exato, ano, doAno.length, 'de', jogos.length)
  const mapa = new Map()
  const linha = (nome) => {
    if (!mapa.has(nome)) mapa.set(nome, { pos: 0, time: nome, p: 0, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, sg: 0, aproveitamento: 0 })
    return mapa.get(nome)
  }
  for (const x of doAno) {
    const casa = linha(x.homeTeam?.name || x.homeTeamName)
    const fora = linha(x.awayTeam?.name || x.awayTeamName)
    if (x.matchStatus !== 'FINISHED') continue
    const gc = Number(x.homeTeamScore), gf = Number(x.awayTeamScore)
    if (Number.isNaN(gc) || Number.isNaN(gf)) continue
    casa.j++; fora.j++
    casa.gp += gc; casa.gc += gf
    fora.gp += gf; fora.gc += gc
    if (gc > gf) { casa.v++; casa.p += 3; fora.d++ }
    else if (gf > gc) { fora.v++; fora.p += 3; casa.d++ }
    else { casa.e++; fora.e++; casa.p++; fora.p++ }
  }
  for (const t of mapa.values()) {
    t.sg = t.gp - t.gc
    t.aproveitamento = t.j ? Math.round(t.p / (t.j * 3) * 100) : 0
  }
  return [...mapa.values()].sort((a, b) => b.p - a.p || b.v - a.v || b.sg - a.sg || b.gp - a.gp).map((t, i) => ({ ...t, pos: i + 1 }))
}

for (const [nome, par] of Object.entries(ligasJogos)) {
  try {
    const tabela = await tabelaDosJogos(par[0], par[1], par[2])
    if (tabela.length) tabelas[nome] = tabela
    console.log('Tabela JOGOS', nome, tabela.length, tabela.slice(0, 5).map(t => t.time + ' ' + t.p))
  } catch (err) {
    console.log('Tabela JOGOS erro', nome, err.message)
  }
}

writeFileSync('src/data/tabelas.js', `export const tabelas = ${JSON.stringify(tabelas, null, 2)}\n`)