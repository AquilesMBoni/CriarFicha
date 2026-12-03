/* =========================================================
   CÁLCULOS DA FICHA — fonte única de verdade para PAX,
   atributos e valores derivados (regras do QuickStart:
   atributos começam em 0, sem base racial).
   Usado por todos os módulos do Criar Ficha e pela ficha final.
========================================================= */
import { ATRIBUTOS } from '@/data/atributos';
import { obterInfoTier } from '@/data/tiers';
import { obterPlaneta } from '@/data/planetas';
import { obterBiologia } from '@/data/especies';
import { ARQUETIPOS, obterArquetipo } from '@/data/arquetipos';
import { APTIDOES } from '@/data/aptidoes';
import { CONHECIMENTOS } from '@/data/conhecimentos';
import { TRACOS } from '@/data/tracos';
import { EQUIPAMENTOS } from '@/data/equipamentos';
import { textoCorrido } from '@/lib/texto';
import { tr } from '@/lib/idioma';

export const CUSTO_ATRIBUTO = 3;
export const CUSTO_ENERGIA = 2;
export const HABILIDADES_POR_ARQUETIPO = 2;

/* Bônus gratuitos de regra (QuickStart) */
export const CONHECIMENTO_TECNOCEREBRO = 'tech';

export function rascunhoInicial() {
    const zerados = Object.fromEntries(ATRIBUTOS.map(a => [a.id, 0]));
    return {
        tier: null,
        origem: {
            planetaId: null,
            arquetipoId: ARQUETIPOS[0].id,
            habilidadesArquetipo: [],
            atributosPax: { ...zerados },
            energiaPax: 0,
            aptidoes: [],
            caminhoId: null,
            confirmada: false
        },
        conhecimentos: [],
        tracos: [],
        equipamentos: [],
        detalhes: {
            heroName: '',
            player: '',
            bordao: '',
            organizacao: '',
            motivacao: '',
            relacionamentos: '',
            armaPrimaria: '',
            armadura: '',
            gadgets: '',
            limitacaoTipo: '',
            limitacaoNome: '',
            limitacaoDesc: ''
        },
        visitados: []
    };
}

/** Aptidões que a espécie pode comprar: as dela + o Arsenal Omni-Tech (qualquer herói). */
export function aptidoesDaEspecie(planetaId) {
    const bio = obterBiologia(planetaId);
    const daEspecie = new Set(bio.aptidoes);
    return APTIDOES.filter(apt => apt.universal || daEspecie.has(apt.id)).map(apt => ({ ...apt, daEspecie: daEspecie.has(apt.id) }));
}

/** Traço disponível para a espécie escolhida? (Escala Minúscula é só para espécies pequenas) */
export function tracoPermitido(traco, planetaId) {
    return !traco.somenteEspecies || traco.somenteEspecies.includes(planetaId);
}

const somaCusto = (ids, lista) => ids.reduce((t, id) => t + (lista.find(i => i.id === id)?.custo || 0), 0);

/**
 * Itens que saem de graça pelas regras do QuickStart.
 * - Tecnocérebro: Conhecimento Tech (Tecnologia Alienígena).
 * - Fora da Lei: 1 item de Armas & Equipamentos (o mais caro escolhido).
 * - Humano (Versatilidade): 1 Conhecimento e 1 Traço Básico extras.
 */
