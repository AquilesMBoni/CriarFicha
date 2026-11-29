/** true quando o sistema pede menos animação (prefers-reduced-motion). */
export function prefereMenosMovimento() {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
