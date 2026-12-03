/* =========================================================
   TEMA DE CORES (normal × Albedo) PARA CÓDIGO JS
   Mesma regra do CSS (ver 01-base.css): cores esverdeadas têm o
   matiz reposicionado em torno do vermelho do Albedo, mantendo
   saturação e luminosidade. Usado pelos efeitos em canvas e Three.js,
   que não enxergam as variáveis CSS.
========================================================= */

export const CHAVE_TEMA = 'ben10-beyond:tema';

/* Neon do Omnitrix normal (#b9ff35) tem matiz 80.8° */
const MATIZ_BASE = 80.8;
const TEMA_ALBEDO = { h: 0, k: -0.12 };

/* Cores do Albedo (escolhidas pelo usuário) — usadas no modelo 3D */
export const CORES_ALBEDO = {
    neon: 0xff3131,
    corpo: 0x6e0d15
};
export const CORES_NORMAL = {
    neon: 0xb9ff35,
    emissivo: 0x8eff29
};

export function temaAtual() {
    if (typeof document === 'undefined') return 'normal';
    return document.documentElement.dataset.tema === 'albedo' ? 'albedo' : 'normal';
}

export const ehAlbedo = () => temaAtual() === 'albedo';

export function aplicarTema(tema) {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.tema = tema;
    /* Só nesta aba: toda visita nova começa no Omnitrix normal (o Albedo é segredo) */
    try {
        if (tema === 'albedo') sessionStorage.setItem(CHAVE_TEMA, tema);
        else sessionStorage.removeItem(CHAVE_TEMA);
    } catch {
        /* armazenamento indisponível (modo privado): só não persiste */
    }
}

/*
 * Script inline que roda antes da pintura e evita o "piscar" verde ao recarregar no Albedo.
 * Também apaga a chave antiga do localStorage, que fazia o site sempre abrir no Albedo.
 */
export const SCRIPT_TEMA_INICIAL = `try{localStorage.removeItem('${CHAVE_TEMA}');if(sessionStorage.getItem('${CHAVE_TEMA}')==='albedo')document.documentElement.dataset.tema='albedo'}catch(e){}`;

function rgbParaHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const mx = Math.max(r, g, b);
    const mn = Math.min(r, g, b);
    const l = (mx + mn) / 2;
    let h = 0;
    let s = 0;
    if (mx !== mn) {
        const d = mx - mn;
        s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
        if (mx === r) h = ((g - b) / d) % 6;
        else if (mx === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h *= 60;
        if (h < 0) h += 360;
    }
    return [h, s * 100, l * 100];
}

const cache = new Map();

/**
 * Retorna a cor (r, g, b, alfa) já adaptada ao tema atual, como string CSS.
 * No tema normal devolve a própria cor.
 */
export function corTema(r, g, b, alfa = 1) {
    const albedo = ehAlbedo();
    if (!albedo) return alfa === 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${alfa})`;

    const chave = `${r},${g},${b}`;
    let base = cache.get(chave);
    if (!base) {
        const [h, s, l] = rgbParaHsl(r, g, b);
        const mx = Math.max(r, g, b);
        const esverdeada = mx !== Math.min(r, g, b) && h >= 60 && h <= 170 && (mx - Math.min(r, g, b)) / mx > 0.08;
        const novoH = esverdeada ? (TEMA_ALBEDO.h + (h - MATIZ_BASE) * TEMA_ALBEDO.k + 360) % 360 : h;
        base = `${novoH.toFixed(1)}, ${s.toFixed(1)}%, ${l.toFixed(1)}%`;
        cache.set(chave, base);
    }
    return `hsla(${base}, ${alfa})`;
}

/* Versão para hexadecimal ('#b9ff35') */
export function corTemaHex(hex, alfa = 1) {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
    return corTema((n >> 16) & 255, (n >> 8) & 255, n & 255, alfa);
}
