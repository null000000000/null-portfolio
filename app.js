// Chronos real screenshot switcher
const chronosShots = {
  live: {
    src: "assets/screenshots/chronos-live.png",
    caption: "Chronos — Production Dark Obsidian Workspace & Project Matrix"
  },
  peek: {
    src: "assets/screenshots/chronos-side-peek.png",
    caption: "Chronos — Notion-Grade Master-Detail Side-Peek Drawer & Live Timer HUD"
  },
  graph: {
    src: "assets/screenshots/chronos-graph.png",
    caption: "Chronos — 60 FPS Coulomb Force-Directed Knowledge Graph & Obsidian Controls"
  }
};

document.querySelectorAll(".gallery-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".gallery-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const key = btn.getAttribute("data-shot");
    const shot = chronosShots[key];
    if (shot) {
      const img = document.getElementById("chronos-preview-img");
      const cap = document.getElementById("chronos-preview-caption");
      img.src = shot.src;
      img.alt = shot.caption;
      cap.textContent = shot.caption;
    }
  });
});

// Lightbox zoom for all real screenshots
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

document.querySelectorAll(".screenshot-frame img").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// 1-click Copy Email
const copyBtn = document.getElementById("copy-email-btn");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("ahmedmahdi20279@gmail.com");
      const orig = copyBtn.textContent;
      copyBtn.textContent = "Copied: ahmedmahdi20279@gmail.com";
      setTimeout(() => (copyBtn.textContent = orig), 2200);
    } catch {
      window.location.href = "mailto:ahmedmahdi20279@gmail.com";
    }
  });
}
