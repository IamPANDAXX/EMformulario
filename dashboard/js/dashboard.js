// RELOJ
function actualizarReloj() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  const s = String(now.getSeconds()).padStart(2,'0');
  document.getElementById('reloj').textContent = `${h}:${m}:${s}`;
 
  const dias = ['DOM','LUN','MAR','MIÉ','JUE','VIE','SÁB'];
  const meses = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
  document.getElementById('fecha-top').textContent =
    `${dias[now.getDay()]} ${now.getDate()} ${meses[now.getMonth()]} ${now.getFullYear()}`;
}
setInterval(actualizarReloj, 1000);
actualizarReloj();
 
// COUNTERS ANIMADOS
function animarCounter(id, target, decimales=0, sufijo='') {
  const el = document.getElementById(id);
  let start = 0;
  const dur = 1500;
  const step = 16;
  const inc = target / (dur / step);
  const timer = setInterval(() => {
    start += inc;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = decimales > 0
      ? start.toFixed(decimales) + sufijo
      : Math.floor(start) + sufijo;
  }, step);
}
 
setTimeout(() => {
  animarCounter('stat-total', 2444);
  animarCounter('stat-regiones', 6);
  animarCounter('stat-indice', 67.3, 1);
  animarCounter('stat-precision', 90.8, 1, '%');
}, 400);
 
// BARRAS DE REGIÓN
setTimeout(() => {
  document.querySelectorAll('.barra-region-fill').forEach(b => {
    b.style.height = b.dataset.h + 'px';
  });
}, 600);
 
// BARRAS DE AFINIDAD
setTimeout(() => {
  document.querySelectorAll('.afinidad-bar').forEach(b => {
    b.style.width = b.dataset.val + '%';
  });
}, 300);
 
// DONUT SVG
setTimeout(() => {
  const circ = 2 * Math.PI * 67;
  const alto  = (33.3 / 100) * circ;
  const medio = (33.3 / 100) * circ;
  const bajo  = (33.3 / 100) * circ;
 
  const dAlto  = document.getElementById('donut-alto');
  const dMedio = document.getElementById('donut-medio');
  const dBajo  = document.getElementById('donut-bajo');
 
  dAlto.style.strokeDasharray  = `${alto} ${circ - alto}`;
  dAlto.style.strokeDashoffset = circ / 4;
 
  dMedio.style.strokeDasharray  = `${medio} ${circ - medio}`;
  dMedio.style.strokeDashoffset = circ / 4 - alto;
 
  dBajo.style.strokeDasharray  = `${bajo} ${circ - bajo}`;
  dBajo.style.strokeDashoffset = circ / 4 - alto - medio;
}, 800);
 