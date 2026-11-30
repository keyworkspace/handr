
(() => {
  "use strict";

  const navigation = [
    { label: "Inicio", href: "index.html", key: "inicio" },
    { label: "Catálogo", href: "catalogo.html", key: "catalogo" },
    { label: "Sobre nosotros", href: "sobre-nosotros.html", key: "nosotros" },
    { label: "Novedades", href: "novedades.html", key: "novedades" },
    { label: "Sedes", href: "sedes.html", key: "sedes" }
  ];

  const currentPage = document.body.dataset.page || "inicio";

  const header = `
    <a class="skip-link" href="#main-content">Saltar al contenido</a>
    <header class="site-header" id="site-header">
      <div class="site-header__inner">
        <a class="brand" href="index.html" aria-label="Hernández y Romero, inicio">
          <span class="brand__monogram">H<span>&</span>R</span>
          <span class="brand__name">HERNÁNDEZ & ROMERO</span>
        </a>

        <button class="nav-toggle" type="button"
          aria-label="Abrir menú" aria-expanded="false"
          aria-controls="primary-navigation">
          <span></span><span></span>
        </button>

        <nav class="primary-nav" id="primary-navigation"
          aria-label="Navegación principal">
          ${navigation.map(item => `
            <a href="${item.href}"
              ${currentPage === item.key ? 'aria-current="page"' : ""}>
              ${item.label}
            </a>
          `).join("")}
          <a class="nav-store" href="tienda.html"
            ${currentPage === "tienda" ? 'aria-current="page"' : ""}>
            Tienda <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  `;

  const footer = `
    <footer class="site-footer">
      <div class="site-footer__main">
        <div class="footer-brand">
          <a class="brand brand--footer" href="index.html">
            <span class="brand__monogram">H<span>&</span>R</span>
            <span class="brand__name">HERNÁNDEZ & ROMERO</span>
          </a>
          <p>Una expresión de estilo.<br>Una firma, múltiples formas de ser.</p>
        </div>

        <div class="footer-column">
          <h2>Explorar</h2>
          <a href="catalogo.html">Catálogo</a>
          <a href="tienda.html">Tienda en línea</a>
          <a href="sobre-nosotros.html">Sobre nosotros</a>
          <a href="novedades.html">Novedades</a>
          <a href="sedes.html">Sedes</a>
        </div>

        <div class="footer-column">
          <h2>Información</h2>
          <a href="legal.html#terminos">Términos y condiciones</a>
          <a href="legal.html#privacidad">Política de privacidad</a>
          <a href="legal.html#compras">Política de compras</a>
          <a href="legal.html#cambios">Cambios y devoluciones</a>
        </div>

        <div class="footer-column">
          <h2>Contacto</h2>
          <a href="tienda.html">Pedidos por WhatsApp</a>
          <a href="sedes.html">Puntos de atención</a>
          <span>El Salvador</span>
        </div>
      </div>

      <div class="site-footer__bottom">
        <span>© <span data-current-year></span> HERNÁNDEZ & ROMERO</span>
        <span>Todos los derechos reservados.</span>
        <a href="legal.html">Información legal</a>
      </div>
    </footer>
  `;

  function mountLayouts() {
    document.querySelectorAll('[data-layout="header"]')
      .forEach(element => element.innerHTML = header);

    document.querySelectorAll('[data-layout="footer"]')
      .forEach(element => element.innerHTML = footer);

    document.querySelectorAll("[data-current-year]")
      .forEach(element => {
        element.textContent = new Date().getFullYear();
      });

    initializeNavigation();
  }

  function initializeNavigation() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".primary-nav");
    const siteHeader = document.querySelector(".site-header");

    if (!toggle || !nav) return;

    function closeMenu() {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";

      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.setAttribute(
        "aria-label",
        isOpen ? "Abrir menú" : "Cerrar menú"
      );

      nav.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMenu();
    });

    window.addEventListener("scroll", () => {
      siteHeader?.classList.toggle("is-scrolled", window.scrollY > 30);
    }, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountLayouts);
  } else {
    mountLayouts();
  }
})();
