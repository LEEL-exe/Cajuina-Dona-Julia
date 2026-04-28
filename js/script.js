/* ==============================================================
   CAJUÍNA DONA JÚLIA — script principal
   Responsabilidades:
   1. Efeito do menu fixo ao rolar
   2. Menu mobile (abrir/fechar)
   3. Fechamento automático do menu ao clicar num link
   4. Animação "reveal" ao entrar na viewport
   5. Atualização do ano no rodapé
   ============================================================== */


/* --------------------------------------------------------------
   1) MENU FIXO — adiciona a classe "is-scrolled" depois de rolar
      um pouco a página. Isso faz o menu ganhar fundo sólido.
   -------------------------------------------------------------- */
const navbar = document.getElementById("navbar");

function handleNavbarScroll() {
  if (window.scrollY > 40) {
    navbar.classList.add("is-scrolled");
  } else {
    navbar.classList.remove("is-scrolled");
  }
}
window.addEventListener("scroll", handleNavbarScroll, { passive: true });
handleNavbarScroll(); // garante estado correto logo no carregamento


/* --------------------------------------------------------------
   2) MENU MOBILE — abre/fecha o painel lateral
   -------------------------------------------------------------- */
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  // Impede rolagem do fundo enquanto o menu mobile estiver aberto
  document.body.style.overflow = isOpen ? "hidden" : "";
});


/* --------------------------------------------------------------
   3) FECHA O MENU MOBILE ao clicar em qualquer link interno
   -------------------------------------------------------------- */
document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
});


/* --------------------------------------------------------------
   4) ANIMAÇÃO "REVEAL" — os elementos com a classe .reveal
      aparecem suavemente quando entram na tela.
      Usamos IntersectionObserver (nativo, leve e performático).
   -------------------------------------------------------------- */
const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // anima apenas uma vez
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -60px 0px",
    }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  // Fallback para navegadores sem suporte: mostra tudo imediatamente
  reveals.forEach((el) => el.classList.add("is-visible"));
}


/* --------------------------------------------------------------
   5) ANO DINÂMICO NO RODAPÉ
   -------------------------------------------------------------- */
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}


/* --------------------------------------------------------------
   6) GALERIA POR SAFRAS — mosaico embaralhado + lightbox
      Manifest: para adicionar/remover fotos, basta editar as
      listas abaixo. Caminhos são montados relativos a cada pasta.
   -------------------------------------------------------------- */
