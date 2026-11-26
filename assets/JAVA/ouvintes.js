// assets/JAVA/ouvintes.js
export function iniciarOuvintes() {
    const globaLib = window.globaLib;
    let resizeTimer;

    // Ouvinte para auto resize da página quando necessário
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (globaLib?.sttsConsole) {
                console.log("📐 Resize disparado...");
            }
        }, 150);
    });

    window.addEventListener("popstate", async (event) => {
        const rotaDestino = event.state?.page || "home";

        if (window.globaLib?.sttsConsole) {
            console.log("⏪ Evento popstate disparado:", {
                state: event.state,
                rotaDestino,
                url: window.location.href,
            });
        }

        // Evita re-injetar a mesma página se já estivermos nela
        if (window.globaLib?.stringTarget === rotaDestino) {
            return;
        }

        // Se a rota existir no seu fluxo/mapa, carrega sem empilhar novo histórico
        if (typeof carregarPagina === "function" && typeof MAPA_ROTAS !== "undefined" && MAPA_ROTAS[rotaDestino]) {
            window.globaLib.stringTarget = rotaDestino;
            await carregarPagina(rotaDestino, MAPA_ROTAS[rotaDestino]);
        }
    });

    // Recebe sinais via postMessage validando a origem real da mensagem
    window.addEventListener("message", (event) => {
        const origensPermitidas = [
            window.location.origin,
            globaLib?.currentDomain,
        ].filter(Boolean);

        if (!origensPermitidas.includes(event.origin)) {
            if (globaLib?.sttsConsole) {
                console.warn(
                    `%cMensagem bloqueada de origem desconhecida: ${event.origin}`,
                    "color: orange; font-weight: bold;"
                );
            }
            return;
        }

        if (globaLib?.sttsConsole) {
            console.log("Recebendo Mensagens de:", event.origin);
        }
    });

    if (globaLib?.sttsConsole) {
        console.log("👂 Ouvintes globais registrados.");
    }
}