export function calcularBonusGratis(r) {
    const arqId = r.origem.arquetipoId;
    const humano = r.origem.planetaId === 'terra';

    const conhecimentosGratis = new Set();
    if (arqId === 'o-tecnocerebro' && r.conhecimentos.includes(CONHECIMENTO_TECNOCEREBRO)) {
        conhecimentosGratis.add(CONHECIMENTO_TECNOCEREBRO);
    }
    if (humano) {
        const pago = r.conhecimentos.find(id => !conhecimentosGratis.has(id));
        if (pago) conhecimentosGratis.add(pago);
    }

    const tracosGratis = new Set();
    if (humano) {
        const basico = r.tracos.find(id => TRACOS.find(t => t.id === id)?.custo === 2);
        if (basico) tracosGratis.add(basico);
    }

    const equipamentosGratis = new Set();
    if (arqId === 'o-fora-da-lei') {
        const maisCaro = [...r.equipamentos]
            .map(id => EQUIPAMENTOS.find(e => e.id === id))
            .filter(e => e && e.custo > 0)
            .sort((a, b) => b.custo - a.custo)[0];
        if (maisCaro) equipamentosGratis.add(maisCaro.id);
    }

    const avisos = [];
    if (arqId === 'o-tecnocerebro') avisos.push({ modulo: 'conhecimento', texto: tr('Tecnocérebro: o Conhecimento Tech já vem marcado e sai de graça.', 'Techno-Brain: the Tech Skill comes pre-selected and free.') });
    if (humano) avisos.push({ modulo: 'conhecimento', texto: tr('Humano (Versatilidade): 1 Conhecimento e 1 Traço Básico extras sem custo.', 'Human (Versatility): one bonus Skill and one bonus Basic Trait for free.') });
    if (arqId === 'o-fora-da-lei') avisos.push({ modulo: 'detalhes', texto: tr('Fora da Lei: 1 item de Armas & Equipamentos sai de graça (o mais caro escolhido).', 'Outlaw: one item from Weapons and Gear is free (the most expensive one picked).') });

    return { conhecimentosGratis, tracosGratis, equipamentosGratis, avisos };
}