const SAFRAS = {
  "2023": {
    folder: "img/Safra 2023",
    files: [
      "IMG-20260105-WA0005(1).jpg","IMG-20260105-WA0005.jpg",
      "IMG-20260206-WA0073.jpg","IMG-20260206-WA0076.jpg","IMG-20260206-WA0077.jpg",
      "IMG-20260206-WA0078.jpg","IMG-20260206-WA0080.jpg","IMG-20260206-WA0081.jpg",
      "IMG-20260206-WA0082.jpg","IMG-20260206-WA0084.jpg","IMG-20260206-WA0089.jpg",
      "IMG-20260206-WA0090(1).jpg","IMG-20260206-WA0090.jpg","IMG-20260206-WA0091.jpg",
      "IMG-20260206-WA0094.jpg","IMG-20260206-WA0096.jpg","IMG-20260206-WA0097.jpg",
      "IMG-20260206-WA0100.jpg","IMG-20260206-WA0101.jpg","IMG-20260206-WA0103.jpg",
      "IMG-20260206-WA0106.jpg","IMG-20260206-WA0108.jpg","IMG-20260206-WA0110.jpg",
      "IMG-20260206-WA0111.jpg",
    ],
  },
  "2024": {
    folder: "img/Safra 2024",
    files: [
      "IMG-20260208-WA0002.jpg","IMG-20260208-WA0003.jpg","IMG-20260208-WA0004.jpg",
      "IMG-20260208-WA0042.jpg","IMG-20260208-WA0044.jpg","IMG-20260208-WA0045.jpg",
      "IMG-20260208-WA0047.jpg","IMG-20260208-WA0050.jpg","IMG-20260208-WA0051.jpg",
      "IMG-20260208-WA0052.jpg","IMG-20260208-WA0053.jpg","IMG-20260208-WA0054.jpg",
      "IMG-20260208-WA0056.jpg","IMG-20260208-WA0058.jpg","IMG-20260208-WA0060.jpg",
      "IMG-20260208-WA0061.jpg","IMG-20260208-WA0063.jpg","IMG-20260208-WA0064.jpg",
      "IMG-20260208-WA0065.jpg","IMG-20260208-WA0066.jpg","IMG-20260208-WA0068.jpg",
      "IMG-20260208-WA0071.jpg","IMG-20260208-WA0072.jpg","IMG-20260208-WA0073.jpg",
      "IMG-20260208-WA0074.jpg","IMG-20260208-WA0075.jpg","IMG-20260208-WA0078.jpg",
      "IMG-20260208-WA0079.jpg","IMG-20260208-WA0081.jpg","IMG-20260208-WA0082.jpg",
      "IMG-20260208-WA0086.jpg","IMG-20260208-WA0087.jpg","IMG-20260208-WA0089.jpg",
      "IMG-20260208-WA0090.jpg","IMG-20260208-WA0091.jpg","IMG-20260208-WA0092.jpg",
      "IMG-20260208-WA0095.jpg",
      "Safra 2024(1).jpeg","Safra 2024(2).jpeg","Safra 2024.jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.49 (1).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.49 (2).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.49 (3).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.49 (4).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.49.jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.55 (1).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.55 (2).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.55.jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.56 (1).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.56 (2).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.56 (3).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.56 (4).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.56.jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.57 (1).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.57 (2).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.57 (3).jpeg",
      "WhatsApp Image 2026-02-11 at 09.34.57.jpeg",
      "WhatsApp Image 2026-02-11 at 09.35.00.jpeg",
      "WhatsApp Image 2026-02-11 at 09.35.01 (1).jpeg",
      "WhatsApp Image 2026-02-11 at 09.35.01.jpeg",
      "WhatsApp Image 2026-02-11 at 09.35.05.jpeg",
    ],
  },
  "2025": {
    folder: "img/Safra 2025",
    files: [
      "IMG-20260206-WA0021.jpg","IMG-20260206-WA0025.jpg","IMG-20260206-WA0026.jpg",
      "IMG-20260206-WA0028.jpg","IMG-20260206-WA0029.jpg","IMG-20260206-WA0030.jpg",
      "IMG-20260206-WA0031.jpg","IMG-20260206-WA0032.jpg","IMG-20260206-WA0033.jpg",
      "IMG-20260206-WA0036.jpg","IMG-20260206-WA0037.jpg","IMG-20260206-WA0038.jpg",
      "IMG-20260206-WA0041.jpg","IMG-20260206-WA0042.jpg","IMG-20260206-WA0044.jpg",
      "IMG-20260206-WA0045.jpg","IMG-20260206-WA0048.jpg","IMG-20260206-WA0049.jpg",
      "IMG-20260206-WA0051.jpg","IMG-20260206-WA0052.jpg","IMG-20260206-WA0056.jpg",
      "IMG-20260206-WA0057.jpg","IMG-20260206-WA0058.jpg","IMG-20260206-WA0059.jpg",
      "IMG-20260206-WA0060.jpg","IMG-20260206-WA0061.jpg","IMG-20260206-WA0062.jpg",
      "IMG-20260206-WA0064.jpg","IMG-20260206-WA0067.jpg","IMG-20260206-WA0068.jpg",
      "IMG-20260206-WA0069.jpg",
      "IMG-20260211-WA0021.jpg","IMG-20260211-WA0022.jpg","IMG-20260211-WA0023.jpg",
      "IMG-20260211-WA0025.jpg","IMG-20260211-WA0026.jpg","IMG-20260211-WA0028.jpg",
      "IMG-20260211-WA0029.jpg","IMG-20260211-WA0030.jpg","IMG-20260211-WA0031.jpg",
      "IMG-20260211-WA0032.jpg","IMG-20260211-WA0033.jpg","IMG-20260211-WA0034.jpg",
      "IMG-20260211-WA0035.jpg","IMG-20260211-WA0036.jpg","IMG-20260211-WA0037.jpg",
      "IMG-20260211-WA0038.jpg","IMG-20260211-WA0039.jpg",
      "IMG-20260211-WA0040(1).jpg","IMG-20260211-WA0040(2).jpg","IMG-20260211-WA0040.jpg",
      "IMG-20260211-WA0045.jpg","IMG-20260211-WA0046.jpg","IMG-20260211-WA0047.jpg",
    ],
  },
};

