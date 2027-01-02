export const criar = (times) => times.map((time, i) => ({
  pos: i + 1, time, p: 0, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, sg: 0, aproveitamento: 0
}))

export const campeonatos = [
  { id: 'serieA', categoria: 'brasileiro', nome: 'Série A', bandeira: 'br', times: ['Flamengo', 'Palmeiras', 'Botafogo', 'São Paulo', 'Corinthians', 'Grêmio'] },
  { id: 'serieB', categoria: 'brasileiro', nome: 'Série B', bandeira: 'br', times: ['Santos', 'Sport', 'Ceará', 'Goiás', 'América-MG', 'Coritiba'] },
  { id: 'serieC', categoria: 'brasileiro', nome: 'Série C', bandeira: 'br', times: ['Remo', 'Paysandu', 'Botafogo-PB', 'Náutico', 'Figueirense', 'CSA'] },
  { id: 'serieD', categoria: 'brasileiro', nome: 'Série D', bandeira: 'br', times: ['Moto Club', 'Maranhão AC', 'River-PI', 'Altos', 'Tocantinópolis', 'Águia de Marabá'] },
  { id: 'carioca', categoria: 'brasileiro', nome: 'Carioca', bandeira: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Bandeira_do_estado_do_Rio_de_Janeiro.svg/320px-Bandeira_do_estado_do_Rio_de_Janeiro.svg.png', times: ['Flamengo', 'Fluminense', 'Botafogo', 'Vasco', 'Volta Redonda', 'Madureira'] },
  { id: 'paulista', categoria: 'brasileiro', nome: 'Paulista', bandeira: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Bandeira_do_estado_de_S%C3%A3o_Paulo.svg/320px-Bandeira_do_estado_de_S%C3%A3o_Paulo.svg.png', times: ['Palmeiras', 'Corinthians', 'São Paulo', 'Santos', 'Red Bull Bragantino', 'Mirassol'] },
  { id: 'maranhense', categoria: 'brasileiro', nome: 'Maranhense', bandeira: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Bandeira_do_Maranh%C3%A3o.svg/320px-Bandeira_do_Maranh%C3%A3o.svg.png', times: ['Sampaio Corrêa', 'Moto Club', 'Maranhão AC', 'Imperatriz', 'Pinheiro', 'Tuntum'] },
  { id: 'premier', categoria: 'europeu', nome: 'Premier League', bandeira: 'gb', times: ['Arsenal', 'Man. City', 'Liverpool', 'Chelsea', 'Man. United', 'Tottenham'] },
  { id: 'laliga', categoria: 'europeu', nome: 'La Liga', bandeira: 'es', times: ['Real Madrid', 'Barcelona', 'Atlético de Madrid', 'Sevilla', 'Real Sociedad', 'Valencia'] },
  { id: 'serieAIt', categoria: 'europeu', nome: 'Série A Italiana', bandeira: 'it', times: ['Inter', 'Milan', 'Juventus', 'Napoli', 'Roma', 'Atalanta'] },
  { id: 'mls', categoria: 'mundo', nome: 'MLS', bandeira: 'us', times: ['Inter Miami', 'LA Galaxy', 'LAFC', 'New York Red Bulls', 'Atlanta United', 'Seattle Sounders'] },
  { id: 'arabia', categoria: 'mundo', nome: 'Campeonato Saudita', bandeira: 'sa', times: ['Al-Hilal', 'Al-Nassr', 'Al-Ittihad', 'Al-Ahli', 'Al-Ettifaq', 'Al-Qadsiah'] },
]

export const categorias = [
  { id: 'brasileiro', nome: 'BRASILEIRO', bandeira: 'br' },
  { id: 'europeu', nome: 'EUROPEU', bandeira: 'eu' },
  { id: 'mundo', nome: 'MUNDO', bandeira: '' },
]