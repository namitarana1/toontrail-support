'use strict';
const strip = document.getElementById('gallery');
const next = document.getElementById('next');
const prev = document.getElementById('prev');
const arrows = document.querySelector('.arrows');
function update() {
  const limit = strip.scrollWidth - strip.clientWidth;
  arrows.hidden = limit < 2;
  prev.disabled = strip.scrollLeft <= 1;
  next.disabled = strip.scrollLeft >= limit - 1;
}
function shiftArenas(sign) {
  const step = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
  const count = Math.max(1, Math.round(strip.clientWidth / step));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  strip.scrollBy({left: sign * count * step, behavior: reduced ? 'instant' : 'smooth'});
}
next.addEventListener('click', () => shiftArenas(1));
prev.addEventListener('click', () => shiftArenas(-1));
strip.addEventListener('scroll', update, {passive:true});
window.addEventListener('resize', update);
update();

const dialog = document.querySelector('dialog');
const video = dialog.querySelector('video');
if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('a[data-video]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      const card = link.closest('li');
      document.getElementById('clip-title').textContent = link.dataset.video;
      document.getElementById('clip-text').textContent = card
        ? card.querySelector('p').textContent
        : 'Kraken Cove is free. One purchase unlocks the other 17 arenas.';
      video.loop = Boolean(card);
      video.src = link.href;
      dialog.showModal();
      video.play().catch(() => {});
    });
  });
  document.getElementById('close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
}
