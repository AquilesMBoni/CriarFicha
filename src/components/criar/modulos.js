/* Os 4 módulos do Criar Ficha, na ordem do fluxo. */
import { aoTrocarIdioma } from '@/lib/idioma';

const MODULOS_PT = [
    {
        id: 'tier',
        numero: '01',
        icone: '⚡',
        titulo: 'Tier',
        descricao: 'ESCOLHA O SEU NÍVEL, COM BENEFÍCIOS E RECOMPENSAS EM SUA JORNADA.'
    },
    {
        id: 'origem',
        numero: '02',
        icone: '🪐',
        titulo: 'Origem & Arquétipo',
        descricao: 'EXPLORE SUA ESPÉCIE, ARQUÉTIPO, ATRIBUTOS, APTIDÕES E CAMINHO EVOLUTIVO.'
    },
    {
        id: 'conhecimento',
        numero: '03',
        icone: '🧬',
        titulo: 'Conhecimento',
        descricao: 'ADQUIRA CONHECIMENTOS ESPECIALIZADOS E TRAÇOS BÁSICOS OU INTERMEDIÁRIOS.'
    },
    {
        id: 'detalhes',
        numero: '04',
        icone: '📋',
        titulo: 'Detalhes Finais',
        descricao: 'INSIRA SEU CODINOME, COMPLICAÇÕES, EQUIPAMENTOS E HISTÓRIA DO HERÓI.'
    }
];

const TEXTOS_EN = {
    tier: ['Tier', 'CHOOSE YOUR LEVEL, WITH BENEFITS AND REWARDS ALONG YOUR JOURNEY.'],
    origem: ['Origin & Archetype', 'EXPLORE YOUR SPECIES, ARCHETYPE, ATTRIBUTES, APTITUDES, AND EVOLUTIONARY PATH.'],
    conhecimento: ['Skills', 'GAIN SPECIALIZED SKILLS AND BASIC OR INTERMEDIARY TRAITS.'],
    detalhes: ['Final Details', "ENTER YOUR CODENAME, COMPLICATIONS, GEAR, AND YOUR HERO'S STORY."]
};
const MODULOS_EN = MODULOS_PT.map(m => ({ ...m, titulo: TEXTOS_EN[m.id][0], descricao: TEXTOS_EN[m.id][1] }));

export let MODULOS = MODULOS_PT;
aoTrocarIdioma(idioma => {
    MODULOS = idioma === 'en' ? MODULOS_EN : MODULOS_PT;
});

export const obterModulo = id => MODULOS.find(m => m.id === id);
