/* Tabelas fixas da Hero Sheet usadas na folha da tela e no PDF. */
import { aoTrocarIdioma } from '@/lib/idioma';

const ATRIBUTOS_PT = [
    { key: 'FOR', label: 'Força (FOR)' },
    { key: 'AGI', label: 'Agilidade (AGI)' },
    { key: 'RES', label: 'Resistência (RES)' },
    { key: 'MND', label: 'Mente (MND)' },
    { key: 'SPI', label: 'Espírito (SPI)' },
    { key: 'PRE', label: 'Precisão (PRE)' }
];

const CONDICOES_PT = [
    { id: 'tired', titulo: 'CANSADO (TIRED)', efeito: 'Custos de Poder de Energia +2' },
    { id: 'wounded', titulo: 'FERIDO (WOUNDED)', efeito: 'Desvantagem em Testes Físicos' },
    { id: 'defeated', titulo: 'DERROTADO (DEFEATED)', efeito: 'Incapacitado e Incapaz de Agir' }
];

const SKILLS_PT = [
    { id: 'tecnologia-alienigena', label: 'Tecnologia Alienígena' },
    { id: 'tech', label: 'Tech (Eletrônica)' },
    { id: 'pilotagem', label: 'Pilotagem' },
    { id: 'xenobiologia', label: 'Xenobiologia' },
    { id: 'sobrevivencia', label: 'Sobrevivência' },
    { id: 'subterfugio', label: 'Subterfúgio' },
    { id: 'acrobacias', label: 'Acrobacias' },
    { id: 'investigacao', label: 'Investigação' },
    { id: 'historia-galactica', label: 'História Galáctica' },
    { id: 'astronavegacao', label: 'Astronavegação' },
    { id: 'primeiros-socorros', label: 'Primeiros Socorros' },
    { id: 'xenodiplomacia', label: 'Xenodiplomacia' }
];

const ATRIBUTOS_EN = [
    { key: 'FOR', label: 'Force (FOR)' },
    { key: 'AGI', label: 'Agility (AGI)' },
    { key: 'RES', label: 'Resistance (RES)' },
    { key: 'MND', label: 'Mind (MND)' },
    { key: 'SPI', label: 'Spirit (SPI)' },
    { key: 'PRE', label: 'Precision (PRE)' }
];
const CONDICOES_EN = [
    { id: 'tired', titulo: 'TIRED', efeito: 'Energy power costs +2' },
    { id: 'wounded', titulo: 'WOUNDED', efeito: 'Disadvantage on physical Tests' },
    { id: 'defeated', titulo: 'DEFEATED', efeito: 'Incapacitated and unable to act' }
];
const NOMES_SKILLS_EN = {
    'tecnologia-alienigena': 'Alien Tech',
    tech: 'Tech (Electronics)',
    pilotagem: 'Piloting',
    xenobiologia: 'Xenobiology',
    sobrevivencia: 'Survival',
    subterfugio: 'Subterfuge',
    acrobacias: 'Acrobatics',
    investigacao: 'Investigation',
    'historia-galactica': 'Galactic History',
    astronavegacao: 'Astro-Navigation',
    'primeiros-socorros': 'Emergency First Aid',
    xenodiplomacia: 'Xeno-Diplomacy'
};
const SKILLS_EN = SKILLS_PT.map(s => ({ ...s, label: NOMES_SKILLS_EN[s.id] }));

export let ATRIBUTOS_FICHA = ATRIBUTOS_PT;
export let CONDICOES_FICHA = CONDICOES_PT;
export let SKILLS_FICHA = SKILLS_PT;
aoTrocarIdioma(idioma => {
    const en = idioma === 'en';
    ATRIBUTOS_FICHA = en ? ATRIBUTOS_EN : ATRIBUTOS_PT;
    CONDICOES_FICHA = en ? CONDICOES_EN : CONDICOES_PT;
    SKILLS_FICHA = en ? SKILLS_EN : SKILLS_PT;
});

export const TOTAL_LINHAS_APTIDOES = 6;
export const TOTAL_SLOTS_TRACOS = 6;
export const TOTAL_LINHAS_HABILIDADES = 4;

export const REFERENCIA_TIERS = [
    ['D (Rookie)', '30', '10', '12', '+0', '1d6', 'Grade 1'],
    ['C (Local)', '50', '15', '14', '+1', '1d6', 'Grade 2'],
    ['B (Veteran)', '100', '20', '18', '+2', '1d8', 'Grade 3'],
    ['A (Elite)', '150', '30', '22', '+3', '1d8', 'Grade 4'],
    ['S (Cosmic)', '250', '45', '25', '+5', '1d12', 'Grade 5']
];
