/* =========================================================
   MAPA GALÁCTICO 3D PROCEDURAL (Canvas 2D)
   ~28.000 estrelas numa galáxia espiral por onda de densidade,
   acumuladas em Float32Array com tone mapping exponencial e bloom.
   Pan (arrastar), zoom (roda / botões) e inclinação (botão direito
   ou Shift + arrastar).
========================================================= */
import { prefereMenosMovimento } from '@/lib/movimento';

const INCLINACAO_INICIAL = 0.88;

function geradorAleatorio(semente) {
    let valor = semente >>> 0;
    return () => {
        valor = (valor * 1664525 + 1013904223) >>> 0;
        return valor / 4294967296;
    };
}

/**
 * @param tela    elemento que recebe os eventos (section.galaxia-tela)
 * @param canvas  canvas de desenho
 * @param aoMoverCamera(projetar) chamado sempre que a câmera muda (para reposicionar os marcadores)
 */
export function iniciarGalaxia({ tela, canvas, aoMoverCamera }) {
    const ctx = canvas.getContext('2d');
    const reduzido = prefereMenosMovimento();
    const off = document.createElement('canvas');
    const offCtx = off.getContext('2d');
    const bloom = document.createElement('canvas');
    const bloomCtx = bloom.getContext('2d');

    const e = {
        zoom: 1,
        inclinacao: INCLINACAO_INICIAL,
        dx: 0,
        dy: 0,
        arrastando: false,
        inclinando: false,
        ponteiro: null,
        ultX: 0,
        ultY: 0,
        largura: 0,
        altura: 0,
        bufW: 0,
        bufH: 0,
        R: null,
        G: null,
        B: null,
        img: null,
        fundo: [],
        gal: null,
        raf: null,
        ultimoTempo: 0,
        ativo: true
    };

    function projetar(gx, gy, gz = 0) {
        const cosT = Math.cos(e.inclinacao);
        const sinT = Math.sin(e.inclinacao);
        const y3d = gy * cosT - gz * sinT;
        const z3d = gy * sinT + gz * cosT;
        const persp = 2.6 / (2.6 + z3d * 0.55);
        const escala = Math.min(e.largura, e.altura) * 0.45;
        return {
            x: (e.largura * 0.5 + gx * escala * persp) * e.zoom + e.dx,
            y: (e.altura * 0.52 + y3d * escala * persp) * e.zoom + e.dy
        };
    }

    /** Projeta um ponto do mapa (x/y de 0 a 1, como nos dados dos planetas) */
    const projetarPlaneta = (x, y) => projetar((x - 0.5) * 2.05, (y - 0.5) * 2.05, 0);

    const notificar = () => aoMoverCamera?.(projetarPlaneta);

    function criarEstrelas() {
        const rand = geradorAleatorio(421907);
        e.fundo = Array.from({ length: 340 }, () => ({
            x: rand(),
            y: rand(),
            raio: 0.4 + rand() * 1.1,
            brilho: 0.16 + rand() * 0.42,
            fase: rand() * Math.PI * 2
        }));

        const N = reduzido ? 14000 : 28000;
        const g = {
            total: N,
            r: new Float32Array(N),
            theta: new Float32Array(N),
            omega: new Float32Array(N),
            z: new Float32Array(N),
            cosRot: new Float32Array(N),
            sinRot: new Float32Array(N),
            tipo: new Uint8Array(N),
            brilho: new Float32Array(N)
        };
        for (let i = 0; i < N; i++) {
            const raio = Math.pow(rand(), 1.72);
            const rot = raio * 4.15;
            g.r[i] = raio;
            g.theta[i] = rand() * Math.PI * 2;
            g.omega[i] = 0.24 / (raio + 0.16);
            g.z[i] = (rand() - 0.5) * 0.055 * (1 - raio * 0.65);
            g.cosRot[i] = Math.cos(rot);
            g.sinRot[i] = Math.sin(rot);
            const s = rand();
            if (raio > 0.24 && s < 0.018) {
                g.tipo[i] = 2;
                g.brilho[i] = 0.22 + rand() * 0.28;
            } else if (raio > 0.18 && s < 0.22) {
                g.tipo[i] = 1;
                g.brilho[i] = 0.14 + rand() * 0.26;
            } else {
                g.tipo[i] = 0;
                g.brilho[i] = 0.08 + (1 - raio) * 0.22 + rand() * 0.1;
            }
        }
        e.gal = g;
    }

    function redimensionar() {
        const largura = tela.clientWidth;
        const altura = tela.clientHeight;
        if (!largura || !altura) return;
        e.largura = largura;
        e.altura = altura;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(largura * dpr);
        canvas.height = Math.round(altura * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const fator = Math.min(1, 980 / Math.max(largura, altura));
        e.bufW = Math.max(320, Math.round(largura * fator));
        e.bufH = Math.max(240, Math.round(altura * fator));
        off.width = e.bufW;
        off.height = e.bufH;
        bloom.width = Math.max(120, Math.round(e.bufW * 0.25));
        bloom.height = Math.max(90, Math.round(e.bufH * 0.25));
        const px = e.bufW * e.bufH;
        e.R = new Float32Array(px);
        e.G = new Float32Array(px);
        e.B = new Float32Array(px);
        e.img = offCtx.createImageData(e.bufW, e.bufH);

        notificar();
        desenhar(performance.now(), 0);
    }

    function desenhar(tempo = 0, dt = 0.016) {
        if (!e.largura || !e.gal || !e.R) return;
        const { largura, altura, bufW, bufH, R, G, B, img } = e;
        const ebx = bufW / largura;
        const eby = bufH / altura;

        ctx.fillStyle = '#020403';
        ctx.fillRect(0, 0, largura, altura);
        ctx.fillStyle = '#dce8d5';
        for (const est of e.fundo) {
            ctx.globalAlpha = est.brilho * (reduzido ? 1 : 0.72 + Math.sin(tempo * 0.0014 + est.fase) * 0.28);
            ctx.beginPath();
            ctx.arc(est.x * largura, est.y * altura, est.raio, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;

        R.fill(0);
        G.fill(0);
        B.fill(0);
        const g = e.gal;
        const cosT = Math.cos(e.inclinacao);
        const sinT = Math.sin(e.inclinacao);
        const cx = largura * 0.5;
        const cy = altura * 0.52;
        const escala = Math.min(largura, altura) * 0.45;
        const avanco = reduzido ? 0 : Math.min(dt, 0.05);

        for (let i = 0; i < g.total; i++) {
            const th = g.theta[i] + g.omega[i] * avanco;
            g.theta[i] = th;
            const raio = g.r[i];
            const cosTh = Math.cos(th);
            const ex = raio * cosTh;
            const ey = raio * 0.7 * Math.sin(th);
            const gx = ex * g.cosRot[i] - ey * g.sinRot[i];
            const gy = ex * g.sinRot[i] + ey * g.cosRot[i];
            const gz = g.z[i];
            const y3d = gy * cosT - gz * sinT;
            const persp = 2.6 / (2.6 + (gy * sinT + gz * cosT) * 0.55);
            const px = (((cx + gx * escala * persp) * e.zoom + e.dx) * ebx) | 0;
            const py = (((cy + y3d * escala * persp) * e.zoom + e.dy) * eby) | 0;
            if (px < 1 || px >= bufW - 1 || py < 1 || py >= bufH - 1) continue;

            const lum = g.brilho[i];
            const onda = Math.pow(Math.abs(cosTh), 2.4);
            const tipo = g.tipo[i];
            if (tipo === 2) {
                const n = lum * (0.18 + onda * 1.45);
                if (n > 0.04) {
                    for (let oy = -1; oy <= 1; oy++) {
                        const linha = (py + oy) * bufW;
                        for (let ox = -1; ox <= 1; ox++) {
                            const peso = ox === 0 && oy === 0 ? 0.55 : 0.22;
                            const idx = linha + px + ox;
                            R[idx] += n * 1.15 * peso;
                            G[idx] += n * 0.26 * peso;
                            B[idx] += n * 0.68 * peso;
                        }
                    }
                }
            } else {
                const idx = py * bufW + px;
                if (tipo === 1) {
                    const a = lum * (0.35 + onda * 1.25);
                    R[idx] += a * 0.34;
                    G[idx] += a * 0.72;
                    B[idx] += a * 1.25;
                } else {
                    const calor = Math.max(0, 1 - raio * 2.6);
                    const p = lum * (0.7 + onda * 0.45);
                    R[idx] += p * (0.95 + calor * 0.45);
                    G[idx] += p * (0.86 + calor * 0.22);
                    B[idx] += p * (0.72 - calor * 0.32);
                }
            }
        }

        const d = img.data;
        for (let p = 0, q = 0; p < bufW * bufH; p++, q += 4) {
            if (R[p] > 0.001 || G[p] > 0.001 || B[p] > 0.001) {
                d[q] = (1 - Math.exp(-R[p] * 1.55)) * 255;
                d[q + 1] = (1 - Math.exp(-G[p] * 1.55)) * 255;
                d[q + 2] = (1 - Math.exp(-B[p] * 1.55)) * 255;
                d[q + 3] = 255;
            } else {
                d[q + 3] = 0;
            }
        }
        offCtx.putImageData(img, 0, 0);

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(off, 0, 0, largura, altura);
        bloomCtx.clearRect(0, 0, bloom.width, bloom.height);
        bloomCtx.drawImage(off, 0, 0, bloom.width, bloom.height);
        if ('filter' in ctx) ctx.filter = 'blur(12px)';
        ctx.globalAlpha = 0.85;
        ctx.drawImage(bloom, 0, 0, largura, altura);
        ctx.restore();

        const vinheta = ctx.createRadialGradient(largura / 2, altura / 2, Math.min(largura, altura) * 0.24, largura / 2, altura / 2, Math.max(largura, altura) * 0.72);
        vinheta.addColorStop(0, 'rgba(0, 0, 0, 0)');
        vinheta.addColorStop(1, 'rgba(0, 0, 0, 0.52)');
        ctx.fillStyle = vinheta;
        ctx.fillRect(0, 0, largura, altura);
    }

    function loop(tempo) {
        e.raf = null;
        if (!e.ativo) return;
        const dt = e.ultimoTempo ? (tempo - e.ultimoTempo) / 1000 : 0.016;
        e.ultimoTempo = tempo;
        desenhar(tempo, dt);
        if (!reduzido) e.raf = requestAnimationFrame(loop);
    }

    const redesenharSeParado = () => {
        if (reduzido) desenhar(performance.now(), 0);
    };

    function aplicarZoom(novo, x, y) {
        const anterior = e.zoom;
        const z = Math.max(0.72, Math.min(2.35, novo));
        if (z === anterior) return;
        const lx = x ?? e.largura / 2;
        const ly = y ?? e.altura / 2;
        const px = (lx - e.dx) / anterior;
        const py = (ly - e.dy) / anterior;
        e.zoom = z;
        e.dx = lx - px * z;
        e.dy = ly - py * z;
        notificar();
        redesenharSeParado();
    }

    /* ---------- Eventos ---------- */
    const aoMenu = ev => ev.preventDefault();
    const aoPressionar = ev => {
        if (ev.target.closest('button, a, select')) return;
        e.inclinando = ev.button === 2 || ev.shiftKey;
        e.arrastando = !e.inclinando && ev.button === 0;
        if (!e.arrastando && !e.inclinando) return;
        e.ponteiro = ev.pointerId;
        e.ultX = ev.clientX;
        e.ultY = ev.clientY;
        tela.classList.add('arrastando');
        try {
            tela.setPointerCapture(ev.pointerId);
        } catch {
            /* sem suporte */
        }
    };
    const aoMover = ev => {
        if ((!e.arrastando && !e.inclinando) || ev.pointerId !== e.ponteiro) return;
        const ddx = ev.clientX - e.ultX;
        const ddy = ev.clientY - e.ultY;
        e.ultX = ev.clientX;
        e.ultY = ev.clientY;
        if (e.inclinando) {
            e.inclinacao = Math.max(0.15, Math.min(1.38, e.inclinacao + ddy * 0.006));
        } else {
            e.dx += ddx;
            e.dy += ddy;
        }
        notificar();
        redesenharSeParado();
    };
    const aoSoltar = ev => {
        if (!e.arrastando && !e.inclinando) return;
        if (ev && e.ponteiro !== null && ev.pointerId !== e.ponteiro) return;
        e.arrastando = false;
        e.inclinando = false;
        e.ponteiro = null;
        tela.classList.remove('arrastando');
    };
    const aoRoda = ev => {
        ev.preventDefault();
        const r = tela.getBoundingClientRect();
        aplicarZoom(e.zoom * (ev.deltaY < 0 ? 1.12 : 0.89), ev.clientX - r.left, ev.clientY - r.top);
    };

    tela.addEventListener('contextmenu', aoMenu);
    tela.addEventListener('pointerdown', aoPressionar);
    tela.addEventListener('pointermove', aoMover);
    tela.addEventListener('pointerup', aoSoltar);
    tela.addEventListener('pointercancel', aoSoltar);
    tela.addEventListener('lostpointercapture', aoSoltar);
    tela.addEventListener('wheel', aoRoda, { passive: false });
    const observador = new ResizeObserver(() => redimensionar());
    observador.observe(tela);

    criarEstrelas();
    redimensionar();
    e.ultimoTempo = performance.now();
    e.raf = requestAnimationFrame(loop);

    return {
        zoomMais: () => aplicarZoom(e.zoom * 1.18),
        zoomMenos: () => aplicarZoom(e.zoom / 1.18),
        centralizar() {
            e.zoom = 1;
            e.inclinacao = INCLINACAO_INICIAL;
            e.dx = 0;
            e.dy = 0;
            notificar();
            redesenharSeParado();
        },
        destruir() {
            e.ativo = false;
            if (e.raf) cancelAnimationFrame(e.raf);
            observador.disconnect();
            tela.removeEventListener('contextmenu', aoMenu);
            tela.removeEventListener('pointerdown', aoPressionar);
            tela.removeEventListener('pointermove', aoMover);
            tela.removeEventListener('pointerup', aoSoltar);
            tela.removeEventListener('pointercancel', aoSoltar);
            tela.removeEventListener('lostpointercapture', aoSoltar);
            tela.removeEventListener('wheel', aoRoda);
        }
    };
}
