/* =========================================================
   ARQUÉTIPOS DE HERÓI — QuickStart, "Hero Archetypes" (p. 47–51)
   Cada um tem Bônus, Falha/Código e 4 habilidades.
   No Tier D você escolhe 2 das 4 (Tier B: 3 • Tier S: 4).
   textoCompleto = "Nome (ativação)" — chave usada na seleção.
========================================================= */

const hab = (nome, nomeEn, meta, descricao) => ({ nome, nomeEn, meta, textoCompleto: `${nome} (${meta})`, descricao });

export const ARQUETIPOS = [
    {
        id: 'o-brigao',
        nome: 'O Brigão',
        label: 'O Brigão (The Brawler)',
        resumo: 'Algumas situações pedem diplomacia. Outras pedem um punho bem grande.',
        exemplos: 'Quatro Braços, Humungossauro, Kickin Hawk, Rath',
        bonus: '+2 de dano físico em todos os ataques corpo a corpo.',
        falha: 'Pavio Curto: 1x/Rodada, quando você erra um ataque corpo a corpo num ambiente lotado ou frágil, a Tensão do ambiente aumenta em +2 até o fim da Cena.',
        habilidades: [
            hab('Agarrão Esmagador', 'Clustered Clasp', '1 Ação, 2 Energia', 'Prenda um oponente numa chave esmagadora. Faça um Teste Resistido de Força contra a Agilidade ou Força de um alvo Adjacente. Se vencer, o alvo fica Imobilizado e sofre dano Físico igual à sua Força no início de cada turno dele. Para escapar, ele gasta uma Ação e precisa vencer um Teste Resistido de Força ou Agilidade contra você.'),
            hab('Lógica de Humungossauro', 'Humungousaur Logic', 'Passiva', 'A dor só faz você bater mais forte. Ganhe +1 nas jogadas de Ataque corpo a corpo para cada Caixa de Condição marcada na sua ficha.'),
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
            hab('Conexões na Cidade de Baixo', 'Undertown Connections', '1 Ação, sem Energia', '1x/Episódio, acione seus contatos no submundo alienígena: encontre traficantes de armas, estoques de tecnologia contrabandeada ou médicos alienígenas clandestinos em qualquer espaçoporto ou cidade que o Mestre considere "suspeita".')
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
            hab('Obra-Prima Acidental', 'Accidental Masterpiece', '1 Ação, d20 ≥ 15 para ativar, 0 Energia', 'Você leva um poder além do limite no improviso. Por 1 rodada, uma das suas Aptidões Evolutivas ou Poderes se intensifica: as habilidades dela não custam Energia e os Testes feitos com ela ganham Vantagem.'),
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
        exemplos: 'Bloxx, Bala de Canhão, Resgatadores Galvanianos, Escudeiros dos Encanadores',
        bonus: 'Vantagem em Testes nas Cenas de Resgate para evacuar civis, conter perigos ambientais ou receber golpes no lugar de outros.',
        falha: 'Código de Proteção: quando civis ou aliados estão em perigo imediato, você não pode atacar um vilão até que todo perigo ativo contra civis na sua Zona tenha sido resolvido. Civis primeiro, depois aliados em perigo, e só então o ataque.',
        habilidades: [
            hab('Civis Primeiro', 'Civilians First', 'Passiva, 1x/Episódio', 'Você brilha quando há vidas em jogo. Durante uma Cena de Resgate, marque uma Caixa de Condição para ganhar 1 Ponto de Herói.'),
            hab('Tô Contigo!', 'I Got Your Back!', '1 Ação, 3 Energia', '1x/Episódio, você levanta um aliado quando tudo parece perdido. Escolha um aliado a alcance Próximo: limpe 1 Caixa de Condição marcada dele e dê Vantagem no próximo Teste dele.'),
            hab('Bastião Inspirador', 'Inspiring Bastion', '1 Ação, 2 Energia', 'Sua postura inabalável firma o esquadrão. Todos os aliados conscientes a alcance Próximo ganham +2 de Defesa até o início do seu próximo turno.'),
            hab('"Vai Ter Que Passar Por Mim!"', "You'll Have to Get Through Me!", 'Reação, 2 Energia', 'Quando um aliado ou civil a alcance Próximo é alvo de um ataque, você se joga na frente. Você recebe os status e metade do dano no lugar dele. Chegar até lá faz parte da Reação.')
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
            hab('Já Tentou Desligar e Ligar de Novo?', 'Have You Tried Turning It Off and On Again?', '1 Ação, 2 Energia', 'Você entende máquinas, dispositivos e Gadgets. 1x/Cena, ao encontrar um tipo novo de tecnologia, você descobre na hora como funciona. E 1x/Episódio, pode consertar um equipamento quebrado ou devolver 1 carga a um Gadget.'),
            hab('Invenção Improvisada', 'Jury-Rigged Invention', '1 Ação, 1 Energia', '1x/Episódio, transforme sucata, circuitos queimados ou tralha em um Gadget temporário de 1 carga (como uma pastilha atordoante, gel adesivo ou bloqueador de sinal). Dura até ser usado ou até o fim da Cena.'),
            hab('Sobrescrever', 'Override', '1 Ação, 2 Energia', 'Faça um Teste de Mente (Tecnologia Alienígena) contra a Defesa do robô ou a Tensão da Cena. Se vencer, desative ou assuma o controle de um drone ou torreta automatizada por 1 rodada. Não funciona em seres vivos ou sencientes.')
        ]
    }
];

export const ARQUETIPO_PADRAO = ARQUETIPOS[0];

export function obterArquetipo(id) {
    return ARQUETIPOS.find(a => a.id === id) || null;
}
