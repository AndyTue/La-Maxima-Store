/* =========================================================
   LA MÁXIMA — Movimiento
   Apariciones por scroll, hero fijo que se aleja, zoom/parallax
   de "Acerca" y footer tipo telón. Sin dependencias.
   Solo actúa si <html> tiene la clase "mo" (la pone el script
   del <head> y no lo hace con prefers-reduced-motion).
   ========================================================= */
(() => {
  const root = document.documentElement;
  if (!root.classList.contains("mo")) return;

  const $ = (s, el = document) => el.querySelector(s);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const desktop = () => matchMedia("(min-width: 861px)").matches;

  /* ---------- 1. Apariciones al entrar en pantalla ---------- */
  const SELECTORS = [
    ".sec-head", ".brand-card", ".card", ".cat", ".contact__row", ".clean-card", ".clean-list li", ".why__col",
    ".info-step", ".info-hero .title", ".shop-head",
    ".pdp__gallery", ".pdp__info", ".pdp__title", ".cart-page > *", ".soon", ".ask",
  ].join(",");

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          io.unobserve(el);
          el.classList.add("is-in");
          // Al terminar, se quita el estado inicial para no interferir con los hover
          setTimeout(() => { el.removeAttribute("data-reveal"); el.classList.remove("is-in"); el.style.removeProperty("--rd"); }, 1800);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 })
    : null;

  function scan() {
    if (!io) return;
    const fresh = [...document.querySelectorAll(SELECTORS)].filter((el) => !el.hasAttribute("data-reveal") && !el.dataset.seen);
    // Escalonado por columna (grids de 4) dentro de cada contenedor
    const idx = new Map();
    fresh.forEach((el) => {
      el.dataset.seen = "1";
      const n = idx.get(el.parentElement) || 0; idx.set(el.parentElement, n + 1);
      el.style.setProperty("--rd", ((n % 4) * 0.08).toFixed(2) + "s");
      el.setAttribute("data-reveal", "");
      io.observe(el);
    });
  }
  let queued = false;
  const queueScan = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; scan(); }); };
  scan();
  new MutationObserver(queueScan).observe(document.body, { childList: true, subtree: true });

  /* ---------- 2. Hero que se aleja + 3. "Acerca" con zoom y parallax ---------- */
  const hero = $(".hero"), about = $(".about");
  const aboutImg = $(".about img"), aboutIn = $(".about__inner");
  let ticking = false;

  function frame() {
    ticking = false;
    const vh = innerHeight;
    if (hero && about) {
      if (desktop()) {
        const p = clamp(scrollY / Math.max(hero.offsetHeight, 1));
        hero.style.transform = `translateY(${(-66 * p).toFixed(2)}px) scale(${(1 - 0.05 * p).toFixed(4)})`;
      } else hero.style.transform = "";
      const r = about.getBoundingClientRect();
      const z = clamp((vh - r.top) / (vh + r.height));          // 0 → 1 mientras la sección cruza
      aboutImg.style.transform = `scale(${(1 + 0.15 * z).toFixed(4)})`;   // zoom suave: no pixela la foto
      const y = 150 * (1 - clamp((vh - r.top) / vh));           // el texto sube 150px → 0
      aboutIn.style.transform = `translate(-50%, ${y.toFixed(1)}px)`;
      aboutIn.style.opacity = (1 - y / 150 * 0.9).toFixed(3);
    }
  }
  if (hero && about) {
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
    addEventListener("resize", frame);
    frame();
  }

  /* ---------- 4. Footer tipo telón (se revela al llegar al final) ---------- */
  const footer = $(".footer"), main = $("main");
  if (footer && main) {
    const fit = () => {
      const on = desktop();
      root.classList.remove("curtain");
      // Solo si el contenido llena la pantalla: con menos, el footer asomaría tapado a medias
      if (on && main.offsetHeight >= innerHeight && footer.offsetHeight + 120 < innerHeight * 0.9) {
        root.classList.add("curtain");
        root.style.setProperty("--footer-h", footer.offsetHeight + "px");
      }
    };
    fit();
    addEventListener("resize", fit);
    if ("ResizeObserver" in window) {
      new ResizeObserver(() => { if (root.classList.contains("curtain")) root.style.setProperty("--footer-h", footer.offsetHeight + "px"); }).observe(footer);
      new ResizeObserver(fit).observe(main);   // filtrar o quitar favoritos cambia el alto
    }
    addEventListener("load", fit);
  }
})();
