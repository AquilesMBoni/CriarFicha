/* =========================================================
   DIVISOR DE CIRCUITO ENTRE AS SESSÕES DO DOSSIÊ
========================================================= */
import { prefereMenosMovimento } from '@/lib/movimento';
import { corTema, corTemaHex } from '@/lib/tema';
import { dprEfeitos, modoLeve, observarVisibilidade } from '@/lib/desempenho';

export function iniciarDivisorCircuito(canvas, semente = 0) {
    const ctx = canvas.getContext('2d');
    const reduzido = prefereMenosMovimento();
    /* Brilho (shadowBlur) só no PC */
    const brilho = modoLeve() ? 0 : 1;
    let visivel = true;
    const trilhas = [];
    const pontos = [];
    let w = 0;
    let h = 0;
    let raf;

    function montar() {
        trilhas.length = 0;
        pontos.length = 0;
        for (let x = 22; x < w; x += 22) for (let y = 14; y < h; y += 22) pontos.push({ x, y });

        const qtd = Math.max(8, Math.floor(w / 95));
        for (let i = 0; i < qtd; i++) {
            const esquerda = i % 2 === 0;
            const yBase = 16 + ((i * 19 + semente * 11) % Math.max(24, h - 32));
            const t1 = 60 + ((i * 47) % Math.max(90, Math.floor(w * 0.28)));
            const diag = i % 3 === 0 ? 18 : -18;
            const y2 = Math.max(12, Math.min(h - 12, yBase + diag));
            const t2 = 45 + ((i * 31) % 110);
            const X = v => (esquerda ? v : w - v);
            trilhas.push({
                pts: [
                    { x: X(0), y: yBase },
                    { x: X(t1), y: yBase },
                    { x: X(t1 + Math.abs(diag)), y: y2 },
                    { x: X(t1 + Math.abs(diag) + t2), y: y2 }
                ],
                fase: (i * 0.23 + semente * 0.4) % 1,
                vel: 0.22 + (i % 4) * 0.05,
                anel: esquerda
            });
        }
    }

    function redimensionar() {
        const r = canvas.parentElement.getBoundingClientRect();
        w = Math.max(1, Math.round(r.width));
        h = Math.max(1, Math.round(r.height));
        const dpr = dprEfeitos();
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        montar();
    }

    function desenhar(tempo) {
        const t = tempo * 0.001;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = corTema(185, 255, 53, 0.22);
        for (const p of pontos) ctx.fillRect(p.x, p.y, 1.5, 1.5);

        for (const tr of trilhas) {
            ctx.save();
            ctx.strokeStyle = corTema(140, 235, 45, 0.42);
            ctx.shadowColor = corTemaHex('#9dff2e');
            ctx.shadowBlur = 8 * brilho;
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(tr.pts[0].x, tr.pts[0].y);
            for (let p = 1; p < tr.pts.length; p++) ctx.lineTo(tr.pts[p].x, tr.pts[p].y);
            ctx.stroke();

            const fim = tr.pts[tr.pts.length - 1];
            ctx.beginPath();
            ctx.arc(fim.x, fim.y, 3.6, 0, Math.PI * 2);
            if (tr.anel) {
                ctx.fillStyle = corTemaHex('#050a05');
                ctx.fill();
                ctx.strokeStyle = corTemaHex('#b9ff35');
                ctx.lineWidth = 1.8;
                ctx.stroke();
            } else {
                ctx.fillStyle = corTemaHex('#b9ff35');
                ctx.fill();
            }

            if (!reduzido) {
                const segs = tr.pts.length - 1;
                const pos = ((t * tr.vel + tr.fase) % 1) * segs;
                const s = Math.min(segs - 1, Math.floor(pos));
                const local = pos - s;
                const a = tr.pts[s];
                const b = tr.pts[s + 1];
                ctx.fillStyle = corTemaHex('#eaffb8');
                ctx.shadowBlur = 12 * brilho;
                ctx.beginPath();
                ctx.arc(a.x + (b.x - a.x) * local, a.y + (b.y - a.y) * local, 2.6, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
        if (!reduzido && visivel) raf = requestAnimationFrame(desenhar);
    }

    const obs = new ResizeObserver(redimensionar);
    obs.observe(canvas.parentElement);
    redimensionar();
    raf = requestAnimationFrame(desenhar);
    /* O dossiê tem vários divisores: só anima o que está na tela */
    const pararObsTela = observarVisibilidade(canvas, v => {
        if (v === visivel) return;
        visivel = v;
        cancelAnimationFrame(raf);
        if (v) raf = requestAnimationFrame(desenhar);
    });

    return () => {
        cancelAnimationFrame(raf);
        pararObsTela();
        obs.disconnect();
    };
}