export function calcularResumo(r) {
    const tier = obterInfoTier(r.tier);
    const planeta = obterPlaneta(r.origem.planetaId);
    const bio = obterBiologia(r.origem.planetaId);
    const arquetipo = obterArquetipo(r.origem.arquetipoId) || ARQUETIPOS[0];
    const aptidoesValidas = aptidoesDaEspecie(r.origem.planetaId);
    const idsAptidoes = r.origem.aptidoes.filter(id => aptidoesValidas.some(a => a.id === id));
    const bonus = calcularBonusGratis(r);

    /* Bônus passivos das aptidões compradas (ex.: Cérebro Maior +3 MND) */
    const aptidoesCompradas = idsAptidoes.map(id => aptidoesValidas.find(a => a.id === id)).filter(Boolean);
    const bonusApt = { atributos: {}, iniciativa: 0, esquiva: 0, rd: 0 };
    aptidoesCompradas.forEach(a => {
        Object.entries(a.bonus.atributos || {}).forEach(([k, v]) => (bonusApt.atributos[k] = (bonusApt.atributos[k] || 0) + v));
        bonusApt.iniciativa += a.bonus.iniciativa || 0;
        bonusApt.esquiva += a.bonus.esquiva || 0;
        bonusApt.rd += a.bonus.rd || 0;
    });

    /* Atributos começam em 0; o limite do Tier vale para o comprado (sem bônus de aptidões) */
    const atributosComprados = {};
    const totaisAtributos = {};
    ATRIBUTOS.forEach(atr => {
        atributosComprados[atr.id] = r.origem.atributosPax[atr.id] || 0;
        totaisAtributos[atr.id] = atributosComprados[atr.id] + (bonusApt.atributos[atr.id] || 0);
    });

    const tracosValidos = r.tracos.filter(id => tracoPermitido(TRACOS.find(t => t.id === id) || {}, r.origem.planetaId));

    const pax = {
        atributos: ATRIBUTOS.reduce((t, a) => t + atributosComprados[a.id] * CUSTO_ATRIBUTO, 0),
        energia: (r.origem.energiaPax || 0) * CUSTO_ENERGIA,
        aptidoes: aptidoesCompradas.reduce((t, a) => t + a.custoPax, 0),
        conhecimentos: somaCusto(r.conhecimentos.filter(id => !bonus.conhecimentosGratis.has(id)), CONHECIMENTOS),
        tracos: somaCusto(tracosValidos.filter(id => !bonus.tracosGratis.has(id)), TRACOS),
        equipamentos: somaCusto(r.equipamentos.filter(id => !bonus.equipamentosGratis.has(id)), EQUIPAMENTOS)
    };
    const paxGasto = Object.values(pax).reduce((a, b) => a + b, 0);
    const paxDisponivel = tier.paxTotal - paxGasto;

    /* Valores derivados — QuickStart, "Build Checklist" e "Reaction Actions" */
    const temTraco = id => tracosValidos.includes(id);
    const energiaMax = tier.energiaBase + (r.origem.energiaPax || 0) + (temTraco('reckless-youth') ? 1 : 0);
    const defesaPassiva = tier.defesaBase + (temTraco('tiny-scale') ? 1 : 0);
    const iniciativa =
        (arquetipo.id === 'o-tecnocerebro' ? 10 + totaisAtributos.AGI - totaisAtributos.MND : 10 + totaisAtributos.AGI) + bonusApt.iniciativa;
    /* Nenhum Ponto de Herói inicial, salvo habilidade ou Traço */
    const pontosHeroi = (temTraco('heroic-bloodline') ? 1 : 0) + (arquetipo.id === 'o-prodigio' ? 1 : 0);

    const caminho = bio.caminhosEvolutivos.find(c => c.id === r.origem.caminhoId) || null;

    /* Situação de cada módulo — alimenta o hub, o stepper e a checklist final */
    const status = {
        tier: Boolean(r.tier),
        origem: Boolean(planeta && r.origem.confirmada),
        conhecimento: r.conhecimentos.length > 0 || r.tracos.length > 0,
        detalhes: Boolean(r.detalhes.heroName.trim())
    };

    const pendencias = [];
    if (!r.tier) pendencias.push({ modulo: 'tier', texto: tr('Escolha um Tier (D ou C).', 'Choose a Tier (D or C).') });
    if (!planeta) pendencias.push({ modulo: 'origem', texto: tr('Escolha um planeta natal e a espécie.', 'Choose a home planet and species.') });
    else if (!r.origem.confirmada) pendencias.push({ modulo: 'origem', id: 'confirmar', texto: tr('Confirme a origem e o arquétipo na ficha.', 'Confirm your origin and archetype on the sheet.') });
    if (r.origem.habilidadesArquetipo.length < HABILIDADES_POR_ARQUETIPO) {
        pendencias.push({ modulo: 'origem', texto: tr(`Escolha ${HABILIDADES_POR_ARQUETIPO} habilidades de arquétipo (${r.origem.habilidadesArquetipo.length}/${HABILIDADES_POR_ARQUETIPO}).`, `Choose ${HABILIDADES_POR_ARQUETIPO} archetype abilities (${r.origem.habilidadesArquetipo.length}/${HABILIDADES_POR_ARQUETIPO}).`) });
    }
    if (planeta && !caminho) pendencias.push({ modulo: 'origem', texto: tr('Escolha 1 Caminho Evolutivo.', 'Choose 1 Evolutionary Path.') });
    if (!r.detalhes.heroName.trim()) pendencias.push({ modulo: 'detalhes', bloqueia: true, texto: tr('Dê um nome ao herói.', 'Give your hero a name.') });
    if (paxDisponivel < 0) pendencias.push({ modulo: 'conhecimento', bloqueia: true, texto: tr(`Você passou do orçamento em ${-paxDisponivel} PAX.`, `You're over budget by ${-paxDisponivel} PAX.`) });

    return {
        tier,
        planeta,
        bio,
        arquetipo,
        caminho,
        aptidoesValidas,
        idsAptidoes,
        bonus,
        atributosComprados,
        totaisAtributos,
        bonusApt,
        tracosValidos,
        pax,
        paxGasto,
        paxDisponivel,
        energiaMax,
        defesaPassiva,
        bloqueioAtivo: defesaPassiva + totaisAtributos.RES,
        esquivaAtiva: defesaPassiva + totaisAtributos.AGI + bonusApt.esquiva,
        reducaoDano: bonusApt.rd,
        iniciativa,
        pontosHeroi,
        status,
        pendencias
    };
}

