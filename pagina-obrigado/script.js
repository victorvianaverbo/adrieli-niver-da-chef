/**
 * Niver da Chef - Pagina de Obrigado
 */

document.addEventListener('DOMContentLoaded', () => {
  initProgress();
  initVideo();
  initYear();
});

/* ==========================================
   BARRA DE PROGRESSO -> 98%
   ========================================== */
function initProgress() {
  const fill = document.getElementById('progressFill');
  const pct = document.getElementById('pctNum');
  const target = 98;

  // Anima a largura da barra
  requestAnimationFrame(() => {
    setTimeout(() => { if (fill) fill.style.width = target + '%'; }, 250);
  });

  // Conta o numero de 0 a 98
  if (!pct) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { pct.textContent = target; return; }

  let cur = 0;
  const step = () => {
    cur += Math.max(1, Math.round((target - cur) / 8));
    if (cur >= target) { pct.textContent = target; return; }
    pct.textContent = cur;
    setTimeout(step, 30);
  };
  pct.textContent = '0';
  setTimeout(step, 350);
}

/* ==========================================
   VIDEO - play overlay
   ========================================== */
function initVideo() {
  const video = document.getElementById('recado');
  const playBtn = document.getElementById('videoPlay');
  if (!video || !playBtn) return;

  const start = () => {
    video.play();
    playBtn.classList.add('is-hidden');
  };

  playBtn.addEventListener('click', start);

  // Esconde/mostra o botao conforme o estado do video
  video.addEventListener('play', () => playBtn.classList.add('is-hidden'));
  video.addEventListener('pause', () => {
    if (!video.ended) playBtn.classList.remove('is-hidden');
  });
  video.addEventListener('ended', () => playBtn.classList.remove('is-hidden'));
}

/* ==========================================
   UTILS
   ========================================== */
function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}
