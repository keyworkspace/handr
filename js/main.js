/* =====================================================
   HERNÁNDEZ & ROMERO
   RESPONSIVE INTERACTIONS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");
    const currentYear = document.getElementById("currentYear");

    const mobileQuery = window.matchMedia("(max-width: 650px)");

    /* COPYRIGHT */

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    /* HEADER SCROLL */

    let ticking = false;

    function updateHeader() {
        if (!header) return;

        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        ticking = false;
    }

    window.addEventListener("scroll", () => {
        if (!ticking) {
            window.requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }, { passive: true });

    updateHeader();

    /* MOBILE NAVIGATION */

    function openMenu() {
        if (!navigation || !menuToggle) return;

        navigation.classList.add("open");
        menuToggle.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Cerrar menú");

        document.body.classList.add("menu-open");

        const firstLink = navigation.querySelector("a");

        if (firstLink) {
            firstLink.focus();
        }
    }

    function closeMenu(returnFocus = false) {
        if (!navigation || !menuToggle) return;

        navigation.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");

        document.body.classList.remove("menu-open");

        if (returnFocus && mobileQuery.matches) {
            menuToggle.focus();
        }
    }

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navigation.classList.contains("open");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });

        /* CLOSE AFTER SELECTING A SECTION */

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {
                closeMenu();
            });

        });

        /* ESCAPE KEY */

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                navigation.classList.contains("open")
            ) {
                closeMenu(true);
            }

        });

        /* KEEP FOCUS INSIDE OPEN MOBILE MENU */

        document.addEventListener("keydown", event => {

            if (
                event.key !== "Tab" ||
                !navigation.classList.contains("open") ||
                !mobileQuery.matches
            ) {
                return;
            }

            const focusable = [
                ...navigation.querySelectorAll("a")
            ];

            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            }

            if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }

        });

        /* CLOSE WHEN CHANGING SCREEN SIZE */

        function handleBreakpoint() {
            if (!mobileQuery.matches) {
                closeMenu();
            }
        }

        mobileQuery.addEventListener("change", handleBreakpoint);

        /* CLOSE WHEN ROTATING DEVICE */

        window.addEventListener("orientationchange", () => {
            closeMenu();
        });

    }

    /* PREVENT EMPTY ANCHOR BEHAVIOR */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                event.preventDefault();
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) {
                event.preventDefault();
            }

        });

    });

});
