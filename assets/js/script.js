/* ============================================================
   ONDA TECH — LOJA DE MODA
   script.js — navegação, catálogo, filtros, promoções, formulários
   ============================================================ */

(function () {
  "use strict";

  /* ---------------- Config ---------------- */
  const WHATSAPP_NUMBER = "5541997075291"; // Onda Tech

  /* ---------------- Catálogo de produtos ---------------- */
  /* Fonte única de dados usada em index, catálogo e promoções */
  const PRODUCTS = [
    { id: 1,  name: "Camiseta Maré Alta",        cat: "camisetas", price: 89.9,  oldPrice: null,  vip: false, pattern: 1 },
    { id: 2,  name: "Camiseta Costa Norte",       cat: "camisetas", price: 79.9,  oldPrice: 99.9,  vip: false, pattern: 2 },
    { id: 3,  name: "Moletom Pontal Noturno",     cat: "moletons",  price: 189.9, oldPrice: null,  vip: false, pattern: 3 },
    { id: 4,  name: "Moletom Vento Sul",          cat: "moletons",  price: 169.9, oldPrice: 219.9, vip: false, pattern: 4 },
    { id: 5,  name: "Boné Onda Curva",            cat: "bones",     price: 69.9,  oldPrice: null,  vip: false, pattern: 5 },
    { id: 6,  name: "Boné Areia Fina",            cat: "bones",     price: 64.9,  oldPrice: 84.9,  vip: false, pattern: 6 },
    { id: 7,  name: "Regata Salinas",             cat: "camisetas", price: 69.9,  oldPrice: null,  vip: false, pattern: 7 },
    { id: 8,  name: "Jaqueta Corrente Marítima",  cat: "jaquetas",  price: 279.9, oldPrice: null,  vip: true,  pattern: 8 },
    { id: 9,  name: "Bolsa Transversal Recife",   cat: "acessorios",price: 119.9, oldPrice: null,  vip: false, pattern: 9 },
    { id: 10, name: "Camiseta Baía Escura",       cat: "camisetas", price: 84.9,  oldPrice: 109.9, vip: false, pattern: 10 },
    { id: 11, name: "Moletom Zip Deriva",         cat: "moletons",  price: 219.9, oldPrice: null,  vip: true,  pattern: 11 },
    { id: 12, name: "Boné Trucker Litoral",       cat: "bones",     price: 74.9,  oldPrice: null,  vip: false, pattern: 12 },
    { id: 13, name: "Jaqueta Corta-Vento Onda",   cat: "jaquetas",  price: 249.9, oldPrice: 299.9, vip: false, pattern: 13 },
    { id: 14, name: "Pochete Cabo Norte",         cat: "acessorios",price: 79.9,  oldPrice: null,  vip: false, pattern: 14 },
    { id: 15, name: "Camiseta Edição Enseada",    cat: "camisetas", price: 94.9,  oldPrice: null,  vip: true,  pattern: 15 },
    { id: 16, name: "Meia Recife de Corais",      cat: "acessorios",price: 34.9,  oldPrice: 44.9,  vip: false, pattern: 16 },
  ];

  const CATEGORY_LABELS = {
    camisetas: "Camisetas",
    moletons: "Moletons",
    bones: "Bonés",
    jaquetas: "Jaquetas",
    acessorios: "Acessórios",
  };

  const money = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  /* ---------------- SVG de produto (padrão de onda gerado por id) ---------------- */
  function productArtSVG(pattern, badgeColor) {
    const seed = pattern % 6;
    const hues = ["#2F5D62", "#17222A", "#3D6B6B", "#1c3336", "#284548", "#122023"];
    const base = hues[seed];
    return `
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
        <rect width="400" height="500" fill="${base}"/>
        <path d="M0 ${340 + seed * 6} C 80 ${300 + seed * 8}, 160 ${380 - seed * 6}, 240 ${330 + seed * 4} S 400 ${300 + seed * 5}, 400 ${330}
                 L 400 500 L 0 500 Z" fill="rgba(255,107,74,0.16)"/>
        <path d="M0 ${400 + seed * 4} C 100 ${370 - seed * 5}, 200 ${430 + seed * 5}, 400 ${390}
                 L 400 500 L 0 500 Z" fill="rgba(242,233,216,0.10)"/>
        <circle cx="${70 + seed * 12}" cy="${90 + seed * 10}" r="3" fill="rgba(242,233,216,0.5)"/>
        <circle cx="${300 - seed * 8}" cy="${60 + seed * 6}" r="2" fill="rgba(242,233,216,0.35)"/>
      </svg>
    `;
  }

  function badgeFor(p) {
    if (p.vip) return `<span class="card__badge badge--vip">VIP</span>`;
    if (p.oldPrice) return `<span class="card__badge">Oferta</span>`;
    return "";
  }

  function waLink(productName) {
    const msg = `Olá! Tenho interesse na peça "${productName}" da Onda Tech. Ela está disponível?`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  function cardHTML(p) {
    return `
      <article class="card" data-cat="${p.cat}">
        <div class="card__media">
          ${badgeFor(p)}
          ${productArtSVG(p.pattern)}
        </div>
        <div class="card__body">
          <span class="card__cat">${CATEGORY_LABELS[p.cat]}</span>
          <h3 class="card__name">${p.name}</h3>
          <div class="card__price">
            <b>${money(p.price)}</b>
            ${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ""}
          </div>
          <a class="card__buy" href="${waLink(p.name)}" target="_blank" rel="noopener">
            Comprar no WhatsApp
          </a>
        </div>
      </article>`;
  }

  /* ---------------- Render: grade genérica ---------------- */
  function renderGrid(targetSel, items) {
    const el = document.querySelector(targetSel);
    if (!el) return;
    el.innerHTML = items.map(cardHTML).join("");
    const empty = document.querySelector(targetSel + "-empty");
    if (empty) empty.style.display = items.length ? "none" : "block";
  }

  /* ---------------- Página: index (destaques) ---------------- */
  function initHomeFeatured() {
    const el = document.querySelector("#featured-grid");
    if (!el) return;
    const featured = PRODUCTS.filter((p) => [1, 3, 5, 8].includes(p.id));
    renderGrid("#featured-grid", featured);
  }

  /* ---------------- Página: catálogo (com filtros) ---------------- */
  function initCatalog() {
    const grid = document.querySelector("#catalog-grid");
    if (!grid) return;

    renderGrid("#catalog-grid", PRODUCTS);

    const buttons = document.querySelectorAll(".filters button");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const cat = btn.dataset.filter;
        const filtered =
          cat === "todos" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);
        renderGrid("#catalog-grid", filtered);
      });
    });
  }

  /* ---------------- Página: promoções ---------------- */
  function initPromo() {
    const el = document.querySelector("#promo-grid");
    if (!el) return;
    const onSale = PRODUCTS.filter((p) => p.oldPrice);
    renderGrid("#promo-grid", onSale);
  }

  /* Contagem regressiva da promoção — sempre termina no próximo domingo 23:59 */
  function initCountdown() {
    const box = document.querySelector("#countdown");
    if (!box) return;
    const dd = box.querySelector("[data-dd]");
    const hh = box.querySelector("[data-hh]");
    const mm = box.querySelector("[data-mm]");
    const ss = box.querySelector("[data-ss]");

    function nextDeadline() {
      const now = new Date();
      const target = new Date(now);
      const day = now.getDay(); // 0 = domingo
      const daysUntilSunday = (7 - day) % 7 || 7;
      target.setDate(now.getDate() + daysUntilSunday);
      target.setHours(23, 59, 59, 0);
      return target;
    }

    let deadline = nextDeadline();

    function tick() {
      const now = new Date();
      let diff = deadline - now;
      if (diff <= 0) {
        deadline = nextDeadline();
        diff = deadline - now;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      dd.textContent = String(d).padStart(2, "0");
      hh.textContent = String(h).padStart(2, "0");
      mm.textContent = String(m).padStart(2, "0");
      ss.textContent = String(s).padStart(2, "0");
    }

    tick();
    setInterval(tick, 1000);
  }

  /* ---------------- Navegação mobile ---------------- */
  function initNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".nav");
    if (!toggle || !nav) return;

    function openMenu() {
      nav.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.textContent = "✕";
    }

    function closeMenu() {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      nav.classList.contains("open") ? closeMenu() : openMenu();
    });

    // Fecha ao clicar em qualquer item do menu
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", closeMenu)
    );

    // Fecha ao clicar fora do menu (e fora do botão hambúrguer)
    document.addEventListener("click", (e) => {
      if (!nav.classList.contains("open")) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      closeMenu();
    });

    // Fecha com a tecla Esc
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /* ---------------- Marca o link ativo do menu ---------------- */
  function markActiveLink() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === path) a.classList.add("active");
    });
  }

  /* ---------------- Formulário de contato -> WhatsApp ---------------- */
  function initContactForm() {
    const form = document.querySelector("#contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = form.querySelector("#nome").value.trim();
      const assunto = form.querySelector("#assunto").value;
      const mensagem = form.querySelector("#mensagem").value.trim();
      if (!nome || !mensagem) return;

      const text = `Olá, meu nome é ${nome}. Assunto: ${assunto}. Mensagem: ${mensagem}`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      const success = form.querySelector(".form-success");
      if (success) {
        success.style.display = "block";
        success.textContent = "Mensagem pronta! Abrindo o WhatsApp em instantes...";
      }
      setTimeout(() => window.open(url, "_blank", "noopener"), 700);
      form.reset();
    });
  }

  /* ---------------- Formulário área VIP -> WhatsApp ---------------- */
  function initVipForm() {
    const form = document.querySelector("#vip-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = form.querySelector("#vip-nome").value.trim();
      const whatsapp = form.querySelector("#vip-whatsapp").value.trim();
      if (!nome || !whatsapp) return;

      const text = `Olá! Quero entrar para o clube VIP da Onda Tech. Meu nome é ${nome} e meu WhatsApp é ${whatsapp}.`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      const success = form.querySelector(".form-success");
      if (success) {
        success.style.display = "block";
        success.textContent = "Cadastro pronto! Abrindo o WhatsApp para confirmar...";
      }
      setTimeout(() => window.open(url, "_blank", "noopener"), 700);
      form.reset();
    });
  }

  /* ---------------- Ano no rodapé ---------------- */
  function setYear() {
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------------- Init geral ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    markActiveLink();
    initHomeFeatured();
    initCatalog();
    initPromo();
    initCountdown();
    initContactForm();
    initVipForm();
    setYear();
  });
})();
