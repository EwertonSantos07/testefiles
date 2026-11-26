export async function declaraBtns(rota) {
    const globaLib = window.globaLib;

    // HOME rota botões
    if (rota === "home") {
        await declaraBtnsHOME();
    }

    // Adicionar rotas conforme novas páginas forem sendo criadas...

    // INDEX, sempre o último a ser ativado
    await declaraBtnsINDEX();

    if (globaLib?.sttsConsole) {
        console.log("🔘 Botões do INDEX ativados!");
    }
}

// Ativando botões HOME
async function declaraBtnsHOME() {
    const globaLib = window.globaLib;
    const btnMain = document.querySelector('[data-link="start"], .btn-main');

    if (btnMain) {
        btnMain.addEventListener("click", (event) => {
            event.preventDefault();
            alert("Start Building, still under maintenance, wait...");
        });
    }

    if (globaLib?.sttsConsole) {
        console.log("🏠 Buttons HOME has been activated!!!");
    }
}

// Ativa Botões INDEX
async function declaraBtnsINDEX() {
    const globaLib = window.globaLib;

    // 1. Controle do Menu Mobile (Drawer + Backdrop)
    (() => {
        const drawer = document.getElementById("tl-mobile-menu");
        const backdrop = document.querySelector(".tl-mobile-backdrop");
        const openButtons = document.querySelectorAll('[data-link="open-menu"]');
        const closeButtons = document.querySelectorAll('[data-link="close-menu"]');
        const navLinks = drawer ? drawer.querySelectorAll(".tl-mobile-nav a[data-link]") : [];

        if (!drawer || !openButtons.length) return;

        let isMenuOpen = false;
        let previousOverflow = "";

        const syncOpenTriggers = (expanded) => {
            openButtons.forEach((btn) => {
                btn.setAttribute("aria-expanded", String(expanded));
                btn.setAttribute("aria-label", expanded ? "Close Menu" : "Open Menu");
                btn.classList.toggle("is-active", expanded);
            });
        };

        const setMobileMenuState = (nextState) => {
            const targetState = Boolean(nextState);
            if (targetState === isMenuOpen) return;

            isMenuOpen = targetState;

            drawer.classList.toggle("is-open", isMenuOpen);
            drawer.setAttribute("aria-hidden", String(!isMenuOpen));

            if (backdrop) {
                backdrop.classList.toggle("is-open", isMenuOpen);
                backdrop.setAttribute("aria-hidden", String(!isMenuOpen));
            }

            syncOpenTriggers(isMenuOpen);

            if (isMenuOpen) {
                previousOverflow = document.body.style.overflow;
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = previousOverflow;
            }

            if (globaLib?.sttsConsole) {
                console.log(`Mobile Menu ${isMenuOpen ? "aberto" : "fechado"}...`);
            }
        };

        // Button Open Menu (toggles open/close)
        openButtons.forEach((button) => {
            if (button.dataset.menuBound === "true") return;
            button.dataset.menuBound = "true";

            button.addEventListener("click", (e) => {
                e.currentTarget.blur();
                setMobileMenuState(!isMenuOpen);
            });
        });

        // Buttons & Backdrop Close Menu
        closeButtons.forEach((element) => {
            if (element.dataset.closeBound === "true") return;
            element.dataset.closeBound = "true";

            element.addEventListener("click", (e) => {
                if (e.currentTarget.tagName === "BUTTON") {
                    e.currentTarget.blur();
                }
                setMobileMenuState(false);
            });
        });

        // Close drawer when selecting a navigation link inside mobile menu
        navLinks.forEach((link) => {
            if (link.dataset.mobileNavBound === "true") return;
            link.dataset.mobileNavBound = "true";

            link.addEventListener("click", () => {
                setMobileMenuState(false);
            });
        });

        // Close on Escape key (bound once on document)
        if (!document.documentElement.dataset.mobileEscBound) {
            document.documentElement.dataset.mobileEscBound = "true";
            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && isMenuOpen) {
                    setMobileMenuState(false);
                }
            });
        }

        // Reset if viewport expands past 960px mobile threshold (bound once on window)
        if (!window.__tlMobileResizeBound) {
            window.__tlMobileResizeBound = true;
            window.addEventListener("resize", () => {
                if (window.innerWidth > 960 && isMenuOpen) {
                    setMobileMenuState(false);
                }
            });
        }
    })();

    // 2. Page Soluções - SEMPRE MANTER DESATIVADO (gatilho apenas do dropdown)
    document.querySelectorAll('[data-link="solutions"]').forEach((link) => {
        if (link.dataset.solutionsBound === "true") return;
        link.dataset.solutionsBound = "true";

        link.addEventListener("click", (e) => {
            e.preventDefault();
            e.currentTarget.blur();
            if (globaLib?.sttsConsole) {
                console.log("🚧 Rota 'Soluções' não existe");
            }
        });
    });

    // 3. Rotas em preparação (chave = data-link | valor = rótulo exibido)
    const rotasEmManutencao = {
        sites: "Sites",
        magazines: "Magazines",
        books: "Books",
        songs: "Songs",
        collection: "Collection",
        finances: "Finances",
        contact: "Contact",
        documentation: "Documentation",
        updates: "Updates & Releases",
        feedback: "Share Feedback",
        faq: "FAQ & Help",
        academy: "Academy Hub",
        newsletter: "Newsletter",
        notifications: "Notifications",
        privacy: "Policy and Privacy",
        terms: "Terms of Use",
        cookies: "Cookie Policy",
        rights: "Copyright and Licenses",
        support: "Support Desk",
        request: "Service Request",
        contribute: "Contribute",
    };

    Object.entries(rotasEmManutencao).forEach(([slug, label]) => {
        document.querySelectorAll(`[data-link="${slug}"]`).forEach((link) => {
            if (link.dataset.maintBound === "true") return;
            link.dataset.maintBound = "true";

            link.addEventListener("click", (e) => {
                e.preventDefault();
                e.currentTarget.blur();
                if (globaLib?.sttsConsole) {
                    console.log(`🚧 Rota '${label}' em preparação`);
                }
                alert(`Page ${label}, still under maintenance, wait...`);
            });
        });
    });
}