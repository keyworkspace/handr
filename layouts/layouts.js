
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
     VIDEO DE IDENTIDAD H&R
  ========================================= */

  const brandVideo = `
    <video
      class="brand__video"
      autoplay
      muted
      loop
      playsinline
      preload="auto"
      disablepictureinpicture
      aria-hidden="true"
    >
      <source src="assets/logo.mp4" type="video/mp4">
      Tu navegador no puede reproducir este video.
    </video>
  `;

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
     ESTILOS DE IDENTIDAD Y HEADER
  ========================================= */

  function injectBrandStyles() {

    if (document.getElementById("hr-brand-dynamic-styles")) {
      return;
    }

    const styles = document.createElement("style");

    styles.id = "hr-brand-dynamic-styles";

    styles.textContent = `

      /* FONDO GENERAL */

      html,
      body {
        background-color: #ffffff;
      }

      /* HEADER */

      .site-header {
        position: sticky;
        top: 0;
        z-index: 1000;
        width: 100%;
        background-color: #ffffff;
        transition:
          transform 0.35s ease,
          box-shadow 0.35s ease;
        will-change: transform;
      }

      .site-header.is-scrolled {
        background-color: #ffffff;
      }

      .site-header.is-hidden {
        transform: translateY(-100%);
      }

      /* VIDEO DEL LOGOTIPO */

      .brand__video {
        display: block;
        width: 190px;
        height: auto;
        max-width: 100%;
        max-height: 76px;
        object-fit: contain;
        object-position: center;
        background-color: #ffffff;
        border: 0;
        outline: none;
      }

      .brand {
        background-color: #ffffff;
      }

      /* IDENTIDAD DEL FOOTER */

      .brand--footer {
        background-color: #ffffff;
      }

      .brand--footer .brand__video {
        width: 180px;
        max-height: 72px;
      }

      /* =====================================
         COLORES DEL FOOTER
         FONDO BLANCO / TEXTO BLANCO
      ===================================== */

      .site-footer {
        background-color: #ffffff !important;
        color: #ffffff !important;
      }

      .site-footer,
      .site-footer *,
      .site-footer p,
      .site-footer h2,
      .site-footer span,
      .site-footer a,
      .site-footer strong,
      .site-footer small {
        color: #ffffff !important;
      }

      .site-footer a {
        text-decoration-color: #ffffff;
      }

      .site-footer a:hover {
        color: #ffffff !important;
        opacity: 0.7;
      }

      .site-footer .brand,
      .site-footer .brand__video {
        background-color: #ffffff;
      }

      /* RESPONSIVE */

      @media (max-width: 900px) {

        .brand__video {
          width: 155px;
          max-height: 65px;
        }

        .brand--footer .brand__video {
          width: 155px;
        }

        .site-header {
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

      }

      /* ACCESIBILIDAD */

      @media (prefers-reduced-motion: reduce) {

        .site-header {
          transition: none;
        }

      }

    `;

    document.head.appendChild(styles);
  }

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
          ${brandVideo}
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

          <a
            class="brand brand--footer"
            href="index.html"
            aria-label="Hernández y Romero, inicio"
          >

            ${brandVideo}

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

    injectBrandStyles();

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

    initializeBrandVideos();
    initializeNavigation();
  }

  /* =========================================
     REPRODUCCIÓN DE VIDEOS
  ========================================= */

  function initializeBrandVideos() {

    const videos = document.querySelectorAll(".brand__video");

    videos.forEach(video => {

      video.muted = true;
      video.loop = true;
      video.autoplay = true;
      video.playsInline = true;

      const playVideo = () => {

        const playback = video.play();

        if (playback && typeof playback.catch === "function") {
          playback.catch(() => {
            // El navegador puede bloquear el autoplay.
            // El video seguirá disponible para reproducción manual.
          });
        }

      };

      if (video.readyState >= 2) {
        playVideo();
      } else {
        video.addEventListener("loadeddata", playVideo, {
          once: true
        });
      }

    });

  }

  /* =========================================
     NAVEGACIÓN RESPONSIVE
  ========================================= */

  function initializeNavigation() {

    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".primary-nav");
    const siteHeader = document.querySelector(".site-header");

    if (!toggle || !nav || !siteHeader) return;

    function closeMenu() {

      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");

      nav.classList.remove("is-open");

      document.body.classList.remove("menu-open");

      updateHeader();
    }

    function openMenu() {

      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Cerrar menú");

      nav.classList.add("is-open");

      document.body.classList.add("menu-open");

      // Mantener visible el header mientras el menú está abierto.
      siteHeader.classList.remove("is-hidden");

    }

    /* ALTERNAR MENÚ */

    toggle.addEventListener("click", () => {

      const isOpen =
        toggle.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }

    });

    /* CERRAR AL SELECCIONAR UNA PÁGINA */

    nav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", closeMenu);

    });

    /* CERRAR CON ESCAPE */

    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

    /* CERRAR AL CAMBIAR A ESCRITORIO */

    window.addEventListener("resize", () => {

      if (window.innerWidth > 900) {
        closeMenu();
      }

    });

    /* =====================================
       HEADER INTELIGENTE AL DESPLAZARSE
    ===================================== */

    let lastScrollY = window.scrollY;

    const scrollThreshold = 8;
    const topThreshold = 100;

    function updateHeader() {

      const currentScrollY = window.scrollY;

      // Estado visual al desplazarse.

      siteHeader.classList.toggle(
        "is-scrolled",
        currentScrollY > 30
      );

      // El header permanece visible en el inicio.

      if (currentScrollY <= topThreshold) {

        siteHeader.classList.remove("is-hidden");

        lastScrollY = currentScrollY;

        return;
      }

      // No ocultar el header cuando el menú está abierto.

      if (
        document.body.classList.contains("menu-open")
      ) {

        siteHeader.classList.remove("is-hidden");

        lastScrollY = currentScrollY;

        return;
      }

      const difference = currentScrollY - lastScrollY;

      // Desplazamiento hacia abajo: ocultar.

      if (difference > scrollThreshold) {

        siteHeader.classList.add("is-hidden");

      }

      // Desplazamiento hacia arriba: mostrar.

      else if (difference < -scrollThreshold) {

        siteHeader.classList.remove("is-hidden");

      }

      lastScrollY = currentScrollY;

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
