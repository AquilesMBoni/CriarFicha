/* =========================================================
   ARQUÉTIPOS DE HERÓI — QuickStart, "Hero Archetypes" (p. 47–51)
   Cada um tem Bônus, Falha/Código e 4 habilidades.
   No Tier D você escolhe 2 das 4 (Tier B: 3 • Tier S: 4).
   chave = nome original em inglês: é o que fica salvo na ficha,
   então a escolha continua valendo ao trocar de idioma.
========================================================= */

import { aoTrocarIdioma } from '@/lib/idioma';

const hab = (nome, chave, meta, descricao) => ({ nome, chave, nomeEn: chave, meta, textoCompleto: `${nome} (${meta})`, descricao });

const ARQUETIPOS_PT = [
    {
        id: 'o-brigao',
        nome: 'O Brigão',
        label: 'O Brigão (The Brawler)',
        resumo: 'Algumas situações pedem diplomacia. Outras pedem um punho bem grande.',
        exemplos: 'Quatro Braços, Enormossauro, Kickin Hawk, Rath',
        bonus: '+2 de dano físico em todos os ataques corpo a corpo.',
        falha: 'Pavio Curto: 1x/Rodada, quando você erra um ataque corpo a corpo num ambiente lotado ou frágil, a Tensão do ambiente aumenta em +2 até o fim da Cena.',
        habilidades: [
            hab('Agarrão Esmagador', 'Clustered Clasp', '1 Ação, 2 Energia', 'Prenda um oponente numa chave esmagadora. Faça um Teste Resistido de Força contra a Agilidade ou Força de um alvo Adjacente.\n\nSe vencer, o alvo fica Imobilizado e sofre dano Físico igual à sua Força no início de cada turno dele. Para escapar, ele gasta uma Ação e precisa vencer um Teste Resistido de Força ou Agilidade contra você.'),
            hab('Lógica de Enormossauro', 'Humungousaur Logic', 'Passiva', 'A dor só faz você bater mais forte. Ganhe +1 nas jogadas de Ataque corpo a corpo para cada Caixa de Condição marcada na sua ficha.'),
            hab('"Tô Muito Bravo Agora!"', "I'm So Angry Right Now!", 'Ação Livre, 2 Energia', '1x/Episódio, uma explosão de adrenalina liberta você. Remova um status que esteja te prendendo, como Imobilizado, Lento ou Caído.'),
            hab('"Hora de Socar!"', "It's Punching Time!", '1 Ação, 1 Energia', 'Nada te segura. Ao atacar uma barreira física, blindagem de veículo ou estrutura não fortificada, seu golpe ignora os bônus de cobertura na Defesa e a RD do alvo.')
        ]
    },
    {
        id: 'o-fora-da-lei',
        nome: 'O Fora da Lei',
        label: 'O Fora da Lei (The Outlaw)',
        resumo: 'Regras são complicadas. Saber quem as ignora pelo preço certo é bem mais simples.',
        exemplos: null,
        bonus: 'Comece com 1 item de Armas & Equipamentos de graça. Provavelmente não é muito legal.',
        falha: 'Má Reputação: autoridades rígidas, policiais e magistrados Encanadores não confiam em você. Você tem Desvantagem em Testes de Espírito ao lidar com eles.',
        habilidades: [
            hab('Reflexo de Caçador de Recompensas', 'Bounty Hunter Reflex', 'Reação, 2 Energia', 'Quando um inimigo a alcance Próximo usa uma Ação de Movimento para correr ou se reposicionar, faça um Ataque à distância ou corpo a corpo gratuito contra ele.'),
            hab('Golpe Baixo', 'Cheap Shot', 'Passiva', 'Você aproveita toda brecha suja. Cause +2 de dano a qualquer alvo com um status negativo (como Imobilizado, Atordoado, Abalado ou Congelado).'),
            hab('Escapar das Algemas dos Encanadores', 'Slip the Plumber Cuffs', '1 Ação, 2 Energia', 'Você é especialista em se livrar das coisas. Como parte desta Ação, faça um Teste de Força ou Agilidade com Vantagem para se soltar de algemas, agarrões ou teias adesivas.'),
            hab('Conexões na Cidade de Baixo', 'Undertown Connections', '1 Ação, sem Energia', '1x/Episódio, acione seus contatos no submundo alienígena.\n\nEncontre traficantes de armas, estoques de tecnologia contrabandeada ou médicos alienígenas clandestinos em qualquer espaçoporto ou cidade que o Mestre considere "suspeita".')
        ]
    },
    {
        id: 'o-prodigio',
        nome: 'O Prodígio',
        label: 'O Prodígio (The Prodigy)',
        resumo: 'Tem gente que passa anos aprendendo a fazer algo. Você acha isso fofo.',
        exemplos: 'Ben Tennyson, Cooper Daniels, Gwen Tennyson (era jovem)',
        bonus: 'Ganhe 1 Ponto de Herói adicional no início de cada Episódio.',
        falha: 'Arriscado e Confiante Demais: sempre que tentar um Teste Extremo ou Impossível sem esperar ajuda ou um plano, o Mestre ganha 1 Ponto de Vilão bônus.',
        habilidades: [
            hab('Obra-Prima Acidental', 'Accidental Masterpiece', '1 Ação, d20 ≥ 15 para ativar, 0 Energia', 'Você leva um poder além do limite no improviso.\n\nPor 1 rodada, uma das suas Aptidões Evolutivas ou Poderes se intensifica: as habilidades dela não custam Energia e os Testes feitos com ela ganham Vantagem.'),
            hab('Virando Herói!', 'Going Hero!', 'Ação Livre, sem Energia', '1x/Episódio, quando você falha num Teste, o instinto fala mais alto. Role o Teste de novo e fique com o resultado maior.'),
            hab('Adrenalina de Smoothie', 'Smoothie-Fueled Adrenaline', '1 Ação, 3 Energia', 'Numa Cena de Batalha ou de Resgate, um surto de foco energético te põe de pé. Limpe sua Caixa de Condição marcada mais grave (Ferido antes de Cansado).'),
            hab('Pra Que Serve Esse Botão?!', 'What Does This Button Do?!', 'Ação Livre, 2 Energia', 'Seu experimento maluco abre uma chance para alguém do esquadrão. Dê Vantagem no próximo Teste de um aliado a alcance Próximo.')
        ]
    },
    {
        id: 'o-protetor',
        nome: 'O Protetor',
        label: 'O Protetor (The Protector)',
        resumo: 'Vai ter que passar por mim primeiro.',
        exemplos: 'Bloxx, Bola de Canhão, Resgatadores Galvanianos, Escudeiros dos Encanadores',
        bonus: 'Vantagem em Testes nas Cenas de Resgate para evacuar civis, conter perigos ambientais ou receber golpes no lugar de outros.',
        falha: 'Código de Proteção: quando civis ou aliados estão em perigo imediato, você não pode atacar um vilão até que todo perigo ativo contra civis na sua Zona tenha sido resolvido. Civis primeiro, depois aliados em perigo, e só então o ataque.',
        habilidades: [
            hab('Civis Primeiro', 'Civilians First', 'Passiva, 1x/Episódio', 'Você brilha quando há vidas em jogo. Durante uma Cena de Resgate, marque uma Caixa de Condição para ganhar 1 Ponto de Herói.'),
            hab('Tô Contigo!', 'I Got Your Back!', '1 Ação, 3 Energia', '1x/Episódio, você levanta um aliado quando tudo parece perdido.\n\nEscolha um aliado a alcance Próximo: limpe 1 Caixa de Condição marcada dele e dê Vantagem no próximo Teste dele.'),
            hab('Bastião Inspirador', 'Inspiring Bastion', '1 Ação, 2 Energia', 'Sua postura inabalável firma o esquadrão. Todos os aliados conscientes a alcance Próximo ganham +2 de Defesa até o início do seu próximo turno.'),
            hab('"Vai Ter Que Passar Por Mim!"', "You'll Have to Get Through Me!", 'Reação, 2 Energia', 'Quando um aliado ou civil a alcance Próximo é alvo de um ataque, você se joga na frente.\n\nVocê recebe os status e metade do dano no lugar dele. Chegar até lá faz parte da Reação.')
        ]
    },
    {
        id: 'o-tecnocerebro',
        nome: 'O Tecnocérebro',
        label: 'O Tecnocérebro (The Techno-Brain)',
        resumo: 'Alguns heróis chutam portas. Você descobre como abri-las. Ou reprogramá-las.',
        exemplos: 'Brainstorm, Cooper Daniels, Massa Cinzenta, Juryrigg',
        bonus: 'Ganhe o Conhecimento Tech de graça.',
        falha: 'Pensar Demais: sua Iniciativa é 10 + Agilidade − Mente, em vez dos 10 + Agilidade normais.',
        habilidades: [
            hab('Ciência Galvaniana, Mano!', 'Galvan Science, Bro!', '1 Ação, 2 Energia', 'Você maneja armas complexas com precisão matemática. Até o fim da Cena, use Mente no lugar de Precisão nas jogadas de ataque com blasters de alta tecnologia ou armas pesadas de energia.'),
            hab('Já Tentou Desligar e Ligar de Novo?', 'Have You Tried Turning It Off and On Again?', '1 Ação, 2 Energia', 'Você entende máquinas, dispositivos e Gadgets. 1x/Cena, ao encontrar um tipo novo de tecnologia, você descobre na hora como funciona.\n\nE 1x/Episódio, pode consertar um equipamento quebrado ou devolver 1 carga a um Gadget.'),
            hab('Invenção Improvisada', 'Jury-Rigged Invention', '1 Ação, 1 Energia', '1x/Episódio, transforme sucata, circuitos queimados ou tralha em um Gadget temporário de 1 carga (como uma pastilha atordoante, gel adesivo ou bloqueador de sinal). Dura até ser usado ou até o fim da Cena.'),
            hab('Sobrescrever', 'Override', '1 Ação, 2 Energia', 'Faça um Teste de Mente (Tecnologia Alienígena) contra a Defesa do robô ou a Tensão da Cena.\n\nSe vencer, desative ou assuma o controle de um drone ou torreta automatizada por 1 rodada. Não funciona em seres vivos ou sencientes.')
        ]
    }
];

