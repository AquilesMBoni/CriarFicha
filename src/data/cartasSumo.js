/* =========================================================
   CARTAS DE SUMÔ ESCONDIDAS (caça ao tesouro)
   Cinco cartinhas douradas espalhadas pelo site. Achar todas
   desbloqueia o planeta secreto Arburia (Pelarota Arburiano)
   no mapa galáctico do módulo Origem.
   O progresso fica salvo no navegador (localStorage).
========================================================= */

export const CHAVE_CARTAS = 'ben10-beyond:cartas-sumo';

/* id → onde está (só para referência no código; o jogador não vê a lista) */
export const CARTAS_SUMO = [
    { id: 'ceu-parallax', local: 'Início: entre as estrelas do céu da abertura' },
    { id: 'bolhas-man-of-action', local: 'Início: flutuando entre as bolhas da Man of Action' },
    { id: 'dado-d20', local: 'Sobre: escondida no dado da D20' },
    { id: 'galaxia', local: 'Criar Ficha › Origem: perdida no espaço do mapa galáctico' },
    { id: 'fichas', local: 'Fichas: presa nos circuitos do topo da página' }
];

export const TOTAL_CARTAS = CARTAS_SUMO.length;

export const IMAGEM_CARTA = '/img/carta_sumo.webp';

export function lerCartas() {
    try {
        const salvo = JSON.parse(localStorage.getItem(CHAVE_CARTAS) || '[]');
        const validos = new Set(CARTAS_SUMO.map(c => c.id));
        return Array.isArray(salvo) ? salvo.filter(id => validos.has(id)) : [];
    } catch {
        return [];
    }
}

export function salvarCartas(ids) {
    try {
        localStorage.setItem(CHAVE_CARTAS, JSON.stringify(ids));
    } catch {
        /* armazenamento indisponível: o progresso vale só nesta visita */
    }
}
