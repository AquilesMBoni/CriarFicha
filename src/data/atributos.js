/* =========================================================
   OS SEIS ATRIBUTOS PRIMÁRIOS (QUICKSTART, p. 15)
   Todos começam em 0 e avançam em +1. Limite no Tier D: +3.
   A sigla (id) é a mesma nos dois idiomas: é a chave da ficha.
========================================================= */

import { aoTrocarIdioma } from '@/lib/idioma';

/* desc: resumo curto exibido nos cartões de atributo do Criar Ficha */
const ATRIBUTOS_PT = [
    { id: 'FOR', sigla: 'FOR', nome: 'Força', nomeEn: 'Force', desc: 'Poder físico bruto e impacto' },
    { id: 'AGI', sigla: 'AGI', nome: 'Agilidade', nomeEn: 'Agility', desc: 'Reflexos, esquiva e iniciativa' },
    { id: 'RES', sigla: 'RES', nome: 'Resistência', nomeEn: 'Resistance', desc: 'Robustez e bloqueio ativo' },
    { id: 'MND', sigla: 'MND', nome: 'Mente', nomeEn: 'Mind', desc: 'Intelecto, pistas e tecnologia' },
    { id: 'SPI', sigla: 'SPI', nome: 'Espírito', nomeEn: 'Spirit', desc: 'Vontade, liderança e foco' },
    { id: 'PRE', sigla: 'PRE', nome: 'Precisão', nomeEn: 'Precision', desc: 'Mira e precisão nos ataques' }
];

const DESC_EN = {
    FOR: 'Raw physical power and impact',
    AGI: 'Reflexes, dodging and initiative',
    RES: 'Toughness and active blocking',
    MND: 'Intellect, clues and technology',
    SPI: 'Willpower, leadership and focus',
    PRE: 'Aim and accuracy on attacks'
};

const ATRIBUTOS_EN = ATRIBUTOS_PT.map(a => ({ ...a, nome: a.nomeEn, desc: DESC_EN[a.id] }));

export let ATRIBUTOS = ATRIBUTOS_PT;
aoTrocarIdioma(idioma => {
    ATRIBUTOS = idioma === 'en' ? ATRIBUTOS_EN : ATRIBUTOS_PT;
});

export const ATRIBUTOS_ZERADOS = Object.fromEntries(ATRIBUTOS_PT.map(a => [a.id, 0]));

export function formatarModificador(valor) {
    const num = Number(valor) || 0;
    return num >= 0 ? `+${num}` : `${num}`;
}