// Padrão de tamanhos do mosaico — pensado pra dar ritmo:
// "feature" (2x2) abre cada bloco; "wide" e "tall" quebram a monotonia.
const SIZE_PATTERN = [
  "feature","normal","tall","normal",
  "wide","normal","normal","tall",
  "normal","wide","normal","feature",
  "normal","tall","normal","normal",
];

// Embaralhamento determinístico (mulberry32 PRNG + Fisher-Yates).
// Mesma seed → mesma ordem; safras diferentes têm ordens diferentes.
function seededShuffle(arr, seed) {
  const a = arr.slice();
  let s = seed >>> 0;
  function rand() {
    s |= 0; s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const mosaicEl = document.getElementById("safrasMosaic");
const safraTabs = document.querySelectorAll(".safra-tab");

function encodePath(folder, file) {
  // Preserva "/" mas escapa espaços, parênteses etc. nos segmentos.
  return folder.split("/").map(encodeURIComponent).join("/")
    + "/" + encodeURIComponent(file);
}

function renderSafra(year) {
  if (!mosaicEl || !SAFRAS[year]) return;
  const data = SAFRAS[year];
  const shuffled = seededShuffle(data.files, parseInt(year, 10));
  const html = shuffled.map((file, i) => {
    const size = SIZE_PATTERN[i % SIZE_PATTERN.length];
    const url = encodePath(data.folder, file);
    const stagger = i % 12; // limita o atraso de animação aos primeiros 12
    return `<figure class="m-tile m-${size}" style="--i:${stagger}" data-src="${url}" data-caption="Safra ${year}" tabindex="0" role="button" aria-label="Abrir foto da Safra ${year}">
      <img loading="lazy" decoding="async" src="${url}" alt="Safra ${year} — registro" />
    </figure>`;
  }).join("");
  mosaicEl.innerHTML = html;
}

safraTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    safraTabs.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderSafra(btn.dataset.safra);
  });
});

// Render inicial: Safra 2023
renderSafra("2023");


/* --------------------------------------------------------------
   7) LIGHTBOX — abre a foto clicada em tela cheia, navegável
   -------------------------------------------------------------- */
const lb = document.getElementById("lightbox");
const lbImg = lb && lb.querySelector(".lightbox-img");
const lbCap = lb && lb.querySelector(".lightbox-caption");
let lbList = [];
let lbIdx = 0;

function openLightboxAt(index) {
  if (!lb || !lbList.length) return;
  lbIdx = (index + lbList.length) % lbList.length;
  const tile = lbList[lbIdx];
  lbImg.src = tile.dataset.src;
  lbImg.alt = tile.querySelector("img")?.alt || "";
  lbCap.textContent = `${tile.dataset.caption} · ${lbIdx + 1} de ${lbList.length}`;
  lb.classList.add("is-open");
  lb.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  if (!lb) return;
  lb.classList.remove("is-open");
  lb.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lbImg.src = "";
}

if (mosaicEl && lb) {
  mosaicEl.addEventListener("click", (e) => {
    const tile = e.target.closest(".m-tile");
    if (!tile) return;
    lbList = Array.from(mosaicEl.querySelectorAll(".m-tile"));
    openLightboxAt(lbList.indexOf(tile));
  });
  mosaicEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const tile = e.target.closest(".m-tile");
    if (!tile) return;
    e.preventDefault();
    lbList = Array.from(mosaicEl.querySelectorAll(".m-tile"));
    openLightboxAt(lbList.indexOf(tile));
  });

  lb.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lb.querySelector(".lightbox-prev").addEventListener("click", () => openLightboxAt(lbIdx - 1));
  lb.querySelector(".lightbox-next").addEventListener("click", () => openLightboxAt(lbIdx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightboxAt(lbIdx - 1);
    if (e.key === "ArrowRight") openLightboxAt(lbIdx + 1);
  });
}
