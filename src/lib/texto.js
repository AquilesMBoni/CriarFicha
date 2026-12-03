/* Nos dados, parágrafos são separados por uma linha em branco. */
export const dividirParagrafos = texto =>
    String(texto || '')
        .split(/\n\s*\n/)
        .map(p => p.trim())
        .filter(Boolean);

/* Mesmo texto numa linha só (campos da ficha e do PDF) */
export const textoCorrido = texto => dividirParagrafos(texto).join(' ');
