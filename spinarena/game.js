const gallery = document.getElementById("gallery");
const previous = document.getElementById("previous");
const next = document.getElementById("next");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function updateArrows() {
  previous.disabled = gallery.scrollLeft <= 1;
  next.disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 1;
}

function step(direction) {
  const spacing = gallery.children[1].offsetLeft - gallery.children[0].offsetLeft;
  gallery.scrollBy({ left: direction * spacing, behavior: reducedMotion.matches ? "instant" : "smooth" });
}

previous.addEventListener("click", () => step(-1));
next.addEventListener("click", () => step(1));
gallery.addEventListener("scroll", updateArrows, { passive: true });
window.addEventListener("resize", updateArrows);
document.querySelector(".arrows").hidden = false;
updateArrows();

// The preview links also work as ordinary video links without JavaScript.
const player = document.querySelector("dialog");
const video = player.querySelector("video");
if (typeof player.showModal === "function") {
  document.querySelectorAll("a[data-title]").forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      document.getElementById("video-title").textContent = link.dataset.title;
      const card = link.closest("li");
      document.getElementById("video-note").textContent = card
        ? card.querySelector("p").textContent
        : "Bumper Soccer is free. Jet Ski Bay and Moonbase are part of the one-time arena unlock.";
      video.src = link.href;
      player.showModal();
      video.play().catch(() => { /* The native play control remains available. */ });
    });
  });
  player.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.load();
  });
  player.addEventListener("click", event => {
    if (event.target !== player) return;
    const rect = player.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) player.close();
  });
}
