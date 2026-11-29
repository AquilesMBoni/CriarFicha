/* Tabelas fixas da Hero Sheet usadas na folha da tela e no PDF. */
export const ATRIBUTOS_FICHA = [
    { key: 'FOR', label: 'Força (FOR)' },
    { key: 'AGI', label: 'Agilidade (AGI)' },
    { key: 'RES', label: 'Resistência (RES)' },
    { key: 'MND', label: 'Mente (MND)' },
    { key: 'SPI', label: 'Espírito (SPI)' },
    { key: 'PRE', label: 'Precisão (PRE)' }
];

export const CONDICOES_FICHA = [
    { id: 'tired', titulo: 'CANSADO (TIRED)', efeito: 'Custos de Poder de Energia +2' },
    { id: 'wounded', titulo: 'FERIDO (WOUNDED)', efeito: 'Desvantagem em Testes Físicos' },
    { id: 'defeated', titulo: 'DERROTADO (DEFEATED)', efeito: 'Incapacitado e Incapaz de Agir' }
];

export const SKILLS_FICHA = [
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
