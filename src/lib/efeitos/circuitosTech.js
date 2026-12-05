/* =========================================================
   FUNDO TECNOLÓGICO COM TRILHAS DE CIRCUITO 45°
   Usado no Criar Ficha (com trilhas até os cartões) e na
   página Fichas (só o emblema central).
   obterEstado() devolve { cabecalho, cartoes[], cartaoHover, foco, simples }
========================================================= */
import { prefereMenosMovimento } from '@/lib/movimento';
import { corTema, corTemaHex } from '@/lib/tema';
import { dprEfeitos, modoLeve } from '@/lib/desempenho';

export function iniciarFundoTech(canvas, obterEstado) {
    const ctx = canvas.getContext('2d');
    const reduzido = prefereMenosMovimento();
    /* Modo leve (celular): brilho bem menor e 30 quadros por segundo */
    const leve = modoLeve();
    const brilho = leve ? 0.35 : 1;
    let quadro = 0;
    let largura = 0;
    let altura = 0;
    let tempo = 0;
    let rafId;

    function redimensionar() {
        const dpr = dprEfeitos();
        largura = window.innerWidth;
        altura = window.innerHeight;
        canvas.width = Math.floor(largura * dpr);
        canvas.height = Math.floor(altura * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function trilha(pontos, intensidade = 0.5, fase = 0, espessura = 3.5) {
        if (pontos.length < 2) return;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(pontos[0][0], pontos[0][1]);
        for (let i = 1; i < pontos.length; i++) ctx.lineTo(pontos[i][0], pontos[i][1]);
        ctx.strokeStyle = corTema(148, 255, 38, Math.min(1, 0.28 + intensidade * 0.72));
        ctx.lineWidth = espessura + intensidade * 2.2;
        ctx.shadowColor = corTemaHex('#8eff29');
        ctx.shadowBlur = (10 + intensidade * 22) * brilho;
        ctx.stroke();

        if (intensidade > 0.35) {
            ctx.beginPath();
            ctx.moveTo(pontos[0][0], pontos[0][1]);
            for (let i = 1; i < pontos.length; i++) ctx.lineTo(pontos[i][0], pontos[i][1]);
            ctx.strokeStyle = corTema(225, 255, 175, intensidade * 0.75);
            ctx.lineWidth = Math.max(1.2, (espessura + intensidade) * 0.35);
            ctx.stroke();
        }

        /* Pulso de energia percorrendo a trilha */
        const segs = [];
        let total = 0;
        for (let i = 0; i < pontos.length - 1; i++) {
            const dx = pontos[i + 1][0] - pontos[i][0];
            const dy = pontos[i + 1][1] - pontos[i][1];
            const len = Math.hypot(dx, dy);
            segs.push({ x: pontos[i][0], y: pontos[i][1], dx, dy, len });
            total += len;
        }
        if (total > 0 && !reduzido) {
            let alvo = ((tempo * (0.004 + intensidade * 0.007) + fase) % 1) * total;
            for (const s of segs) {
                if (alvo <= s.len) {
                    const t = alvo / s.len;
                    ctx.beginPath();
                    ctx.arc(s.x + s.dx * t, s.y + s.dy * t, 3.2 + intensidade * 2.5, 0, Math.PI * 2);
                    ctx.fillStyle = corTemaHex('#e8ffbe');
                    ctx.shadowColor = corTemaHex('#b9ff35');
                    ctx.shadowBlur = 18 * brilho;
                    ctx.fill();
                    break;
                }
                alvo -= s.len;
            }
        }
        ctx.restore();
    }

    function no(x, y, raio = 6, vazado = false, intensidade = 0.6, espessura = 2.6) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, raio, 0, Math.PI * 2);
        ctx.shadowColor = corTemaHex('#8eff29');
        ctx.shadowBlur = (14 + intensidade * 18) * brilho;
        if (vazado) {
            ctx.fillStyle = corTemaHex('#030603');
            ctx.fill();
            ctx.lineWidth = espessura;
            ctx.strokeStyle = corTema(175, 255, 65, Math.min(1, 0.55 + intensidade * 0.45));
            ctx.stroke();
        } else {
            ctx.fillStyle = corTema(175, 255, 65, Math.min(1, 0.6 + intensidade * 0.4));
            ctx.fill();
        }
        ctx.restore();
    }

    function emblemaSuperior(topoY) {
        const cx = largura / 2;
        const circuloY = topoY - 16;
        trilha([[cx, 0], [cx, circuloY - 17]], 0.9, 0.1, 5.5);
        trilha([[cx, circuloY + 17], [cx, topoY + 41]], 0.9, 0.25, 5.5);
        no(cx, circuloY, 17, true, 0.95, 5.2);
        return { cx };
    }

    function malhaCompleta(int, foco, topoY) {
        const cx = largura / 2;
        if (!foco) {
            emblemaSuperior(topoY);
            trilha([[cx - 34, 0], [cx - 34, topoY + 12], [cx - 14, topoY + 32]], 0.78, 0.35, 3.6);
            trilha([[cx + 34, 0], [cx + 34, topoY + 12], [cx + 14, topoY + 32]], 0.78, 0.35, 3.6);
            no(cx - 34, topoY - 6, 4.5, false, 0.85);
            no(cx + 34, topoY - 6, 4.5, false, 0.85);
            trilha([[cx - 72, 0], [cx - 72, topoY + 8], [cx - 104, topoY + 40]], 0.65, 0.55, 3.6);
            trilha([[cx + 72, 0], [cx + 72, topoY + 8], [cx + 104, topoY + 40]], 0.65, 0.55, 3.6);
            no(cx - 72, topoY + 8, 5, false, 0.8);
            no(cx + 72, topoY + 8, 5, false, 0.8);
        }

        const baseY = altura - 66;
        trilha([[cx, altura], [cx, baseY + 17]], int, 0.4, 5.5);
        trilha([[cx, baseY - 17], [cx, baseY - 41]], int, 0.55, 5.5);
        no(cx, baseY, 17, true, Math.max(0.85, int), 5.2);
        for (const lado of [-1, 1]) {
            trilha([[cx + lado * 34, altura], [cx + lado * 34, baseY - 12], [cx + lado * 14, baseY - 32]], int * 0.9, 0.6, 3.6);
            no(cx + lado * 34, baseY - 12, 4.5, false, int);
            trilha([[cx + lado * 72, altura], [cx + lado * 72, baseY - 8], [cx + lado * 106, baseY - 42]], int * 0.8, 0.75, 3.6);
            no(cx + lado * 72, baseY - 8, 5, false, int);
            trilha([[cx + lado * 138, altura], [cx + lado * 112, altura - 26], [cx + lado * 112, baseY - 16], [cx + lado * 146, baseY - 50]], int * 0.75, 0.85, 3.8);
            no(cx + lado * 112, baseY - 16, 5.5, false, int);
        }

        const mX = largura * 0.12;
        const mY = altura * 0.16;
        for (const [ladoX, sinal, fase] of [[0, 1, 0], [largura, -1, 0.1]]) {
            const X = v => ladoX + sinal * v;
            trilha([[X(0), mY], [X(mX), mY], [X(mX + 65), mY + 65], [X(mX + 65), altura * 0.44]], int, 0.15 + fase, 4.5);
            no(X(mX + 65), altura * 0.44, 6, false, int);
            trilha([[X(0), altura * 0.32], [X(mX * 0.6), altura * 0.32], [X(mX * 0.6 + 45), altura * 0.32 + 45]], int * 0.65, 0.45 + fase, 3);
            no(X(mX * 0.6 + 45), altura * 0.32 + 45, 5, true, int);
            trilha([[X(0), altura * 0.74], [X(mX * 0.85), altura * 0.74], [X(mX * 0.85 + 55), altura * 0.74 - 55], [X(mX * 0.85 + 55), altura * 0.56]], int, 0.65 + fase, 4.2);
            no(X(mX * 0.85 + 55), altura * 0.56, 6, false, int);
            trilha([[X(0), altura * 0.88], [X(mX * 1.1), altura * 0.88], [X(mX * 1.1 + 40), altura]], int * 0.75, 0.85 + fase, 3.8);
        }
    }

    function renderizar() {
        if (leve && quadro++ % 2) {
            rafId = requestAnimationFrame(renderizar);
            return;
        }
        tempo += leve ? 2 : 1;
        const est = obterEstado();
        ctx.clearRect(0, 0, largura, altura);

        ctx.fillStyle = est.foco ? corTema(185, 255, 53, 0.22) : est.cartaoHover ? corTema(185, 255, 53, 0.16) : corTema(185, 255, 53, 0.10);
        for (let x = 42; x < largura; x += 42) {
            for (let y = 42; y < altura; y += 42) ctx.fillRect(x, y, 2, 2);
        }

        const topoRef = est.cabecalho ? est.cabecalho.getBoundingClientRect().top - 48 : 90;
        const topoY = Math.max(88, topoRef);

        if (est.simples) {
            emblemaSuperior(topoY);
        } else {
            const intensidade = est.foco ? 0.95 : est.cartaoHover ? 0.62 : 0.48;
            malhaCompleta(intensidade, est.foco, topoY);

            if (est.foco) {
                const cx = largura / 2;
                const cy = altura / 2;
                [
                    [[largura * 0.18, 0], [largura * 0.18, cy - 120], [cx - 120, cy], [cx, cy]],
                    [[largura * 0.82, 0], [largura * 0.82, cy - 120], [cx + 120, cy], [cx, cy]],
                    [[largura * 0.18, altura], [largura * 0.18, cy + 120], [cx - 120, cy], [cx, cy]],
                    [[largura * 0.82, altura], [largura * 0.82, cy + 120], [cx + 120, cy], [cx, cy]]
                ].forEach((rota, i) => trilha(rota, 1, i * 0.22, 4.8));
            } else {
                (est.cartoes || []).forEach((cartao, idx) => {
                    const rect = cartao.getBoundingClientRect();
                    if (!rect.width) return;
                    const alvoX = rect.left + rect.width / 2;
                    const hover = est.cartaoHover === cartao;
                    const forca = hover ? 1 : 0.35;
                    const desloc = (idx < 2 ? -1 : 1) * 75;
                    trilha([[alvoX + desloc, 0], [alvoX + desloc, rect.top - 54], [alvoX, rect.top - 18], [alvoX, rect.top]], forca, idx * 0.2, 3.6);
                    no(alvoX + desloc, rect.top - 54, hover ? 6 : 4.5, false, forca);
                    trilha([[alvoX, rect.bottom], [alvoX, rect.bottom + 20], [alvoX + desloc, rect.bottom + 56], [alvoX + desloc, altura]], forca, idx * 0.2 + 0.5, 3.6);
                    no(alvoX + desloc, rect.bottom + 56, hover ? 6 : 4.5, true, forca);
                });
            }
        }

        rafId = requestAnimationFrame(renderizar);
    }

    redimensionar();
    window.addEventListener('resize', redimensionar);
    renderizar();

    return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', redimensionar);
    };
}
