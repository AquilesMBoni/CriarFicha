/* =========================================================
   IDIOMA DO SITE (português × inglês)
   - tr(pt, en): escolhe o texto do idioma atual. Funciona em
     componentes, dados e funções (cálculos, PDF).
   - Os arquivos de dados registram aoTrocarIdioma() e trocam as
     listas exportadas (APTIDOES, PLANETAS...) pela versão do idioma.
   - Ao trocar, o IdiomaProvider remonta o conteúdo das páginas para
     tudo ser desenhado de novo no idioma novo.
========================================================= */

export const CHAVE_IDIOMA = 'ben10-beyond:idioma';
export const IDIOMAS = ['pt', 'en'];

let atual = 'pt';
const ouvintes = new Set();

export const idiomaAtual = () => atual;
export const ehIngles = () => atual === 'en';

/** Texto no idioma atual. */
export const tr = (pt, en) => (atual === 'en' ? en : pt);

/** Registra quem precisa reagir à troca (chamado na hora com o idioma atual). */
export function aoTrocarIdioma(fn) {
    ouvintes.add(fn);
    fn(atual);
    return () => ouvintes.delete(fn);
}

export function aplicarIdioma(idioma, { salvar = true } = {}) {
    atual = idioma === 'en' ? 'en' : 'pt';
    ouvintes.forEach(fn => fn(atual));
    if (typeof document !== 'undefined') document.documentElement.lang = atual === 'en' ? 'en' : 'pt-BR';
    if (salvar) {
        try {
            localStorage.setItem(CHAVE_IDIOMA, atual);
        } catch {
            /* sem armazenamento: vale só nesta visita */
        }
    }
}

export function idiomaSalvo() {
    try {
        const salvo = localStorage.getItem(CHAVE_IDIOMA);
        return IDIOMAS.includes(salvo) ? salvo : null;
    } catch {
        return null;
    }
}

