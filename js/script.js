
/* =========================================
   URBAN BLOOM — JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    function openMenu() {
        navMenu.classList.add("open");
        menuToggle.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
    }

    function closeMenu() {
        navMenu.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    function toggleMenu() {
        const isOpen = navMenu.classList.contains("open");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    menuToggle.addEventListener("click", toggleMenu);


    /* =====================================
       CLOSE MENU AFTER CLICKING A LINK
    ===================================== */

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {
            closeMenu();
        });

    });


    /* =====================================
       CLOSE MENU WHEN CLICKING OUTSIDE
    ===================================== */

    document.addEventListener("click", (event) => {

        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedMenuButton = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedMenuButton) {
            closeMenu();
        }

    });


    /* =====================================
       CLOSE MENU WITH ESCAPE KEY
    ===================================== */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    /* =====================================
       ACTIVE NAVIGATION LINK ON SCROLL
    ===================================== */

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveLink() {

        let currentSection = "";

        const scrollPosition = window.scrollY + 150;

        sections.forEach((section) => {

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach((link) => {

            link.classList.remove("active");

            const linkTarget = link.getAttribute("href");

            if (linkTarget === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();


    /* =====================================
       AUTOMATIC FOOTER YEAR
    ===================================== */

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =====================================
       RESET MOBILE MENU ON DESKTOP
    ===================================== */

    const desktopBreakpoint = window.matchMedia("(min-width: 769px)");

    desktopBreakpoint.addEventListener("change", (event) => {

        if (event.matches) {
            closeMenu();
        }

    });

});
