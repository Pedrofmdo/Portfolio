/* ==========================================================================
   Pedro Oliveira — main.js
   ========================================================================== */

/* --------------------------------------------------------------------------
   CONFIGURAÇÃO — altere apenas esta parte
   --------------------------------------------------------------------------
   WHATSAPP: número completo, só dígitos, com código do país (55) + DDD.
   Exemplo: (11) 91234-5678  ->  "5511912345678"
   -------------------------------------------------------------------------- */
const CONFIG = {
  WHATSAPP: "5583998690186", // (83) 99869-0186
  EMAIL: "pedrofmdo4444@gmail.com",
};

/* Monta o link do WhatsApp com mensagem pré-preenchida. */
function waLink(mensagem) {
  const texto = mensagem || "Olá, Pedro! Vi seu site e gostaria de um orçamento.";
  return `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

/* Aplica o link em todo elemento com [data-wa]. O valor do atributo vira a
   mensagem; vazio usa a mensagem padrão. */
document.querySelectorAll("[data-wa]").forEach((el) => {
  el.href = waLink(el.dataset.wa);
  el.target = "_blank";
  el.rel = "noopener noreferrer";
});

/* Preenche links de e-mail marcados com [data-email]. */
document.querySelectorAll("[data-email]").forEach((el) => {
  el.href = `mailto:${CONFIG.EMAIL}`;
  if (el.dataset.email === "text") el.textContent = CONFIG.EMAIL;
});

/* ------------------------------------------------------------------- Tema */
const THEME_KEY = "po-theme";
const root = document.documentElement;

function setTheme(theme) {
  if (theme === "dark") {
    root.setAttribute("data-theme", "dark");
  } else {
    root.removeAttribute("data-theme");
  }
  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.setAttribute(
      "aria-label",
      theme === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro"
    );
  }
}

const savedTheme = localStorage.getItem(THEME_KEY);
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (prefersDark ? "dark" : "light"));

document.getElementById("themeToggle")?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  setTheme(next);
  localStorage.setItem(THEME_KEY, next);
});

/* -------------------------------------------------------------- Navegação */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* Sombra no header ao rolar + botão flutuante do WhatsApp. */
const header = document.querySelector(".header");
const waFloat = document.querySelector(".wa-float");

function onScroll() {
  const y = window.scrollY;
  header?.classList.toggle("scrolled", y > 8);
  waFloat?.classList.toggle("show", y > 500);
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ------------------------------------------------------- Reveal on scroll */
const revealEls = document.querySelectorAll(".reveal");

if (revealEls.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("on");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  revealEls.forEach((el) => io.observe(el));
}

/* Escalona a animação entre irmãos do mesmo grid. */
document
  .querySelectorAll(".services-grid, .steps, .feat-grid, .work-grid, .stack-grid")
  .forEach((grid) => {
    [...grid.children].forEach((child, i) => {
      if (child.classList.contains("reveal")) {
        child.style.transitionDelay = `${Math.min(i, 5) * 80}ms`;
      }
    });
  });

/* --------------------------------------------------------- FAQ acordeão */
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    faqItems.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

/* ------------------------------------------------------------------ Ano */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
