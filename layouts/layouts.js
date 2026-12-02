
(() => {
  "use strict";

  /* =========================================
     NAVEGACIÓN PRINCIPAL
  ========================================= */

  const navigation = [
    { label: "Inicio", href: "index.html", key: "inicio" },
    { label: "Catálogo", href: "catalogo.html", key: "catalogo" },
    { label: "Sobre nosotros", href: "sobre-nosotros.html", key: "nosotros" },
    { label: "Novedades", href: "novedades.html", key: "novedades" },
    { label: "Sedes", href: "sedes.html", key: "sedes" }
  ];

  const currentPage = document.body.dataset.page || "inicio";

  /* =========================================
     FLECHA DE IDENTIDAD H&R
  ========================================= */

  const arrow = `
    <img
      class="brand-arrow"
      src="assets/flechasinfondo.svg"
      alt=""
      aria-hidden="true"
    >
  `;

  /* =========================================
     HEADER
  ========================================= */

  const header = `
    <a class="skip-link" href="#main-content">
      Saltar al contenido
    </a>

    <header class="site-header" id="site-header">

      <div class="site-header__inner">

        <a
          class="brand"
          href="index.html"
          aria-label="Hernández y Romero, inicio"
        >
          <span class="brand__monogram">H<span>&</span>R</span>
          <span class="brand__name">HERNÁNDEZ & ROMERO</span>
        </a>

        <button
          class="nav-toggle"
          type="button"
          aria-label="Abrir menú"
          aria-expanded="false"
          aria-controls="primary-navigation"
        >
          <span></span>
          <span></span>
        </button>

        <nav
          class="primary-nav"
          id="primary-navigation"
          aria-label="Navegación principal"
        >

          ${navigation.map(item => `
            <a
              href="${item.href}"
              ${currentPage === item.key ? 'aria-current="page"' : ""}
            >
              ${item.label}
            </a>
          `).join("")}

          <a
            class="nav-store"
            href="tienda.html"
            ${currentPage === "tienda" ? 'aria-current="page"' : ""}
          >
            Tienda
            ${arrow}
          </a>

        </nav>

      </div>

    </header>
  `;

  /* =========================================
     FOOTER
  ========================================= */

  const footer = `
    <footer class="site-footer">

      <div class="site-footer__main">

        <!-- IDENTIDAD DE MARCA -->
        <div class="footer-brand">

          <a class="brand brand--footer" href="index.html">

            <span class="brand__monogram">H<span>&</span>R</span>

            <span class="brand__name">
              HERNÁNDEZ & ROMERO
            </span>

          </a>

          <p>
            Una expresión de estilo.<br>
            Una firma, múltiples formas de ser.
          </p>

        </div>

        <!-- EXPLORACIÓN -->
        <div class="footer-column">

          <h2>Explorar</h2>

          <a href="catalogo.html">Catálogo</a>
          <a href="tienda.html">Tienda en línea</a>
          <a href="sobre-nosotros.html">Sobre nosotros</a>
          <a href="novedades.html">Novedades</a>
          <a href="sedes.html">Sedes</a>

        </div>

        <!-- INFORMACIÓN LEGAL -->
        <div class="footer-column">

          <h2>Información</h2>

          <a href="legal.html#terminos">
            Términos y condiciones
          </a>

          <a href="legal.html#privacidad">
            Política de privacidad
          </a>

          <a href="legal.html#compras">
            Política de compras
          </a>

          <a href="legal.html#cambios">
            Cambios y devoluciones
          </a>

        </div>

        <!-- CONTACTO -->
        <div class="footer-column">

          <h2>Contacto</h2>

          <a href="tienda.html">
            Pedidos por WhatsApp
          </a>

          <a href="sedes.html">
            Puntos de atención
          </a>

          <span>El Salvador</span>

        </div>

      </div>

      <!-- PIE INFERIOR -->
      <div class="site-footer__bottom">

        <span>
          © <span data-current-year></span> HERNÁNDEZ & ROMERO
        </span>

        <span>
          Todos los derechos reservados.
        </span>

        <a href="legal.html">
          Información legal
        </a>

      </div>

    </footer>
  `;

  /* =========================================
     MONTAJE DE COMPONENTES
  ========================================= */

  function mountLayouts() {

    document
      .querySelectorAll('[data-layout="header"]')
      .forEach(element => {
        element.innerHTML = header;
      });

    document
      .querySelectorAll('[data-layout="footer"]')
      .forEach(element => {
        element.innerHTML = footer;
      });

    document
      .querySelectorAll("[data-current-year]")
      .forEach(element => {
        element.textContent = new Date().getFullYear();
      });

    initializeNavigation();
  }

  /* =========================================
     NAVEGACIÓN RESPONSIVE
  ========================================= */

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

    function openMenu() {

      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Cerrar menú");

      nav.classList.add("is-open");

      document.body.classList.add("menu-open");
    }

    /* Alternar menú */

    toggle.addEventListener("click", () => {

      const isOpen =
        toggle.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }

    });

    /* Cerrar al seleccionar una página */

    nav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", closeMenu);

    });

    /* Cerrar con Escape */

    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

    /* Cerrar al cambiar a escritorio */

    window.addEventListener("resize", () => {

      if (window.innerWidth > 900) {
        closeMenu();
      }

    });

    /* Estado visual del encabezado al desplazarse */

    function updateHeader() {

      siteHeader?.classList.toggle(
        "is-scrolled",
        window.scrollY > 30
      );

    }

    window.addEventListener("scroll", updateHeader, {
      passive: true
    });

    updateHeader();

  }

  /* =========================================
     INICIALIZACIÓN
  ========================================= */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      mountLayouts,
      { once: true }
    );

  } else {

    mountLayouts();

  }

})();
