/* =========================================================
   HERÓIS PRONTOS DO QUICKSTART (p. 8–13)
   Usados no botão "Carregar exemplo" da página Fichas.
   Todos Tier D, 30 PAX gastos.
========================================================= */
import { APTIDOES } from './aptidoes';

const base = {
    origemLivro: true,
    player: 'Herói pronto (QuickStart)',
    tier: 'D',
    paxTotal: 30,
    paxGasto: 30,
    paxDisponivel: 0,
    defesaPassiva: 12,
    bonusAtaque: '+0',
    dadoDano: '1d6',
    reducaoDano: 0,
    pontosAcao: '3/Turno',
    condicoes: { tired: false, wounded: false, defeated: false },
    statusTracking: '',
    organizacao: 'Encanadores — esquadrão do QuickStart'
};

/* Aptidão comprada (Grau 1) ou só com Usos Criativos (Grau 0) */
const apt = (id, comprada = true) => {
    const a = APTIDOES.find(x => x.id === id);
    return comprada
        ? { nome: a.titulo, grau: 'Grau 1', pax: a.custoPax, notas: a.resumo }
        : { nome: a.titulo, grau: 'Grau 0', pax: 0, notas: 'Só Usos Criativos (grátis pela espécie)' };
};

export const FICHAS_PRONTAS = [
    {
        ...base,
        id: 'pregen_skip',
        heroName: 'Zyp "Skip" Fexx',
        especie: 'Kinecelerano (Kineceleran)',
        planetaNatal: 'Kinet',
        atributos: { FOR: 0, AGI: 3, RES: 0, MND: 1, SPI: 0, PRE: 1 },
        energiaMax: 11,
        energiaAtual: 11,
        bloqueioAtivo: 12,
        esquivaAtiva: 17,
        iniciativa: 21,
        pontosHeroi: 1,
        percepcaoUnica: 'Tudo É Tão Lento',
        complicacaoEspecie: 'Sensibilidade ao Frio',
        caminhoEvolutivo: 'Deslizador de Superfície (Surface Skimmer)',
        arquetipo: {
            nome: 'O Prodígio (The Prodigy)',
            falha: 'Arriscado e Confiante Demais',
            bonus: '+1 Ponto de Herói no início de cada Episódio',
            habilidades: ['Virando Herói! (Ação Livre, sem Energia)', 'Pra Que Serve Esse Botão?! (Ação Livre, 2 Energia)']
        },
        conhecimentosIds: ['acrobacias'],
        tracos: [],
        aptidoesEvolutivas: [apt('agilidade-aprimorada'), apt('aceleracao-sem-atrito'), apt('durabilidade-aprimorada', false)],
        armaPrimaria: 'Blaster (1 PAX) — 1d20 + 2; 1d6 Energia • Golpe desarmado 1d20 + 1; 1d6 Físico',
        armadura: '',
        gadgets: 'Distintivo de Encanador',
        motivacao: '"Erre rápido. Aprenda mais rápido. Continue andando!"',
        relacionamentosChave: 'Dr. Tikk "Tick" Voll (parceiro de esquadrão)'
    },
    {
        ...base,
        id: 'pregen_tikk',
        heroName: 'Dr. Tikk "Tick" Voll',
        especie: 'Galvaniano (Galvan)',
        planetaNatal: 'Galvan Prime',
        atributos: { FOR: 0, AGI: 0, RES: 0, MND: 6, SPI: 0, PRE: 1 },
        energiaMax: 10,
        energiaAtual: 10,
        bloqueioAtivo: 12,
        esquivaAtiva: 12,
        iniciativa: 9,
        pontosHeroi: 0,
        percepcaoUnica: 'Microdiagnóstico',
        complicacaoEspecie: 'Fragilidade Física',
        caminhoEvolutivo: 'Mestre Arquiteto (Master Architect)',
        arquetipo: {
            nome: 'O Tecnocérebro (The Techno-Brain)',
            falha: 'Pensar Demais (Iniciativa = 10 + AGI − MND)',
            bonus: 'Conhecimento Tech de graça',
            habilidades: ['Já Tentou Desligar e Ligar de Novo? (1 Ação, 2 Energia)', 'Invenção Improvisada (1 Ação, 1 Energia)']
        },
        conhecimentosIds: ['tecnologia-alienigena', 'tech'],
        tracos: [{ id: 'alien-utility-bag', nome: 'Bolsa de Utilidades Alienígena (Alien Utility Bag)', tierTraco: 'Intermediário', custo: 4 }],
        aptidoesEvolutivas: [apt('sentidos-aprimorados'), apt('hiper-cognicao')],
        armaPrimaria: 'Blaster (1 PAX) — 1d20 + 2; com Mira Preditiva 1d20 + 7; 1d6 Energia',
        armadura: '',
        gadgets: 'Holovisor (1 PAX, 3 cargas) | Distintivo de Encanador',
        motivacao: '"Não existe ideia ruim. Só hipótese insuficiente."',
        relacionamentosChave: 'Zyp "Skip" Fexx (parceiro de esquadrão)'
    },
    {
        ...base,
        id: 'pregen_braxxa',
        heroName: 'Braxxa "Brax" Korr',
        especie: 'Tetramando (Tetramand)',
        planetaNatal: 'Khoros',
        atributos: { FOR: 3, AGI: 0, RES: 2, MND: 1, SPI: 0, PRE: 0 },
        energiaMax: 10,
        energiaAtual: 10,
        bloqueioAtivo: 14,
        esquivaAtiva: 12,
        iniciativa: 10,
        pontosHeroi: 0,
        percepcaoUnica: 'Pegada Quádrupla',
        complicacaoEspecie: 'Orgulho Dominante',
        caminhoEvolutivo: 'Gladiador de Quatro Braços (Four-Armed Gladiator)',
        arquetipo: {
            nome: 'O Brigão (The Brawler)',
            falha: 'Pavio Curto',
            bonus: '+2 de dano físico em todos os ataques corpo a corpo',
            habilidades: ['Agarrão Esmagador (1 Ação, 2 Energia)', '"Hora de Socar!" (1 Ação, 1 Energia)']
        },
        conhecimentosIds: [],
        tracos: [{ id: 'catchphrase', nome: 'Bordão (Catchphrase): "Vem, morte, traz toda a tua arte! Tenho quatro punhos e um coração que não parte."', tierTraco: 'Intermediário', custo: 4 }],
        aptidoesEvolutivas: [apt('hiper-musculatura'), apt('musculatura-polimembros'), apt('durabilidade-aprimorada', false), apt('salto-aprimorado', false)],
        armaPrimaria: 'Golpe de Quatro Punhos — 1d20 + 3; 1d6 + 5 Físico (FOR 3, Brigão 2)',
        armadura: '',
        gadgets: 'Distintivo de Encanador',
        motivacao: '"Você entende a violência que é preciso para ser tão gentil?"',
        relacionamentosChave: 'O esquadrão do QuickStart'
    },
    {
        ...base,
        id: 'pregen_ves',
        heroName: 'Vesphr "Ves" Rymgraev',
        especie: 'Necrofrigiano (Necrofriggian)',
        planetaNatal: 'Kylmyys',
        atributos: { FOR: 0, AGI: 0, RES: 0, MND: 0, SPI: 2, PRE: 0 },
        energiaMax: 10,
        energiaAtual: 10,
        bloqueioAtivo: 12,
        esquivaAtiva: 12,
        iniciativa: 10,
        pontosHeroi: 0,
        percepcaoUnica: 'Visão Térmica',
        complicacaoEspecie: 'Vulnerabilidade a Calor e Fogo Solar',
        caminhoEvolutivo: 'Fantasma Gélido (Frostbite Phantom)',
        arquetipo: {
            nome: 'O Fora da Lei (The Outlaw)',
            falha: 'Má Reputação',
            bonus: '1 item de Armas & Equipamentos grátis (Máscara de Identidade)',
            habilidades: ['Escapar das Algemas dos Encanadores (1 Ação, 2 Energia)', 'Conexões na Cidade de Baixo (1 Ação, sem Energia)']
        },
        conhecimentosIds: ['subterfugio', 'xenodiplomacia'],
        tracos: [],
        aptidoesEvolutivas: [apt('criocinese'), apt('voo'), apt('intangibilidade-molecular'), apt('manipulacao-de-densidade', false)],
        armaPrimaria: 'Fluxo Gélido — 1d20 + 2 (SPI); 1d6 + 2 Elemental • Golpe desarmado 1d20 + 0; 1d6 Físico',
        armadura: '',
        gadgets: 'Holovisor (1 PAX, 3 cargas) | Máscara de Identidade (grátis — Fora da Lei, 3 cargas)',
        motivacao: '"Uma morte gloriosa? Que encanto. Fica melhor na lápide que \'sobrevivência indigna\'."',
        relacionamentosChave: 'Velhos sócios, dívidas não pagas e ofertas irresistíveis'
    },
    {
        ...base,
        id: 'pregen_jax',
        heroName: 'Jax "Patch" Mercer',
        especie: 'Humano (Human)',
        planetaNatal: 'Terra',
        atributos: { FOR: 0, AGI: 1, RES: 0, MND: 1, SPI: 1, PRE: 1 },
        energiaMax: 11,
        energiaAtual: 11,
        bloqueioAtivo: 12,
        esquivaAtiva: 13,
        iniciativa: 11,
        pontosHeroi: 0,
        percepcaoUnica: '"Alguém Mais Acha Isso Estranho?"',
        complicacaoEspecie: 'Vulnerabilidade Não Aprimorada',
        caminhoEvolutivo: 'Adaptador Universal (Universal Adaptor)',
        arquetipo: {
            nome: 'O Protetor (The Protector)',
            falha: 'Código de Proteção',
            bonus: 'Vantagem em Testes nas Cenas de Resgate',
            habilidades: ['Tô Contigo! (1 Ação, 3 Energia)', '"Vai Ter Que Passar Por Mim!" (Reação, 2 Energia)']
        },
        conhecimentosIds: ['primeiros-socorros', 'pilotagem', 'xenodiplomacia'],
        tracos: [{ id: 'brave', nome: 'Corajoso (Brave) — Versatilidade', tierTraco: 'Básico', custo: 0 }],
        aptidoesEvolutivas: [apt('arsenal-omni-tech-universal'), { nome: 'Versatilidade', grau: 'Humano', pax: 0, notas: '1 Conhecimento e 1 Traço Básico extras' }],
        armaPrimaria: 'Blaster (1 PAX) — 1d20 + 2; 1d6 Energia • Lâmina de Energia (Proto-Tool) 1d20 + 1; 1d6 Energia',
        armadura: '',
        gadgets: 'Algemas de Energia (1 PAX, 3 cargas) | Distintivo de Encanador',
        motivacao: '"Relaxa. Eu cuido disso. Tá, quem tem um extintor?"',
        relacionamentosChave: 'O esquadrão do QuickStart'
    }
];
