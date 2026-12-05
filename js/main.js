/* Shared header, footer, back-to-top button and image lightbox.
   Header/footer live here so they only need editing in one place. */

const EMAIL = "amir.you2017@gmail.com";
// Email links open a Gmail compose window in a new tab, addressed and titled.
const MAILTO = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=Portfolio%20Inquiry`;
const RESUME = "resume.html";

const SOCIALS = [
  {
    label: "Email", href: MAILTO,
    svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="18" fill="#fff"/><path d="M9 12.5v11h3v-7.2l6 4.5 6-4.5v7.2h3v-11l-2.2-1.2L18 16.7l-6.8-5.4z" fill="#ea4335"/><path d="M9 12.5v11h3v-7.2z" fill="#4285f4"/><path d="M27 12.5v11h-3v-7.2z" fill="#34a853"/><path d="M24 16.3l3-2.3v-1.5l-2.2-1.2L24 12z" fill="#fbbc04"/></svg>`,
  },
  {
    label: "itch.io", href: "https://smiling-sky-friends.itch.io/pims-cloud-island-adventure",
    svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="18" fill="#fa5c5c"/><path d="M10 13l2-3h12l2 3v2.2a2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0zM11 17.5c1 .6 2.4.6 3.4-.2 1 .8 2.6.8 3.6 0 1 .8 2.6.8 3.6 0 1 .8 2.4.8 3.4.2V25a1 1 0 0 1-1 1H12a1 1 0 0 1-1-1z" fill="#fff"/><path d="M16 26v-4h4v4z" fill="#fa5c5c"/></svg>`,
  },
  {
    label: "GitHub", href: "https://github.com/Amir-You",
    svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="18" fill="#444"/><g transform="translate(6 6) scale(1.5)"><path fill="#fff" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></g></svg>`,
  },
  {
    label: "Discord", href: "https://discord.com/users/212705433016729600",
    svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="18" fill="#5865f2"/><path fill="#fff" d="M24.6 12.2a15 15 0 0 0-3.8-1.2l-.5 1a14 14 0 0 0-4.6 0l-.5-1a15 15 0 0 0-3.8 1.2c-2.4 3.6-3 7-2.7 10.4a15 15 0 0 0 4.6 2.3l1-1.6a10 10 0 0 1-1.6-.8l.4-.3a10.6 10.6 0 0 0 9 0l.4.3c-.5.3-1 .6-1.6.8l1 1.6a15 15 0 0 0 4.6-2.3c.4-4-.6-7.4-2.9-10.4zM15 20.5c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8zm6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8z"/></svg>`,
  },
  {
    label: "Instagram", href: "https://www.instagram.com/_.amiracles._/",
    svg: `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="18" fill="#e4007c"/><rect x="10.5" y="10.5" width="15" height="15" rx="4.5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="18" cy="18" r="3.6" fill="none" stroke="#fff" stroke-width="2"/><circle cx="22.4" cy="13.6" r="1.1" fill="#fff"/></svg>`,
  },
];

function brandHTML() {
  return `
    <a class="brand" href="index.html" aria-label="Amir Y. Game Portfolio — home">
      <span class="signature"><img src="assets/img/brand/signature.webp" alt=""></span>
      <img class="wordmark" src="assets/img/brand/wordmark.webp" alt="Amir Y. Game Portfolio">
    </a>`;
}

function renderHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const page = document.body.dataset.page;
  const cur = (p) => (p === page ? ' aria-current="page"' : "");
  el.className = "site-header";
  el.innerHTML = `
    <div class="inner">
      ${brandHTML()}
      <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav class="nav" id="site-nav">
        <a href="index.html"${cur("home")}>Home</a>
        <a href="game-work.html"${cur("game-work")}>Game Work</a>
        <a href="personal-work.html"${cur("personal-work")}>Personal Work</a>
        <a href="about.html"${cur("about")}>About</a>
        <a href="${RESUME}" target="_blank" rel="noopener">Resume</a>
        <a class="btn btn-contact" href="about.html#Connect">Contact me!</a>
      </nav>
    </div>`;
  const toggle = el.querySelector(".nav-toggle");
  const nav = el.querySelector(".nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  el.className = "site-footer";
  el.innerHTML = `
    ${brandHTML()}
    <div class="footer-right">
      <p class="socials-label">Find me online</p>
      <div class="socials">
        ${SOCIALS.map((s) => `<a href="${s.href}" aria-label="${s.label}" title="${s.label}" target="_blank" rel="noopener">${s.svg}</a>`).join("")}
      </div>
      <p class="motto">Keeping it fun and shrimple.</p>
      <p class="copy">© ${new Date().getFullYear()} Amir Y Game Portfolio. All rights reserved.</p>
    </div>`;
}

function setupToTop() {
  const btn = document.createElement("a");
  btn.href = "#top";
  btn.className = "btn to-top";
  btn.textContent = "↑ Top";
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0 });
  });
  document.body.appendChild(btn);
  const onScroll = () => btn.classList.toggle("visible", window.scrollY > 300);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupLightbox() {
  const figures = [...document.querySelectorAll(".media figure:not(.no-zoom), .zoom")];
  if (!figures.length) return;
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = `
    <button class="lb-close" aria-label="Close">✕</button>
    <button class="lb-prev" aria-label="Previous">‹</button>
    <img alt="">
    <button class="lb-next" aria-label="Next">›</button>`;
  document.body.appendChild(box);
  const img = box.querySelector("img");
  let group = [];
  let idx = 0;

  const show = () => {
    const src = group[idx].querySelector("img");
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    const multi = group.length > 1;
    box.querySelector(".lb-prev").style.display = multi ? "" : "none";
    box.querySelector(".lb-next").style.display = multi ? "" : "none";
  };
  const close = () => box.classList.remove("open");

  figures.forEach((fig) => {
    if (!fig.querySelector("img")) return;
    fig.addEventListener("click", () => {
      const entry = fig.closest(".entry") || document.body;
      group = figures.filter((f) => f.querySelector("img") && entry.contains(f));
      idx = group.indexOf(fig);
      show();
      box.classList.add("open");
    });
  });
  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-prev").addEventListener("click", (e) => { e.stopPropagation(); idx = (idx - 1 + group.length) % group.length; show(); });
  box.querySelector(".lb-next").addEventListener("click", (e) => { e.stopPropagation(); idx = (idx + 1) % group.length; show(); });
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  document.addEventListener("keydown", (e) => {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") box.querySelector(".lb-prev").click();
    if (e.key === "ArrowRight") box.querySelector(".lb-next").click();
  });
}

/* Silent looping clips (video[data-autoplay]) play only while on screen,
   so a page with several of them doesn't download and run them all at once. */
function setupAutoplay() {
  const vids = document.querySelectorAll("video[data-autoplay]");
  if (!vids.length) return;
  if (!("IntersectionObserver" in window)) {
    vids.forEach((v) => { v.preload = "auto"; v.play().catch(() => {}); });
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); }
      else v.pause();
    });
  }, { threshold: 0.25 });
  vids.forEach((v) => { v.muted = true; io.observe(v); });
}

renderHeader();
renderFooter();
setupToTop();
setupLightbox();
setupAutoplay();
