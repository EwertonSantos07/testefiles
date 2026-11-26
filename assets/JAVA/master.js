// Assets
import { labIndex } from "./lab.js";
import { iniciarOuvintes } from "./ouvintes.js";
import { carregarPagina } from "./injections.js";
import { declaraBtns } from "./buttons.js";

// #######################################################################################################

// #. Iniciando Javascript Limpo

const globaLib = window.globaLib;

if (globaLib?.sttsConsole) {
    console.log("Iniciando JavaScript...");
}

// 📚 Biblioteca de Rotas Válidas (Whitelist)
const MAPA_ROTAS = Object.freeze({
    home: "assets/HTML/home.html",
    // Acrescentar novas linhas aqui conforme novas páginas forem sendo criadas
});

// 1. Roteamento (LiveServer [local], Apache [local-simulado], testefiles [produção-simulado], target [produção])
async function rotasConfig(alvo) {
    const rotaValida = alvo && Object.prototype.hasOwnProperty.call(MAPA_ROTAS, alvo);
    let rotaEncontrada = null;

    if (rotaValida) {
        rotaEncontrada = alvo;
        if (globaLib?.sttsConsole) {
            console.log(`✅ String match encontrada: "${alvo}" corresponde à rota cadastrada.`);
        }
    } else {
        if (globaLib?.sttsConsole) {
            console.warn(`⚠️ String "${alvo}" não encontrada na biblioteca. Redirecionando para a home.`);
        }
        rotaEncontrada = "home";
    }

    window.globaLib.stringTarget = rotaEncontrada;

    const arquivoHTML = MAPA_ROTAS[rotaEncontrada];
    const urlBarra = globaLib?.envDebug === -1
        ? `${globaLib.currentDomain}#${rotaEncontrada}`
        : `${globaLib.currentDomain}${rotaEncontrada}`;

    if (globaLib?.sttsConsole) {
        console.log("🏠 Configurações de roteamento...", rotaEncontrada, arquivoHTML, urlBarra);
    }

    history.replaceState({ page: rotaEncontrada }, "", urlBarra);

    if (globaLib?.sttsConsole) {
        console.log("🕒 Histórico inicial (pushState/state):", {
            length: window.history.length,
            state: window.history.state,
            url: window.location.href
        });
    }

    await carregarPagina(rotaEncontrada, arquivoHTML);
}

await rotasConfig(globaLib?.stringTarget);

// 2. Declarando botões de acordo com a rota (Main, Outros, Index...)
await declaraBtns(globaLib?.stringTarget);

// Diagnóstico de ambiente e viewport
if (globaLib?.sttsConsole) {
    const openMenuBtn = document.querySelector('[data-link="open-menu"]');
    const isOpenMenuVisible = openMenuBtn
        ? window.getComputedStyle(openMenuBtn).display !== "none"
        : false;
    const navMode = window.innerWidth <= 960 || isOpenMenuVisible ? "open menu" : "navbar";

    console.log("Viewport Width Start:", window.innerWidth, "px");
    console.log(`Portal has been started with ${navMode}`);
}

// 3. Liga os ouvintes globais da janela (resize, popstate, scroll...)
iniciarOuvintes();

// 4. Laboratório: tarefas de pós-carregamento, animações e experiências
const dispararLab = async () => {
    await labIndex();
};

if (document.readyState === "complete") {
    await dispararLab();
} else {
    window.addEventListener("load", dispararLab, { once: true });
}