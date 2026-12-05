/* =========================================================
   DESEMPENHO DOS EFEITOS (canvas e Three.js)
   No celular os efeitos rodam em "modo leve": menos pixels,
   sem brilho (shadowBlur, que é caro no canvas) e menos quadros.
   Os loops também pausam quando o efeito sai da tela.
========================================================= */

/** Ponto de quebra do layout de celular (o mesmo de 55-celular.css). */
export const CONSULTA_CELULAR = '(max-width: 700px)';

const casa = consulta => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(consulta).matches;

/** Tela de celular ou aparelho só de toque (sem mouse). */
export function modoLeve() {
    return casa(CONSULTA_CELULAR) || casa('(hover: none) and (pointer: coarse)');
}

/** Densidade de pixels dos canvas: até 2 no PC, até 1,5 no modo leve. */
export function dprEfeitos() {
    const dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
    return Math.min(dpr, modoLeve() ? 1.5 : 2);
}

/**
 * Chama aoMudar(true/false) quando o elemento entra ou sai da tela
 * (com folga de 100px). Devolve a função que para de observar.
 */
export function observarVisibilidade(elemento, aoMudar) {
    if (typeof IntersectionObserver === 'undefined' || !elemento) {
        aoMudar(true);
        return () => {};
    }
    const obs = new IntersectionObserver(([entrada]) => aoMudar(entrada.isIntersecting), { rootMargin: '100px' });
    obs.observe(elemento);
    return () => obs.disconnect();
}
