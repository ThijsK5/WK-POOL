const kickoff = new Date('2026-06-11T20:00:00+02:00');
const countdown = document.querySelector('#countdown');
const leaderboard = document.querySelector('#leaderboard');
const form = document.querySelector('#predictionForm');
const poolCode = document.querySelector('#poolCode');
const dialog = document.querySelector('#createPoolDialog');

const defaultEntries = [
  { name: 'Demo Dave', home: 2, away: 0, champion: 'Frankrijk', topscorer: 'Mbappé', points: 18 },
  { name: 'Oranje Fan', home: 1, away: 1, champion: 'Nederland', topscorer: 'Gakpo', points: 15 },
  { name: 'Voetbalgek', home: 3, away: 1, champion: 'Brazilië', topscorer: 'Vinícius Jr.', points: 12 }
];

function getEntries(){
  return JSON.parse(localStorage.getItem('wkPoolEntries') || JSON.stringify(defaultEntries));
}
function saveEntries(entries){ localStorage.setItem('wkPoolEntries', JSON.stringify(entries)); }
function updateCountdown(){
  const diff = kickoff - new Date();
  const days = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  countdown.textContent = `${days} dagen`;
}
function pointsForPrediction(home, away, champion){
  let points = 0;
  if(home === 2 && away === 1) points += 5;
  else if(home > away) points += 3;
  if(champion === 'Nederland') points += 7;
  return points;
}
function renderBoard(){
  const entries = getEntries().sort((a,b)=>b.points-a.points);
  leaderboard.innerHTML = entries.map((entry,index)=>`
    <tr>
      <td>${index + 1}</td>
      <td><strong>${entry.name}</strong><br><small>Topscorer: ${entry.topscorer || '-'}</small></td>
      <td>Mexico ${entry.home} - ${entry.away} Zuid-Afrika</td>
      <td>${entry.champion}</td>
      <td><strong>${entry.points}</strong></td>
    </tr>`).join('');
}

form.addEventListener('submit', (event)=>{
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  const home = Number(document.querySelector('#homeScore').value);
  const away = Number(document.querySelector('#awayScore').value);
  const champion = document.querySelector('#champion').value;
  const topscorer = document.querySelector('#topscorer').value.trim();
  const entries = getEntries();
  entries.push({ name, home, away, champion, topscorer, points: pointsForPrediction(home, away, champion) });
  saveEntries(entries);
  form.reset();
  renderBoard();
});

document.querySelector('#resetBoard').addEventListener('click',()=>{ localStorage.removeItem('wkPoolEntries'); renderBoard(); });
document.querySelector('#copyCode').addEventListener('click',async()=>{ await navigator.clipboard.writeText(poolCode.textContent); alert('Poolcode gekopieerd!'); });
document.querySelector('#scrollRules').addEventListener('click',()=>document.querySelector('#regels').scrollIntoView({behavior:'smooth'}));
document.querySelector('#openCreatePool').addEventListener('click',()=>dialog.showModal());
document.querySelector('#savePool').addEventListener('click',()=>{ poolCode.textContent = document.querySelector('#newPoolCode').value || 'WK-2026'; });

updateCountdown();
renderBoard();
setInterval(updateCountdown, 1000 * 60 * 60);
