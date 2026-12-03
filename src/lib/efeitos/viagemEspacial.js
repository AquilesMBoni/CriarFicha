/* =========================================================
   TÚNEL DE ESTRELAS (DOBRA ESPACIAL)
   Só desenha — o controle de progresso fica no React.
========================================================= */
import { corTemaHex } from '@/lib/tema';
export function iniciarTunelEstrelas(canvas) {
    const ctx = canvas.getContext('2d');
    let largura = window.innerWidth;
    let altura = window.innerHeight;
    let cx = largura / 2;
    let cy = altura / 2;
    let rodando = true;
    let velocidade = 18;
    let velocidadeAlvo = 48;
    let rafId;

    function redimensionar() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        largura = window.innerWidth;
        altura = window.innerHeight;
        cx = largura / 2;
        cy = altura / 2;
        canvas.width = Math.floor(largura * dpr);
        canvas.height = Math.floor(altura * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    redimensionar();
    window.addEventListener('resize', redimensionar);

    const novaEstrela = () => ({
        x: (Math.random() - 0.5) * largura * 1.6,
        y: (Math.random() - 0.5) * altura * 1.6,
        z: Math.random() * largura,
        cor: Math.random() < 0.35 ? corTemaHex('#b9ff35') : Math.random() < 0.65 ? '#00e5ff' : '#ffffff'
    });
    const estrelas = Array.from({ length: 180 }, () => {
        const e = novaEstrela();
        e.pz = e.z;
        return e;
    });

    function animar() {
        if (!rodando) return;
        velocidade += (velocidadeAlvo - velocidade) * 0.08;
        ctx.fillStyle = 'rgba(2, 6, 10, 0.34)';
        ctx.fillRect(0, 0, largura, altura);

        for (const s of estrelas) {
            s.pz = s.z;
            s.z -= velocidade;
            if (s.z <= 1) {
                Object.assign(s, novaEstrela(), { z: largura });
                s.pz = s.z;
            }
            const sx = cx + (s.x / s.z) * cx;
            const sy = cy + (s.y / s.z) * cy;
            const px = cx + (s.x / s.pz) * cx;
            const py = cy + (s.y / s.pz) * cy;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(sx, sy);
            ctx.strokeStyle = s.cor;
            ctx.lineWidth = Math.max(1, (1 - s.z / largura) * 3.2);
            ctx.stroke();
        }
        rafId = requestAnimationFrame(animar);
    }
    rafId = requestAnimationFrame(animar);

    return {
        acelerar() {
            velocidadeAlvo = 88;
        },
        destruir() {
            rodando = false;
            cancelAnimationFrame(rafId);
            window.removeEventListener('resize', redimensionar);
        }
    };
}

const cacheImagens = new Map();
export function preCarregarImagem(src) {
    if (!src) return Promise.resolve();
    if (cacheImagens.has(src)) return cacheImagens.get(src);
    const promessa = new Promise(resolve => {
        const img = new Image();
        img.onload = img.onerror = () => resolve(src);
        img.src = src;
    });
    cacheImagens.set(src, promessa);
    return promessa;
}
