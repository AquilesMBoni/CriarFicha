/* =========================================================
   APTIDÕES EVOLUTIVAS — QuickStart, p. 56–68
   Usos Criativos (Grau 0): grátis para as aptidões da sua espécie.
   Grau 1: custa o PAX indicado; cada habilidade ativada custa
   Energia igual ao Grau (1 no Tier D).
   bonus: efeitos passivos que entram nos números da ficha.
========================================================= */

import { aoTrocarIdioma } from '@/lib/idioma';
import { APTIDOES_EN } from './aptidoesEn';

/* a = ativação da habilidade; Energia = Grau (1) quando não é Passiva */
const h = (nome, a, texto) => ({ nome, ativacao: a, texto });

function criarAptidao({ id, titulo, nomeEn, custoPax, universal = false, exclusiva, descricao, criativos, habilidades: habs, bonus = {} }, en = false) {
    const custo = `${custoPax} PAX`;
    const energia = en ? '1 Energy' : '1 Energia';
    const habilidades = habs.map(x => ({ ...x, meta: /Passiv/.test(x.ativacao) ? x.ativacao : `${x.ativacao}, ${energia}` }));
    return {
        id,
        titulo,
        nomeEn,
        custoPax,
        custo,
        universal,
        exclusiva,
        grau: 1,
        descricao,
        criativos,
        habilidadesDetalhadas: habilidades,
        /* versão em texto (tooltip, ficha e PDF) */
        habilidades: habilidades.map(x => `${x.nome} (${x.meta}): ${x.texto}`),
        resumo: habilidades.map(x => x.nome).join(' • '),
        bonus,
        tag: en
            ? universal ? `ANY SPECIES • GRADE 1 // ${custo}` : `GRADE 1 // ${custo} PER GRADE`
            : universal ? `QUALQUER ESPÉCIE • GRAU 1 // ${custo}` : `GRAU 1 // ${custo} POR GRAU`
    };
}

