export async function carregarPagina(rota, arquivo) {
    // Função para injetar conteúdo alvo no container principal do index
    const container = document.getElementById("main-content");
    const globaLib = window.globaLib;

    if (!container) {
        if (globaLib?.sttsConsole) {
            console.warn("⚠️ Container #main-content não encontrado para injeção.");
        }
        return;
    }

    container.classList.add("loading");

    try {
        const resposta = await fetch(arquivo);

        if (!resposta.ok) {
            throw new Error(`HTTP ${resposta.status} ao carregar "${arquivo}"`);
        }

        const html = await resposta.text();
        container.innerHTML = html;

        if (globaLib?.sttsConsole) {
            console.log(`Page "${rota}" has been loaded!`);
            console.log(">HTML>div: ", container);
        }
    } catch (erro) {
        container.innerHTML = "<p>Erro ao carregar conteúdo.</p>";

        if (globaLib?.sttsConsole) {
            console.error(`❌ Falha ao injetar "${arquivo}" (${rota}):`, erro);
        }
    } finally {
        container.classList.remove("loading");
    }
}