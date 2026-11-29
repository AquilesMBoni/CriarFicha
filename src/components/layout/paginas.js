/* Páginas do menu do Omnitrix (a ordem define o giro do Rotator). */
export const PAGINAS = [
    { titulo: 'HOME', href: '/' },
    { titulo: 'CRIAR FICHAS', href: '/criar-fichas/' },
    { titulo: 'FICHAS', href: '/fichas/' },
    { titulo: 'SOBRE', href: '/sobre/' }
];

const normalizar = caminho => (caminho || '/').replace(/\/+$/, '') || '/';

export function indicePagina(pathname) {
    return PAGINAS.findIndex(p => normalizar(p.href) === normalizar(pathname));
}
