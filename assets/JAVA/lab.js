export async function labIndex() {
    const globaLib = window.globaLib;

    if (globaLib?.sttsConsole) {
        console.log("🔘 Ambiente laboratório de funções após carregamento completo...");
    }

    // Coloque aqui o que deve rodar por último, como animações ou ajustes pós-carga
    iniciarEfeitoMatrix();
}

// Módulo de Efeito Matrix na seção Main
function iniciarEfeitoMatrix() {
    const globaLib = window.globaLib;
    const canvas = document.getElementById("matrix-canvas");
    const anteriorId = window.__tlMatrixAnimId;

    if (anteriorId) {
        window.cancelAnimationFrame(anteriorId);
        window.__tlMatrixAnimId = null;
    }

    // Se não estiver na Home (ex: usuário abriu outra aba sem o canvas), encerra com segurança
    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext("2d");
    const mainContainer = canvas.parentElement;

    if (!ctx || !mainContainer) {
        return;
    }

    let width = 0;
    let height = 0;
    let drops = [];
    let trailFill = "rgba(245, 245, 247, 0.33)";

    const mouse = { x: -1000, y: -1000, prevX: -1000, prevY: -1000, vx: 0 };

    // Biblioteca de caracteres em mandarim (hanzi) de boa leitura em tamanho pequeno
    const chars =
        "天地玄黄宇宙洪荒日月盈昃辰宿列张寒来暑往秋收冬藏闰余成岁律吕调阳云腾致雨露结为霜金生丽水玉出昆冈剑号巨阙珠称夜光果珍李柰菜重芥姜海咸河淡鳞潜羽翔龙师火帝鸟官人皇始制文字乃服衣裳推位让国有虞陶唐吊民伐罪周发殷汤坐朝问道垂拱平章爱育黎首臣伏戎羌遐迩一体率宾归王鸣凤在树白驹食场化被草木赖及万方代码逻辑未来星河光影数据流转秩序边界";

    function hexToRgba(hex, alpha) {
        const clean = hex.replace("#", "").trim();
        if (clean.length === 3) {
            const r = parseInt(clean[0] + clean[0], 16);
            const g = parseInt(clean[1] + clean[1], 16);
            const b = parseInt(clean[2] + clean[2], 16);
            return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        }
        if (clean.length !== 6) return `rgba(245, 245, 247, ${alpha})`;
        const r = parseInt(clean.slice(0, 2), 16);
        const g = parseInt(clean.slice(2, 4), 16);
        const b = parseInt(clean.slice(4, 6), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function syncTrailColor() {
        const rawBg = getComputedStyle(mainContainer).getPropertyValue("--main-cl").trim();

        if (!rawBg) {
            trailFill = "rgba(245, 245, 247, 0.33)";
            return;
        }

        if (rawBg.startsWith("#")) {
            trailFill = hexToRgba(rawBg, 0.33);
        } else if (rawBg.startsWith("rgb(")) {
            trailFill = rawBg.replace("rgb(", "rgba(").replace(")", ", 0.33)");
        } else {
            trailFill = rawBg;
        }
    }

    class MatrixParticle {
        constructor(x) {
            this.baseX = x;
            this.x = x;
            this.y = Math.random() * -height;
            this.z = Math.random();
            this.speed = 0.45 + this.z * 0.85;
            this.size = Math.floor(11 + this.z * 5);
            this.vx = 0;
            this.char = chars[Math.floor(Math.random() * chars.length)];
            this.changeRate = Math.floor(Math.random() * 15) + 5;
            this.frame = 0;
        }

        update() {
            this.frame++;
            if (this.frame % this.changeRate === 0) {
                this.char = chars[Math.floor(Math.random() * chars.length)];
            }

            this.y += this.speed;

            // Física de impulso ("peteleco") com o cursor
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const radius = 125;

            if (dist < radius && dist > 0) {
                const force = (radius - dist) / radius;
                this.vx += (dx / dist) * force * 2.2 + mouse.vx * force * 0.15;
            }

            this.vx += (this.baseX - this.x) * 0.05;
            this.vx *= 0.88;
            this.x += this.vx;

            if (this.y > height + 20) {
                this.y = -10;
                this.x = this.baseX;
                this.vx = 0;
            }

            return dist < radius;
        }

        draw(isHighlighted) {
            ctx.font = `${this.size}px "Microsoft YaHei", "PingFang SC", monospace`;
            if (isHighlighted) {
                ctx.fillStyle = "rgba(29, 29, 31, 0.9)";
            } else {
                const alpha = 0.08 + this.z * 0.15;
                ctx.fillStyle = `rgba(29, 29, 31, ${alpha})`;
            }
            ctx.fillText(this.char, this.x, this.y);
        }
    }

    function initDrops() {
        drops = [];
        const spacing = 14;
        const cols = Math.floor(width / spacing);

        for (let i = 0; i < cols; i++) {
            const x = i * spacing + 8;
            drops.push(new MatrixParticle(x));

            const segundaGota = new MatrixParticle(x);
            segundaGota.y = Math.random() * height - height;
            drops.push(segundaGota);
        }
    }

    function resize() {
        if (!document.body.contains(canvas) || !document.body.contains(mainContainer)) {
            return;
        }
        syncTrailColor();
        width = canvas.width = mainContainer.offsetWidth;
        height = canvas.height = mainContainer.offsetHeight;
        initDrops();
    }

    if (!window.__tlMatrixListenersBound) {
        window.__tlMatrixListenersBound = true;

        window.addEventListener("mousemove", (e) => {
            const activeCanvas = document.getElementById("matrix-canvas");
            if (!activeCanvas) return;
            const rect = activeCanvas.getBoundingClientRect();
            const currentX = e.clientX - rect.left;
            const currentY = e.clientY - rect.top;

            mouse.vx = (currentX - mouse.prevX) * 0.4;
            mouse.x = mouse.prevX = currentX;
            mouse.y = mouse.prevY = currentY;
        });

        window.addEventListener("mouseout", () => {
            mouse.x = -1000;
            mouse.y = -1000;
        });

        window.addEventListener("resize", resize);
    }

    function animate() {
        // Para automaticamente se o canvas sair do DOM ao trocar de página
        if (!document.body.contains(canvas)) {
            window.__tlMatrixAnimId = null;
            return;
        }

        ctx.fillStyle = trailFill;
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < drops.length; i++) {
            const active = drops[i].update();
            drops[i].draw(active);
        }

        window.__tlMatrixAnimId = window.requestAnimationFrame(animate);
    }

    syncTrailColor();
    resize();
    animate();

    if (globaLib?.sttsConsole) {
        console.log("🟢 Motor Gráfico Matrix iniciado!");
    }
}