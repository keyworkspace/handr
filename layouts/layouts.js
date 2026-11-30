
(() => {
  "use strict";

  const navigation = [
    { label: "Inicio", href: "index.html" },
    { label: "Catálogo", href: "catalogo.html" },
    { label: "Sobre nosotros", href: "sobre-nosotros.html" },
    { label: "Novedades", href: "novedades.html" },
    { label: "Sedes", href: "sedes.html" }
  ];

  const footerGroups = [
    {
      title: "Explorar",
      links: [
        { label: "Inicio", href: "index.html" },
        { label: "Catálogo", href: "catalogo.html" },
        { label: "Tienda en línea", href: "tienda.html" },
        { label: "Novedades", href: "novedades.html" }
      ]
    },
    {
      title: "H&R",
      links: [
        { label: "Sobre nosotros", href: "sobre-nosotros.html" },
        { label: "Nuestras sedes", href: "sedes.html" },
        { label: "Contacto", href: "index.html#contacto" }
      ]
    },
    {
      title: "Información",
      links: [
        { label: "Información legal", href: "legal.html" },
        { label: "Privacidad", href: "legal.html#privacidad" },
        { label: "Términos y condiciones", href: "legal.html#terminos" }
      ]
    }
  ];

  function renderHeader() {
    const links = navigation.map(item => `
      <a href="${item.href}">${item.label}</a>
    `).join("");

    return `
      <header class="header" id="header">
        <div class="header-inner">

          <a class="brand" href="index.html" aria-label="Hernández y Romero, inicio">
            <span class="brand-monogram">H&R</span>
            <span class="brand-name">HERNÁNDEZ & ROMERO</span>
          </a>

          <button
            class="menu-toggle"
            id="menuToggle"
            type="button"
            aria-label="Abrir menú de navegación"
            aria-controls="navigation"
            aria-expanded="false"
          >
            <span></span>
            <span></span>
          </button>

          <nav
            class="navigation"
            id="navigation"
            aria-label="Navegación principal"
          >
            ${links}

            <a class="nav-store" href="tienda.html">
              Tienda en línea
            </a>
          </nav>

        </div>
      </header>
    `;
  }

  function renderFooter() {
    const groups = footerGroups.map(group => `
      <div class="footer-column">
        <h3>${group.title}</h3>
        <ul>
          ${group.links.map(link => `
            <li>
              <a href="${link.href}">${link.label}</a>
            </li>
          `).join("")}
        </ul>
      </div>
    `).join("");

    return `
      <footer class="footer" id="footer">

        <div class="footer-main">

          <div class="footer-brand">
            <a class="brand" href="index.html" aria-label="H&R, inicio">
              <span class="brand-monogram">H&R</span>
              <span class="brand-name">HERNÁNDEZ & ROMERO</span>
            </a>

            <p>
              Una firma. Una identidad.
              Una manera propia de vestir.
            </p>
          </div>

          <div class="footer-links">
            ${groups}
          </div>

        </div>

        <div class="footer-bottom">
          <p>
            © <span id="currentYear"></span>
            HERNÁNDEZ & ROMERO.
            Todos los derechos reservados.
          </p>

          <span class="footer-location">
            EL SALVADOR
          </span>
        </div>

      </footer>
    `;
  }

  function initializeLayouts() {
    const headerContainer = document.querySelector(
      '[data-layout="header"]'
    );

    const footerContainer = document.querySelector(
      '[data-layout="footer"]'
    );

    if (headerContainer) {
      headerContainer.innerHTML = renderHeader();
    }

    if (footerContainer) {
      footerContainer.innerHTML = renderFooter();
    }

    const year = document.getElementById("currentYear");

    if (year) {
      year.textContent = new Date().getFullYear();
    }
  }

  initializeLayouts();

})();