/* Texto original do livro (inglês) */
const ARQUETIPOS_EN = [
    {
        id: 'o-brigao',
        nome: 'The Brawler',
        label: 'The Brawler',
        resumo: 'Some situations require diplomacy. Others require a very large fist.',
        exemplos: 'Four Arms, Humungousaur, Kickin Hawk, Rath',
        bonus: 'Add +2 physical damage to all melee attacks.',
        falha: 'Short Fuse: once per Round, when you miss a melee attack in a crowded or fragile environment, the environmental Tension increases by +2 until the end of the Scene.',
        habilidades: [
            hab('Clustered Clasp', 'Clustered Clasp', '1 Action, 2 Energy', "Lock an opponent in a crushing wrestling grip. Make an Opposed Force Test against a Close target's Agility or Force.\n\nOn a success, the target is Immobilized and takes Physical Damage equal to your Force at the start of each of their turns. To escape, they have to spend an Action and win an Opposed Force or Agility Test against you."),
            hab('Humungousaur Logic', 'Humungousaur Logic', 'Passive', 'Pain just makes you hit harder. Gain a +1 bonus to all melee Attack rolls for each marked Condition Box on your Hero Sheet.'),
            hab('"I\'m So Angry Right Now!"', "I'm So Angry Right Now!", 'Free Action, 2 Energy', "Once per Episode, a burst of pure adrenaline breaks you free. Clear one status that's holding you back, such as Immobilized, Slowed, or Prone."),
            hab('"It\'s Punching Time!"', "It's Punching Time!", '1 Action, 1 Energy', "Nothing slows you down. When you attack a physical barrier, vehicle armor, or an unfortified structure, your strike ignores cover bonuses to Defense and the target's DR.")
        ]
    },
    {
        id: 'o-fora-da-lei',
        nome: 'The Outlaw',
        label: 'The Outlaw',
        resumo: "Rules are complicated. Knowing who'll ignore them for the right price is considerably simpler.",
        exemplos: null,
        bonus: "Start with one item from Weapons and Gear for free. It's probably not strictly legal.",
        falha: "Bad Reputation: strict authorities, law enforcement, and Plumber magistrates don't trust you. You have Disadvantage on Spirit Tests when dealing with them.",
        habilidades: [
            hab('Bounty Hunter Reflex', 'Bounty Hunter Reflex', 'Reaction, 2 Energy', 'When an enemy within Near range takes a Movement Action to run or reposition, make a free ranged or melee Attack against them.'),
            hab('Cheap Shot', 'Cheap Shot', 'Passive', 'You take advantage of every dirty opening in a fight. Deal +2 damage to any target with a negative status (such as Immobilized, Stunned, Shaken, or Frozen).'),
            hab('Slip the Plumber Cuffs', 'Slip the Plumber Cuffs', '1 Action, 2 Energy', "You're an expert at getting out of things. As part of this Action, make a Force or Agility Test with Advantage to break free from handcuffs, grapples, or sticky web traps."),
            hab('Undertown Connections', 'Undertown Connections', '1 Action, no Energy', 'You call on your shady contacts in the alien underworld.\n\nOnce per Episode, find black-market weapons dealers, stashes of contraband tech, or illegal off-the-grid alien doctors in any spaceport or city the GM decides is suitably "unsavory."')
        ]
    },
    {
        id: 'o-prodigio',
        nome: 'The Prodigy',
        label: 'The Prodigy',
        resumo: 'Some people spend years learning how to do something. You find that adorable.',
        exemplos: 'Ben Tennyson, Cooper Daniels, Gwen Tennyson (younger era)',
        bonus: 'Gain 1 additional Hero Point at the start of every Episode.',
        falha: 'Overconfident Risk-Taker: whenever you try an Extreme or Impossible Test without waiting for help or a plan, the GM gains 1 bonus Villain Point.',
        habilidades: [
            hab('Accidental Masterpiece', 'Accidental Masterpiece', '1 Action, roll 15+ on a d20 to activate, 0 Energy', 'You push a power past its limits through pure improvisation.\n\nFor 1 round, one of your Evolutionary Aptitudes or Powers surges: its abilities cost no Energy, and Tests made with them gain Advantage.'),
            hab('Going Hero!', 'Going Hero!', 'Free Action, no Energy', 'Once per Episode, when you fail a Test, your instincts kick in. Re-roll the Test and keep the higher result.'),
            hab('Smoothie-Fueled Adrenaline', 'Smoothie-Fueled Adrenaline', '1 Action, 3 Energy', 'In a Battle Scene or Rescue Scene, a burst of energetic focus gets you back on your feet. Clear your most serious marked Condition Box (Wounded before Tired).'),
            hab('What Does This Button Do?!', 'What Does This Button Do?!', 'Free Action, 2 Energy', 'Your wild experimenting opens up a chance for a squadmate. Give an ally within Near range Advantage on their next Test.')
        ]
    },
    {
        id: 'o-protetor',
        nome: 'The Protector',
        label: 'The Protector',
        resumo: "You're going to have to get through me first.",
        exemplos: 'Bloxx, Cannonbolt, Galvan Rescuers, Plumber Shield-Troopers',
        bonus: 'Gain Advantage on Tests in Rescue Scenes to evacuate civilians, contain environmental hazards, or take hits for others.',
        falha: "Code of Protection: when civilians or squadmates are in immediate danger, you can't attack a villain until every active civilian hazard in your Zone has been dealt with. Civilians come first, then squadmates in danger, and only then do you go on the offensive.",
        habilidades: [
            hab('Civilians First', 'Civilians First', 'Passive, once per Episode', 'You shine when lives are on the line. During a Rescue Scene, mark a Condition Box to gain a Hero Point.'),
            hab('I Got Your Back!', 'I Got Your Back!', '1 Action, 3 Energy', 'Once per Episode, you rally a squadmate when things look grim.\n\nChoose an ally within Near range: clear 1 marked Condition Box from their Hero Sheet and give them Advantage on their next Test.'),
            hab('Inspiring Bastion', 'Inspiring Bastion', '1 Action, 2 Energy', 'Your rock-solid stance steadies your squad. All conscious allies within Near range gain +2 Defense until the start of your next turn.'),
            hab('"You\'ll Have to Get Through Me!"', "You'll Have to Get Through Me!", 'Reaction, 2 Energy', 'When an ally or civilian within Near range is targeted by an attack, dive in front of it.\n\nYou take the status effects and half the damage instead of them. Getting there is part of the Reaction.')
        ]
    },
    {
        id: 'o-tecnocerebro',
        nome: 'The Techno-Brain',
        label: 'The Techno-Brain',
        resumo: 'Some Heroes kick down doors. You figure out how to open them. Or reprogram them.',
        exemplos: 'Brainstorm, Cooper Daniels, Grey Matter, Juryrigg',
        bonus: 'Gain the Tech Skill for free.',
        falha: 'Overthinking: your Initiative is 10 + Agility − Mind instead of the usual 10 + Agility.',
        habilidades: [
            hab('Galvan Science, Bro!', 'Galvan Science, Bro!', '1 Action, 2 Energy', 'You handle complex weapons with mathematical precision. Until the end of the Scene, use your Mind instead of Precision for attack rolls with high-tech blasters or heavy energy weapons.'),
            hab('Have You Tried Turning It Off and On Again?', 'Have You Tried Turning It Off and On Again?', '1 Action, 2 Energy', 'You get how machines, devices, and Gadgets work. Once per Scene, when you run into a new kind of technology, you figure out how it works right away.\n\nAlso, once per Episode, you can repair a broken piece of equipment or restore 1 charge to a Gadget.'),
            hab('Jury-Rigged Invention', 'Jury-Rigged Invention', '1 Action, 1 Energy', 'Once per Episode, turn scrap metal, broken circuits, or random junk into a temporary 1-charge Gadget (like a flash-stun pellet, adhesive gel, or signal jammer). It lasts until you use it or the Scene ends.'),
            hab('Override', 'Override', '1 Action, 2 Energy', "Make a Mind (Alien Tech) Test vs. the robot's Defense or the Scene Tension.\n\nOn a success, disable or take control of an automated drone or turret for 1 round. This doesn't work on living or sentient beings.")
        ]
    }
];

export let ARQUETIPOS = ARQUETIPOS_PT;
export let ARQUETIPO_PADRAO = ARQUETIPOS_PT[0];
aoTrocarIdioma(idioma => {
    ARQUETIPOS = idioma === 'en' ? ARQUETIPOS_EN : ARQUETIPOS_PT;
    ARQUETIPO_PADRAO = ARQUETIPOS[0];
});

export function obterArquetipo(id) {
    return ARQUETIPOS.find(a => a.id === id) || null;
}

/* Rascunhos antigos guardavam "Nome em português (ativação)": converte para a chave estável */
export function chaveDaHabilidade(valor) {
    for (const a of [...ARQUETIPOS_PT, ...ARQUETIPOS_EN]) {
        const h = a.habilidades.find(x => x.chave === valor || x.textoCompleto === valor);
        if (h) return h.chave;
    }
    /* nome antigo antes da correção (Humungossauro → Enormossauro) */
    if (typeof valor === 'string' && valor.startsWith('Lógica de Humungossauro')) return 'Humungousaur Logic';
    return valor;
}
