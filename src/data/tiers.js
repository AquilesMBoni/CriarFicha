/* =========================================================
   TIERS (MÓDULO 01) — valores do QuickStart e da Hero Sheet.
   Apenas D e C são jogáveis agora; B, A e S mostram os valores
   de referência da Hero Sheet como "em breve".
========================================================= */

export const DADOS_TIERS = {
    E: {
        id: 'E',
        titulo: 'Tier E',
        subtitulo: 'AMEAÇAS // QUICKSTART',
        cor: '#94a3b8',
        disponivel: false,
        descricao: 'No QuickStart oficial, o Tier E é reservado exclusivamente para ameaças básicas (Minions), que possuem 1 Ação por turno, Dado de Tier 1d6 e nenhuma Caixa de Condição.\n\nRegras para personagens jogadores neste nível aguardam o Core Rulebook.'
    },
    D: {
        id: 'D',
        titulo: 'Tier D – Ano Um',
        subtitulo: 'OFICIAL // CRIAÇÃO INICIAL',
        cor: '#b9ff35',
        disponivel: true,
        descricao: 'Todo novo Herói do QuickStart começa no Tier D com 30 PAX.\n\nAtributos começam em 0 (+1 custa 3 PAX, máximo +3 sem contar bônus de Aptidões), +1 de Energia custa 2 PAX, Aptidões Evolutivas de Grau 1 custam o valor listado, Conhecimentos 4 PAX, Traços 2 ou 4 PAX e equipamentos o custo listado. O Distintivo de Encanador é de graça.',
        stats: {
            pax: 30,
            energia: 10,
            defesa: 12,
            bonusAtaque: '+0',
            dadoTier: '1d6',
            tierBonus: '+1',
            limiteAtributo: '+3',
            limiteAptidao: 'Grau 1',
            omniDie: '1d10',
            condicoes: 3
        },
        regrasExtras: [
            'Energia 10 + a comprada • Defesa 12 • Iniciativa 10 + Agilidade • Bônus de Ataque +0 • Dado de Tier 1d6',
            'Escolha 2 de 4 Habilidades de Arquétipo; os Usos Criativos (Grau 0) das aptidões da espécie são grátis',
            '1 Omni Die (d10) por Episódio • 3 Caixas de Condição (Cansado, Ferido, Derrotado) • Pontos de Herói: nenhum, salvo habilidade ou Traço'
        ]
    },
    C: {
        id: 'C',
        titulo: 'Tier C – Herói Local',
        subtitulo: 'OFICIAL // AVANÇO (50 PAX)',
        cor: '#38bdf8',
        disponivel: true,
        descricao: 'O QuickStart só traz regras completas para o Tier D; os valores do Tier C vêm da tabela de progressão da Hero Sheet: 50 PAX totais, Energia base 15, Defesa base 14, Bônus de Ataque +1 e Aptidões até o Grau 2 (as habilidades de Grau 2 chegam com o Core Rulebook).',
        stats: {
            pax: 50,
            energia: 15,
            defesa: 14,
            bonusAtaque: '+1',
            dadoTier: '1d6',
            tierBonus: '+2',
            limiteAtributo: '+3',
            limiteAptidao: 'Grau 2',
            omniDie: '1d10',
            condicoes: 3
        },
        regrasExtras: [
            'Valores da tabela de progressão da Hero Sheet (não detalhados no QuickStart)',
            'Bônus de Tier +2 ("considere +1 no Tier D, +2 no Tier C" — QuickStart)',
            'Aptidões de Grau 2 e o limite de atributos do Tier C serão definidos no Core Rulebook'
        ]
    },
    B: {
        id: 'B',
        titulo: 'Tier B',
        subtitulo: 'EM BREVE // CORE RULEBOOK',
        cor: '#c084fc',
        disponivel: false,
        descricao: 'Escala intermediária avançada do Core Rulebook, concedendo Tier Bonus +3 e acesso a Aptidões Evolutivas de Grau 3. Os parâmetros completos serão adicionados com o livro básico.'
    },
    A: {
        id: 'A',
        titulo: 'Tier A',
        subtitulo: 'EM BREVE // CORE RULEBOOK',
        cor: '#fbbf24',
        disponivel: false,
        descricao: 'Escala de alto nível do Core Rulebook, concedendo Tier Bonus +4 e acesso a Aptidões Evolutivas de Grau 4. Os parâmetros completos serão adicionados com o livro básico.'
    },
    S: {
        id: 'S',
        titulo: 'Tier S',
        subtitulo: 'EM BREVE // CORE RULEBOOK',
        cor: '#ff4d4d',
        disponivel: false,
        descricao: 'O ápice cósmico do universo de Ben 10 (Cosmic Legends no Core Rulebook), concedendo Tier Bonus +5 e acesso a Aptidões Evolutivas de Grau 5. Os parâmetros completos serão adicionados em breve.'
    }
};

/* Tabela de progressão da Hero Sheet (GM Tool). */
export const TABELA_TIERS = {
    D: { label: 'D (Recruta)', rotulo: 'D (Rookie)', paxTotal: 30, energiaBase: 10, defesaBase: 12, bonusAtaque: '+0', dadoDano: '1d6', grauMax: 1 },
    C: { label: 'C (Local)', rotulo: 'C (Local)', paxTotal: 50, energiaBase: 15, defesaBase: 14, bonusAtaque: '+1', dadoDano: '1d6', grauMax: 2 },
    B: { label: 'B (Veterano)', rotulo: 'B (Veteran)', paxTotal: 100, energiaBase: 20, defesaBase: 18, bonusAtaque: '+2', dadoDano: '1d8', grauMax: 3 },
    A: { label: 'A (Elite)', rotulo: 'A (Elite)', paxTotal: 150, energiaBase: 30, defesaBase: 22, bonusAtaque: '+3', dadoDano: '1d8', grauMax: 4 },
    S: { label: 'S (Cósmico)', rotulo: 'S (Cosmic)', paxTotal: 250, energiaBase: 45, defesaBase: 25, bonusAtaque: '+5', dadoDano: '1d12', grauMax: 5 }
};

export const TIERS_ORDEM = ['D', 'C', 'B', 'A', 'S'];

/* Ordem visual da linha do tempo (esquerda: E, C, A • direita: D, B, S). */
export const TIERS_TIMELINE = ['E', 'D', 'C', 'B', 'A', 'S'];

/**
 * Parâmetros numéricos do Tier ativo, já prontos para os cálculos.
 * Sem Tier escolhido, usa o Tier D como referência (o padrão do QuickStart).
 */
export function obterInfoTier(tierId) {
    const dados = DADOS_TIERS[tierId];
    const id = dados?.disponivel ? tierId : 'D';
    const ref = TABELA_TIERS[id];
    const stats = DADOS_TIERS[id].stats;

    return {
        id,
        escolhido: Boolean(dados?.disponivel),
        nome: DADOS_TIERS[id].titulo,
        paxTotal: ref.paxTotal,
        energiaBase: ref.energiaBase,
        defesaBase: ref.defesaBase,
        bonusAtaque: ref.bonusAtaque,
        dadoDano: ref.dadoDano,
        grauMax: ref.grauMax,
        limiteAtributo: parseInt(stats.limiteAtributo, 10) || 3,
        tierBonus: parseInt(stats.tierBonus, 10) || 1
    };
}