/** Converte o rascunho no formato do Hero Record (mesmo esquema das fichas prontas). */
export function montarFichaFinal(r, resumo = calcularResumo(r)) {
    const { planeta, bio, arquetipo, caminho, tier } = resumo;
    const d = r.detalhes;

    const tracos = resumo.tracosValidos
        .map(id => TRACOS.find(t => t.id === id))
        .filter(Boolean)
        .map(t => ({
            id: t.id,
            nome: t.nome === t.nomeEn ? t.nome : `${t.nome} (${t.nomeEn})`,
            tierTraco: t.tierTraco,
            custo: resumo.bonus.tracosGratis.has(t.id) ? 0 : t.custo
        }));

    const equipamentos = r.equipamentos.map(id => EQUIPAMENTOS.find(e => e.id === id)).filter(Boolean);
    const rotuloEquip = e => `${e.nome} (${resumo.bonus.equipamentosGratis.has(e.id) ? tr('grátis', 'free') : `${e.custo} PAX`})`;
    const juntar = (texto, slot) => [texto.trim(), ...equipamentos.filter(e => (e.slotFicha || 'gadgets') === slot).map(rotuloEquip)]
        .filter(Boolean)
        .join(' | ');

    const habilidades = arquetipo.habilidades
        .filter(h => r.origem.habilidadesArquetipo.includes(h.chave))
        .map(h => `${h.textoCompleto}: ${textoCorrido(h.descricao)}`);

    const complicacoes = bio.complicacoes.map(c => `${c.titulo}: ${textoCorrido(c.descricao)}`);
    if (d.limitacaoNome.trim()) complicacoes.push(`${d.limitacaoNome.trim()}${d.limitacaoDesc.trim() ? ` — ${d.limitacaoDesc.trim()}` : ''}`);

    const motivacao = [d.motivacao.trim(), d.bordao.trim() ? `${tr('Bordão', 'Catchphrase')}: "${d.bordao.trim()}"` : ''].filter(Boolean).join(' • ');

    return {
        id: `ficha_${Date.now()}`,
        criadaEm: new Date().toLocaleTimeString(tr('pt-BR', 'en-US'), { hour: '2-digit', minute: '2-digit' }),
        heroName: d.heroName.trim(),
        player: d.player.trim(),
        especie: planeta?.especie || '',
        planetaNatal: planeta?.planeta || '',
        planetaId: planeta?.id || null,
        tier: tier.id,
        paxTotal: tier.paxTotal,
        paxGasto: resumo.paxGasto,
        paxDisponivel: resumo.paxDisponivel,
        atributos: { ...resumo.totaisAtributos },
        energiaMax: resumo.energiaMax,
        energiaAtual: resumo.energiaMax,
        defesaPassiva: resumo.defesaPassiva,
        bloqueioAtivo: resumo.bloqueioAtivo,
        esquivaAtiva: resumo.esquivaAtiva,
        iniciativa: resumo.iniciativa,
        bonusAtaque: tier.bonusAtaque,
        dadoDano: tier.dadoDano,
        reducaoDano: resumo.reducaoDano,
        pontosAcao: tr('3/Turno', '3/Turn'),
        condicoes: { tired: false, wounded: false, defeated: false },
        statusTracking: '',
        pontosHeroi: resumo.pontosHeroi,
        percepcaoUnica: planeta ? `${bio.percepcaoUnica.titulo}: ${textoCorrido(bio.percepcaoUnica.descricao)}` : '',
        complicacaoEspecie: complicacoes.join(' / '),
        caminhoEvolutivo: caminho ? `${caminho.titulo} — ${textoCorrido(caminho.beneficio).replace(/^(BENEFÍCIO|BENEFIT):\s*/, '')}` : '',
        arquetipo: {
            nome: arquetipo.label,
            falha: arquetipo.falha,
            bonus: arquetipo.bonus,
            habilidades
        },
        conhecimentosIds: [...r.conhecimentos],
        tracos,
        /* Compradas (Grau 1) + as da espécie só com Usos Criativos (Grau 0), como nas fichas do livro */
        aptidoesEvolutivas: [
            ...resumo.idsAptidoes
                .map(id => resumo.aptidoesValidas.find(a => a.id === id))
                .filter(Boolean)
                .map(a => ({ nome: a.titulo, grau: tr('Grau 1', 'Grade 1'), pax: a.custoPax, notas: a.resumo })),
            ...resumo.aptidoesValidas
                .filter(a => a.daEspecie && !resumo.idsAptidoes.includes(a.id))
                .map(a => ({ nome: a.titulo, grau: tr('Grau 0', 'Grade 0'), pax: 0, notas: tr('Só Usos Criativos (grátis pela espécie)', 'Creative Uses only (free from species)') })),
            ...(bio.versatilidade ? [{ nome: tr('Versatilidade', 'Versatility'), grau: tr('Humano', 'Human'), pax: 0, notas: tr('1 Conhecimento e 1 Traço Básico extras', 'One bonus Skill and one bonus Basic Trait') }] : [])
        ],
        armaPrimaria: juntar(d.armaPrimaria, 'armaPrimaria'),
        armadura: juntar(d.armadura, 'armadura'),
        gadgets: juntar(d.gadgets, 'gadgets'),
        organizacao: d.organizacao.trim(),
        motivacao,
        relacionamentosChave: d.relacionamentos.trim()
    };
}
