/* Páginas do menu do Omnitrix (a ordem define o giro do Rotator). */
import { aoTrocarIdioma } from '@/lib/idioma';

const PAGINAS_PT = [
    { titulo: 'HOME', href: '/' },
    { titulo: 'CRIAR FICHAS', href: '/criar-fichas/' },
    { titulo: 'FICHAS', href: '/fichas/' },
    { titulo: 'SOBRE', href: '/sobre/' }
];
const TITULOS_EN = ['HOME', 'CREATE SHEETS', 'SHEETS', 'ABOUT'];
const PAGINAS_EN = PAGINAS_PT.map((p, i) => ({ ...p, titulo: TITULOS_EN[i] }));

export let PAGINAS = PAGINAS_PT;
aoTrocarIdioma(idioma => {
    PAGINAS = idioma === 'en' ? PAGINAS_EN : PAGINAS_PT;
});

const normalizar = caminho => (caminho || '/').replace(/\/+$/, '') || '/';

export function indicePagina(pathname) {
    return PAGINAS.findIndex(p => normalizar(p.href) === normalizar(pathname));
}
