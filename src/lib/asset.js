/**
 * Prefixa caminhos de /public com o basePath do GitHub Pages ("/CriarFicha").
 * Necessário para <img>, <model-viewer>, GLTFLoader e fetch — o Next só
 * aplica o basePath sozinho em <Link> e no next/image.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function asset(caminho) {
    if (!caminho) return caminho;
    if (/^(https?:|data:|blob:)/.test(caminho)) return caminho;
    const limpo = caminho.startsWith('/') ? caminho : `/${caminho}`;
    return `${BASE}${limpo}`;
}