const DADOS_PT = [
    {
        id: 'regeneracao-celular',
        titulo: 'Regeneração Celular',
        nomeEn: 'Cellular Regeneration',
        custoPax: 5,
        descricao: 'Cure ferimentos, regenere membros e, em casos extremos, reconstrua o corpo inteiro.',
        criativos: ['Cure na hora cortes, arranhões e hematomas fora de combate (limpar Condições exige uma habilidade de Grau).', 'Recoloque articulações deslocadas sem dor.', 'Regenere unhas, espinhos vegetais ou lascas de cristal.'],
        habilidades: [
            h('Regeneração Básica', 'Passiva', 'No início do seu turno, recupere Energia igual ao seu Tier.'),
            h('Purificar', '2 Ações', 'Seu corpo expulsa o que o machuca. Remova um status negativo contínuo, como Sangrando, Cego, Queimando, Corroído ou Envenenado.')
        ]
    },
    {
        id: 'criocinese',
        titulo: 'Criocinese',
        nomeEn: 'Cryokinesis',
        custoPax: 5,
        descricao: 'Crie e controle gelo: rajadas congelantes, armas e ferramentas de gelo — e smoothies sempre geladinhos.',
        criativos: ['Gele bebidas ou pequenas poças na hora.', 'Ande sobre gelo ou lagos congelados sem Testes de equilíbrio.', 'Solte uma névoa gelada densa que bloqueia a visão e conta como cobertura parcial.'],
        habilidades: [
            h('Fluxo Gélido', '1 Ação', 'Ataque à distância contra um alvo Próximo, usando Precisão ou Espírito. No acerto, causa dano Elemental igual ao Dado de Tier + Espírito. Num Acerto Crítico, o alvo também fica Lento.'),
            h('Deslize Glacial', '1 Ação', 'Cubra o chão de gelo e deslize 2 categorias de alcance como Ação de Movimento. O gelo dura 1 rodada e é Terreno Difícil para todos os outros.'),
            h('Aparo Abaixo de Zero', 'Reação', 'Use como Bloqueio Ativo contra uma arma física: some sua Resistência à Defesa e congele a junta da arma — o próximo ataque do agressor sofre −2.')
        ]
    },
    {
        id: 'manipulacao-de-densidade',
        titulo: 'Manipulação de Densidade',
        nomeEn: 'Density Manipulation',
        custoPax: 6,
        descricao: 'Altere sua própria massa: fique levíssimo ou totalmente imóvel.',
        criativos: ['Ajuste a massa livremente em situações narrativas fora de combate.', 'Pise em assoalhos rangentes sem fazer barulho.', 'Fique firme contra ventos fortes.'],
        habilidades: [
            h('Golpe de Liga Comprimida', '1 Ação', 'Seu corpo fica superdenso por um instante: o próximo ataque desarmado (incluindo Armas Naturais) causa +1 Dado de Tier no acerto.'),
            h('Base Densa', 'Passiva', 'Em chão firme, ganhe Vantagem em todos os Testes para resistir a ser empurrado, arremessado ou derrubado (Caído).'),
            h('Pena sem Peso', 'Ação Livre', 'Até o fim do turno, sua massa quase zera: imune a dano de queda e, com um Teste Desafiador de Agilidade, 1 Ação de Movimento cobre 2 categorias de alcance. Mas você tem Desvantagem contra empurrões, quedas e ser arremessado.')
        ]
    },
    {
        id: 'duplicacao',
        titulo: 'Duplicação',
        nomeEn: 'Duplication',
        custoPax: 5,
        descricao: 'Crie cópias de si mesmo. E mais uma. E mais outra...',
        criativos: ['Forme uma corrente de baldes ou vasculhe vários cômodos ao mesmo tempo.', 'Segure várias portas de segurança ou elevadores abertas no mesmo corredor.'],
        habilidades: [
            h('Distração Coordenada', 'Ação Livre', '1x/turno, um clone acena, grita ou provoca: um aliado a alcance Adjacente ganha Vantagem no próximo Ataque.'),
            h('Divisão Mitótica', '1 Ação', 'Crie um clone a alcance Adjacente com seus atributos e Conhecimentos; ele age no seu turno com seus Pontos de Ação, mas some com qualquer dano direto. Até 2 clones neste Grau (o segundo custa outra Ação).'),
            h('Consciência Compartilhada', 'Passiva', 'Todos os clones compartilham visão e audição. Ganhe bônus na Defesa igual ao seu Tier contra inimigos que dividem a Zona com algum clone.')
        ]
    },
    {
        id: 'rajada-de-energia',
        titulo: 'Rajada de Energia',
        nomeEn: 'Energy Blast',
        custoPax: 4,
        descricao: 'Dispare feixes de energia pura. Ao adquirir, escolha Força ou Espírito como Atributo de Dano (dano de Energia).',
        criativos: ['Projete pontos de laser para marcar alvos ou sinalizar coordenadas.', 'Esquente café ou solde fios com microfeixes.'],
        habilidades: [
            h('Rajada Concentrada', '1 Ação', 'Ataque à distância contra um alvo Próximo. No acerto, causa Dado de Tier + Atributo de Dano.'),
            h('Cortador de Precisão', '1 Ação', 'Um microfeixe derrete cadeados comuns ou vidraças em silêncio, sem rolagem (segurança militar ou de alta tecnologia ainda exige Teste de Hack).'),
            h('Propulsão de Recuo', 'Reação', 'Dispare no chão para sair do caminho: use como Esquiva Ativa contra um ataque, somando Grau + 1 à Defesa.')
        ]
    },
    {
        id: 'agilidade-aprimorada',
        titulo: 'Agilidade Aprimorada',
        nomeEn: 'Enhanced Agility',
        custoPax: 4,
        descricao: 'Ginástica, esquiva, equilíbrio, flexibilidade e consciência espacial (não é velocidade em linha reta).',
        criativos: ['Sempre caia de pé em quedas ou saltos, sem perder o equilíbrio.', 'Ande sobre fios, cordas, galhos ou canos sem Testes de equilíbrio.'],
        habilidades: [
            h('Reflexos Felinos', 'Passiva', '+3 de Iniciativa e +2 na Defesa ao usar Esquiva Ativa.'),
            h('Corrida nas Paredes', 'Passiva', 'Corra por paredes, janelas e troncos como movimento normal. Escalar não conta como Terreno Difícil.'),
            h('Recuperação Acrobática', 'Reação', 'Quando um ataque ou tremor te derrubaria (Caído), role com o impacto e continue de pé.')
        ],
        bonus: { iniciativa: 3, esquiva: 2 }
    },
    {
        id: 'durabilidade-aprimorada',
        titulo: 'Durabilidade Aprimorada',
        nomeEn: 'Enhanced Durability',
        custoPax: 4,
        descricao: 'Resistência sobre-humana por dentro: músculos densos, absorção de choque e continuar inteiro.',
        criativos: ['Atravesse vidraças quebradas ou arame farpado sem se ferir.', 'Ignore caixas caindo, batidas leves e acidentes de trabalho.'],
        habilidades: [
            h('Preparar para o Impacto', 'Reação', 'Quando um ataque físico ou balístico te acerta, reduza o dano em Resistência + Tier.'),
            h('Fisiologia Densa', 'Passiva', '+1 de Resistência por Grau.'),
            h('Postura Inabalável', '1 Ação', 'Remova o status Abalado ou ignore o empurrão de um tremor contínuo.')
        ],
        bonus: { atributos: { RES: 1 } }
    },
    {
        id: 'sentidos-aprimorados',
        titulo: 'Sentidos Aprimorados',
        nomeEn: 'Enhanced Senses',
        custoPax: 3,
        descricao: 'Visão, audição e olfato muito acima do normal.',
        criativos: ['Leia letras minúsculas em microchips ou placas a quilômetros.', 'Ouça um único batimento ou uma conversa através de uma porta de aço.'],
        habilidades: [
            h('Varredura Anti-Ocultação', '1 Ação', 'Localize qualquer ameaça Invisível, intangível ou camuflada a alcance Próximo.'),
            h('Rastreamento Reflexivo', 'Reação', 'Você ouve o ataque chegando: some Grau + 1 à Defesa contra esse ataque.'),
            h('Radar Sensorial', 'Passiva', '+5 de Iniciativa e Vantagem em Testes de Mente (Investigação) e Sobrevivência em que sentidos aguçados ajudem.')
        ],
        bonus: { iniciativa: 5 }
    },
    {
        id: 'derme-exoesqueletica',
        titulo: 'Derme Exoesquelética',
        nomeEn: 'Exoskeletal Dermis',
        custoPax: 4,
        descricao: 'Placas ultrarresistentes cobrem seu corpo contra ambientes hostis e ataques.',
        criativos: ['Ignore cortes leves, arranhões de vidro e raspões comuns.', 'Encoste em canos quentes ou arame farpado sem problema.'],
        habilidades: [
            h('Flexionar Placas', '1 Ação', 'Dobre sua RD natural contra o próximo golpe físico nesta rodada.'),
            h('Carapaça Defletora', 'Reação', 'Incline as placas contra disparos: +2 na Defesa.'),
            h('Placas Densas de Quitina', 'Passiva', '+2 de Redução de Dano (RD) e +1 de Resistência por Grau.')
        ],
        bonus: { atributos: { RES: 1 }, rd: 2 }
    },
    {
        id: 'organicos-extensiveis',
        titulo: 'Orgânicos Extensíveis',
        nomeEn: 'Extensible Organics',
        custoPax: 5,
        descricao: 'Partes do corpo que esticam, alongam e agarram: gavinhas, línguas, fibras ou gosma.',
        criativos: ['Estique-se para pegar itens leves a até alcance Próximo.', 'Pendure-se em vigas, canos ou galhos enrolando os membros.'],
        habilidades: [
            h('Alcance Alongado', '1 Ação', 'Seu alcance desarmado e corpo a corpo vira Próximo por 1 rodada.'),
            h('Captura Preênsil', '1 Ação', 'Teste Resistido de Precisão ou Agilidade contra a Força ou Agilidade de um inimigo Próximo: se vencer, arranque o item ou arma da mão dele.'),
            h('Fisiologia Tênsil', 'Passiva', 'Passe por grades e canos de poucos centímetros e ganhe +2 de RD contra ataques físicos contundentes.')
        ]
    },
    {
        id: 'voo',
        titulo: 'Voo',
        nomeEn: 'Flight',
        custoPax: 4,
        descricao: 'Qualquer forma natural ou energética de ficar no ar: asas, jatos de fogo, correntes magnéticas.',
        criativos: ['Paire, voe sobre obstáculos e ignore Terreno Difícil do chão.', 'Carregue suprimentos leves voando sem perder altitude.', 'Pouse em qualquer superfície sem fazer barulho.', 'Decole e continue voando enquanto tiver Energia.'],
        habilidades: [
            h('Extração Aérea', 'Passiva', 'Carregue um aliado ou civil voando sem custo extra de movimento (sem isso, você só voa sozinho).'),
            h('Pouso Aéreo', 'Passiva', 'Entrar numa batalha pelo ar soma seu Grau de Voo à Iniciativa.'),
            h('Voo Tático', 'Passiva', 'Vantagem em Testes de Agilidade para manobras aéreas enquanto voa.')
        ]
    },
    {
        id: 'aceleracao-sem-atrito',
        titulo: 'Aceleração sem Atrito',
        nomeEn: 'Frictionless Acceleration',
        custoPax: 4,
        exclusiva: 'Exclusiva dos Kineceleranos (XLR8): rodas-orbe nos pés, aceleração magnética e reflexos supervelozes.',
        descricao: 'Velocidade bruta em linha reta e correr sobre superfícies difíceis.',
        criativos: ['Faça tarefas rotineiras em velocidade absurda: arrumar um quarto ou revistar gavetas em segundos.', 'Corra sobre piso liso, gelo ou cascalho sem perder o equilíbrio.'],
        habilidades: [
            h('Reflexos Aprimorados', 'Passiva', '+5 de Iniciativa e Vantagem em Testes de Agilidade para desviar de obstáculos do ambiente.'),
            h('Defesa sem Atrito', 'Ação Livre', 'Se você se mover 2 ou mais categorias de alcance no turno, ganha +2 de Defesa contra ataques à distância até o próximo turno.'),
            h('Arrancada', '1 Ação', 'Cubra 2 categorias de alcance com uma única Ação de Movimento.')
        ],
        bonus: { iniciativa: 5 }
    },
    {
        id: 'geocinese',
        titulo: 'Geocinese',
        nomeEn: 'Geokinesis',
        custoPax: 5,
        descricao: 'Controle o chão sob seus pés para se mover, se proteger e arrasar o campo de batalha.',
        criativos: ['Molde pedra, cristal ou asfalto em ferramentas simples, como cunhas e martelos.', 'Alise arestas de rocha ou pavimente pequenas áreas de cascalho.'],
        habilidades: [
            h('Base Sísmica', 'Passiva', 'Tocando pedra, concreto ou terra, Vantagem em Testes de Mente para rastrear alvos pelas vibrações.'),
            h('Projétil de Estilhaços', '1 Ação', 'Dispare cristais ou fragmentos a alcance Próximo. Use Força ou Precisão no ataque e no dano Físico. Acerto Crítico derruba o alvo (Caído).'),
            h('Bastião Tectônico', 'Reação', 'Erga uma laje do chão para bloquear um ataque: Grau + 2 na Defesa. A laje vira cobertura pelo resto da Cena.')
        ]
    },
    {
        id: 'salto-aprimorado',
        titulo: 'Salto Aprimorado',
        nomeEn: 'Hyper Leaping',
        custoPax: 3,
        descricao: 'Pernas fortes, próteses mecânicas ou um pouco dos dois: você cobre distâncias enormes num pulo.',
        criativos: ['Salte por cima de cercas, carros virados ou becos.', 'Pule de beirais altos ou telhados de 1–2 andares e caia de pé.'],
        habilidades: [
            h('Pouso Heroico', 'Ação Livre', 'Ao entrar numa Cena com um salto estiloso, some seu Grau nesta Aptidão à Iniciativa.'),
            h('Salto Poderoso', '1 Ação', 'Salte 2 categorias de alcance com uma Ação de Movimento, por cima de tudo no caminho (ignora perigos do chão, não o que espera no pouso).'),
            h('Golpe de Impulso', 'Ação Livre', 'Tome impulso numa parede ou obstáculo: +1 de dano no próximo ataque corpo a corpo neste turno.')
        ]
    },
    {
        id: 'hiper-cognicao',
        titulo: 'Hiper-Cognição',
        nomeEn: 'Hyper-Cognition',
        custoPax: 5,
        descricao: 'Seu cérebro é mais rápido que a maioria dos computadores de nave.',
        criativos: ['Faça cálculos, trajetórias ou código quântico alienígena de cabeça.', 'Leia plantas, esquemas técnicos ou mapas estelares num relance.', 'Veja como qualquer máquina comum deveria funcionar e onde estão os pontos fracos.'],
        habilidades: [
            h('Cérebro Maior', 'Passiva', '+3 de Mente.'),
            h('Mira Preditiva', '1 Ação', 'Ataque com blaster ou arma de energia usando Mente no lugar de Precisão.'),
            h('Hack Rápido', '1 Ação', 'Teste de Hack com Vantagem para burlar trancas eletrônicas, câmeras ou sensores.')
        ],
        bonus: { atributos: { MND: 3 } }
    },
    {
        id: 'hiper-musculatura',
        titulo: 'Hiper-Musculatura',
        nomeEn: 'Hyper-Musculature',
        custoPax: 4,
        descricao: 'Força hercúlea: erga objetos pesadíssimos e desafie um Tetramando na queda de braço(s).',
        criativos: ['Erga carros flutuantes, entorte barras de aço ou quebre cadeados fora de combate, sem rolagem.', 'Atravesse drywall, portas de madeira ou paredes finas de tijolo andando.'],
        habilidades: [
            h('Força Bruta', '1 Ação', 'Bata forte: some seu Grau de Hiper-Musculatura ao dano Físico no acerto.'),
            h('Empurrão Pesado', '1 Ação', 'Após um acerto corpo a corpo, Teste Resistido de Força: se vencer, empurre o alvo 2 categorias de alcance e derrube-o (Caído).'),
            h('Força de Resgate', '1 Ação', 'Vantagem em Testes de Força nas Cenas de Resgate para erguer vigas desabadas ou segurar destroços.')
        ]
    },
    {
        id: 'intangibilidade-molecular',
        titulo: 'Intangibilidade Molecular',
        nomeEn: 'Molecular Phasing',
        custoPax: 6,
        descricao: 'Altere sua estrutura molecular para atravessar matéria sólida.',
        criativos: ['Atravesse mãos ou pés por paredes, trancas ou grades sem quebrá-las.', 'Passe por fios de alarme ou placas de pressão sem ativá-los.'],
        habilidades: [
            h('Passo Etéreo', 'Ação Livre', 'Seu próximo movimento ignora Terreno Difícil ou perigos do chão.'),
            h('Intangibilidade', '1 Ação', 'Fique intangível até o início do próximo turno e atravesse objetos sólidos. Enquanto isso, ganhe RD e Defesa iguais ao Grau + 1. Sem ataques físicos (salvo habilidades específicas).'),
            h('Deriva sem Peso', 'Passiva', 'Vantagem em Testes de equilíbrio e imunidade a dano de queda.')
        ]
    },
    {
        id: 'armas-naturais',
        titulo: 'Armas Naturais',
        nomeEn: 'Natural Weapons',
        custoPax: 4,
        descricao: 'Qualquer parte perigosa do corpo: lâminas retráteis, espinhos, esporões, mandíbulas, chifres.',
        criativos: ['Estenda ou recolha suas armas naturais na hora, escondendo-as.', 'Use garras para entalhar árvores, cortar cordas ou abrir latas sem ferramentas.'],
        habilidades: [
            h('Letalidade Biológica', 'Passiva', 'Some seu Grau nesta Aptidão às jogadas de ataque com armas naturais e role de novo qualquer 1 nos dados de dano.'),
            h('Laceração Dilacerante', '1 Ação', 'No acerto, Teste Resistido de Força ou Precisão contra a Resistência do alvo: se vencer, ele fica Sangrando por 1 rodada.'),
            h('Emboscada Oculta', 'Ação Livre', 'Revele uma lâmina, ferrão ou mandíbula escondida no meio do golpe: Vantagem no primeiro ataque corpo a corpo da Cena.')
        ]
    },
    {
        id: 'arsenal-omni-tech-universal',
        titulo: 'Arsenal Omni-Tech',
        nomeEn: 'Omni-Tech Arsenal',
        custoPax: 6,
        universal: true,
        descricao: 'Qualquer herói pode comprar, seja qual for a espécie. Hacking, armadura, blasters, drones e gadgets numa só Aptidão.',
        criativos: ['Diga o Nível Tecnológico exato de um item (1 a 20), quem o fez e suas falhas estruturais num relance.', 'Desmonte, faça ligação direta ou conserte aparelhos comuns e tecnologia alienígena de Nível 1–5 em segundos, sem rolagem.', 'Conecte-se sem fio a consoles, cabines e terminais pela sonda do Distintivo de Encanador.'],
        habilidades: [
            h('Micromalha Defletora', 'Reação', 'Ative um escudo pessoal ou placas cinéticas: some Mente ou Precisão + 2 à Defesa contra um ataque.'),
            h('Configuração Modular da Proto-Ferramenta', 'Ação Livre', 'Troque o modo da sua arma: Lâmina de Energia (corpo a corpo; Dado de Tier + Força), Carabina de Plasma (alcance Próximo; como um Blaster), Rede de Energia (agarrar a Próximo) ou Cabo-Gancho Cinético (mover 1 categoria ou puxar itens soltos).'),
            h('Drone Batedor', '1 Ação, alcance Distante', 'Mande o drone por dutos, rastreie calor e movimento ou projete um holograma-isca: inimigos na Zona dele precisam passar num Teste Desafiador de Mente ou gastam o próximo ataque na isca.'),
            h('Infiltração de Sistema', '1 Ação, alcance Próximo', 'Abra portas blindadas, congele câmeras, desligue lasers de alarme ou dispare sprinklers: Teste de Mente com Vantagem contra a Tensão do dispositivo.')
        ]
    },
    {
        id: 'fitocinese',
        titulo: 'Fitocinese',
        nomeEn: 'Phytokinesis',
        custoPax: 5,
        descricao: 'Controle, influencie e faça crescer plantas ao seu redor.',
        criativos: ['Converse com plantas e faça perguntas simples ("Quem passou por aqui?").', '1x/Cena, recupere 1 Energia pisando em solo, grama ou plantas.', 'Faça brotar flores ou frutinhas na palma da mão.'],
        habilidades: [
            h('Raízes Enredantes', '1 Ação', 'Vinhas agarram um alvo a alcance Próximo: ele precisa passar num Teste Desafiador de Agilidade ou fica Imobilizado.'),
            h('Nuvem Irritante', '1 Ação', 'Sopre pólen ou esporos num alvo Adjacente: Teste de Resistência contra seu Espírito ou ele fica Abalado.'),
            h('Sussurros das Plantas', '1 Ação', 'Leia rastros químicos nas plantas: faça ao Mestre uma pergunta sobre o ambiente — ele tem que responder a verdade.')
        ]
    },
    {
        id: 'musculatura-polimembros',
        titulo: 'Musculatura Polimembros',
        nomeEn: 'Poly-Limb Musculature',
        custoPax: 4,
        descricao: 'Braços, pernas ou outros membros extras — mais de dois, seja como for.',
        criativos: ['Empunhe duas armas de duas mãos ou opere vários consoles ao mesmo tempo.', 'Pegue coisas caindo, use ferramentas ou segure uma caixinha de suco no meio da luta.'],
        habilidades: [
            h('Guarda de Braços Interpostos', 'Reação', 'Use os membros extras como Bloqueio Ativo contra um golpe corpo a corpo, somando Grau + 2 à Defesa no lugar da Resistência.'),
            h('Vantagem de Múltiplas Pegadas', 'Passiva', 'Vantagem em Testes de Força e Agilidade para agarrar, escalar, evitar ser desarmado ou segurar portas pesadas.'),
            h('Rajada Sincronizada', '1 Ação', 'Ataque até 2 alvos Adjacentes com membros diferentes: uma jogada de ataque, dano Físico base em cada alvo atingido.')
        ]
    },
    {
        id: 'pirocinese',
        titulo: 'Pirocinese',
        nomeEn: 'Pyrokinesis',
        custoPax: 5,
        descricao: 'Crie fogo e controle o calor. Ao adquirir, escolha Força ou Espírito como Atributo de Dano. Ter Pirocinese deixa você imune a fogo, seja qual for a espécie.',
        criativos: ['Acenda fogueiras, maçaricos ou pilotos com a ponta do dedo.', 'Esquente rações ou ferva água só segurando o recipiente.'],
        habilidades: [
            h('Cauterizar Ferida', '1 Ação', 'Toque um aliado Sangrando a alcance Adjacente para remover Sangrando. 1x/Episódio, também pode remover uma Condição desse aliado.'),
            h('Jato de Plasma', '1 Ação', 'Ataque à distância contra um alvo Próximo: dano de Fogo igual ao Dado de Tier + Atributo de Dano. Terreno inflamável atingido pega fogo.'),
            h('Retaliação Térmica', 'Reação', 'Quando um ataque físico corpo a corpo te acerta, o agressor sofre dano de Fogo igual ao seu Grau.')
        ]
    },
    {
        id: 'autossustentacao',
        titulo: 'Autossustentação',
        nomeEn: 'Self-Sustenance',
        custoPax: 4,
        descricao: 'Comer, respirar e dormir são quase perda de tempo: você sobrevive até ao vácuo do espaço.',
        criativos: ['Prenda a respiração indefinidamente na fumaça, debaixo d\'água ou no ar rarefeito.', 'Aguente frio extremo, calor do deserto ou pressão do fundo do mar.'],
        habilidades: [
            h('Purga Metabólica', '1 Ação', 'Remova na hora o status Envenenado ou Sangrando.'),
            h('Respiração Selada', 'Passiva', 'Imune a afogamento, fumaça, ar rarefeito e gases tóxicos, incluindo armas químicas e esporos.'),
            h('Regulação Térmica', 'Reação', 'Diante de choque térmico ou ataque de calor/frio, ignore o perigo ambiental por 1 rodada e sofra metade do dano de calor e frio.')
        ]
    },
    {
        id: 'forma-esferica',
        titulo: 'Forma Esférica',
        nomeEn: 'Sphere Form',
        custoPax: 5,
        descricao: 'Seu corpo vira, bem... uma esfera. Autoexplicativo.',
        criativos: ['Fique em forma de esfera o quanto quiser fora de combate, protegido de cacos, espinhos e cascalho.', 'Role sem esforço por escadas ou ladeiras.', 'Guarde itens pequenos dentro da carapaça, secos e seguros.'],
        habilidades: [
            h('Amortecimento de Momento', 'Passiva', 'Enrolado, você não sofre dano de queda, não importa a altura.'),
            h('Deflexão de Casco', 'Reação', 'Já enrolado, incline o casco contra disparos: Grau + 1 na Defesa.'),
            h('Enrolar e Rolar', '1 Ação', 'Vire esfera (desenrolar é Ação Livre): +2 de RD contra golpes físicos e 2 categorias de alcance por Ação de Movimento.')
        ]
    },
    {
        id: 'toxicidade',
        titulo: 'Toxicidade',
        nomeEn: 'Toxicity',
        custoPax: 4,
        descricao: 'Produza e manipule ácidos, venenos e outras substâncias nojentas. Eca.',
        criativos: ['Manuseie e neutralize derramamentos químicos ou respingos de ácido (não te deixa imune a todas as toxinas).', 'Cuspa muco fedido para deixar marcas de cheiro.'],
        habilidades: [
            h('Poça de Lodo Adesivo', '1 Ação', 'Cuspa gosma no chão de uma Zona adjacente: Terreno Difícil por 1 rodada, para aliados e inimigos.'),
            h('Cuspe Cáustico', '1 Ação', 'Ataque à distância a alcance Próximo: dano Ácido igual ao Dado de Tier + Espírito. O alvo precisa vencer um Teste Resistido de Resistência contra seu Espírito ou fica Corroído por 1 rodada.'),
            h('Reação Venenosa', 'Passiva', 'Quem te acerta corpo a corpo Adjacente sofre 2 de dano Ácido ou Venenoso — a cada acerto.')
        ]
    },
    {
        id: 'ressonadores-vocais',
        titulo: 'Ressonadores Vocais',
        nomeEn: 'Vocal Resonators',
        custoPax: 3,
        descricao: 'Abaixa esse volume! Sua voz produz ondas sônicas poderosas e ensurdecedoras.',
        criativos: ['Estilhace garrafas, janelas ou cerâmica só cantarolando.', 'Projete a voz por quilômetros em cânions ou ruas sem forçar a garganta.', 'Imite qualquer tom, zumbido mecânico ou alarme que já ouviu.'],
        habilidades: [
            h('Pulso Acústico', '1 Ação', 'Ataque à distância a alcance Próximo com uma onda vibratória: dano de Energia igual ao Dado de Tier + Espírito. Num Acerto Crítico, empurra o alvo 1 categoria de alcance.'),
            h('Varredura de Ecolocalização', '1 Ação', '1x/Rodada, um pulso ultrassônico localiza todo alvo escondido, invisível ou intangível encostado numa superfície sólida no Local.'),
            h('Deflexão Vibracional', 'Reação', 'Contra projéteis de vidro, cristal ou outros frágeis, erga uma barreira acústica que os estilhaça: +3 na Defesa.')
        ]
    }
];

const APTIDOES_PT = DADOS_PT.map(a => criarAptidao(a));

/* Inglês: texto do livro por cima dos mesmos dados (custo, bônus, ids) */
const APTIDOES_EN_LISTA = DADOS_PT.map(a => {
    const en = APTIDOES_EN[a.id];
    return criarAptidao(
        {
            ...a,
            titulo: a.nomeEn,
            exclusiva: en.exclusiva || a.exclusiva,
            descricao: en.descricao,
            criativos: en.criativos,
            habilidades: en.habilidades.map(([nome, ativ, texto]) => h(nome, ativ, texto))
        },
        true
    );
});

export let APTIDOES = APTIDOES_PT;
aoTrocarIdioma(idioma => {
    APTIDOES = idioma === 'en' ? APTIDOES_EN_LISTA : APTIDOES_PT;
});

export function obterAptidao(id) {
    return APTIDOES.find(a => a.id === id) || null;
}
