/* Os 4 módulos do Criar Ficha, na ordem do fluxo. */
export const MODULOS = [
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

export const obterModulo = id => MODULOS.find(m => m.id === id);
