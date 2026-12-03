/* =========================================================
   HERÓIS PRONTOS DO QUICKSTART (p. 8–13)
   Usados no botão "Carregar exemplo" da página Fichas.
   Todos Tier D, 30 PAX gastos. Saem no idioma do site
   no momento em que são carregados.
========================================================= */
import { idiomaAtual } from '@/lib/idioma';
import { APTIDOES } from './aptidoes';

function montar(en) {
    const L = (pt, ing) => (en ? ing : pt);

    const base = {
        origemLivro: true,
        player: L('Herói pronto (QuickStart)', 'Pre-made Hero (QuickStart)'),
        tier: 'D',
        paxTotal: 30,
        paxGasto: 30,
        paxDisponivel: 0,
        defesaPassiva: 12,
        bonusAtaque: '+0',
        dadoDano: '1d6',
        reducaoDano: 0,
        pontosAcao: L('3/Turno', '3/Turn'),
        condicoes: { tired: false, wounded: false, defeated: false },
        statusTracking: '',
        organizacao: L('Encanadores — esquadrão do QuickStart', 'Plumbers — QuickStart squad')
    };

    /* Aptidão comprada (Grau 1) ou só com Usos Criativos (Grau 0) */
    const apt = (id, comprada = true) => {
        const a = APTIDOES.find(x => x.id === id);
        return comprada
            ? { nome: a.titulo, grau: L('Grau 1', 'Grade 1'), pax: a.custoPax, notas: a.resumo }
            : { nome: a.titulo, grau: L('Grau 0', 'Grade 0'), pax: 0, notas: L('Só Usos Criativos (grátis pela espécie)', 'Creative Uses only (free from species)') };
    };
    const badge = L('Distintivo de Encanador', 'Plumber Badge');
    const nomeEsp = (pt, ing) => L(`${pt} (${ing})`, ing);

    return [
        {
            ...base,
            id: 'pregen_skip',
            heroName: 'Zyp "Skip" Fexx',
            especie: nomeEsp('Kinecelerano', 'Kineceleran'),
            planetaNatal: 'Kinet',
            atributos: { FOR: 0, AGI: 3, RES: 0, MND: 1, SPI: 0, PRE: 1 },
            energiaMax: 11,
            energiaAtual: 11,
            bloqueioAtivo: 12,
            esquivaAtiva: 17,
            iniciativa: 21,
            pontosHeroi: 1,
            percepcaoUnica: L('Tudo É Tão Lento', 'Everything Is So Slow'),
            complicacaoEspecie: L('Sensibilidade ao Frio', 'Cold Sensitivity'),
            caminhoEvolutivo: nomeEsp('Deslizador de Superfície', 'Surface Skimmer'),
            arquetipo: {
                nome: nomeEsp('O Prodígio', 'The Prodigy'),
                falha: L('Arriscado e Confiante Demais', 'Overconfident Risk-Taker'),
                bonus: L('+1 Ponto de Herói no início de cada Episódio', '+1 Hero Point at the start of every Episode'),
                habilidades: L(
                    ['Virando Herói! (Ação Livre, sem Energia)', 'Pra Que Serve Esse Botão?! (Ação Livre, 2 Energia)'],
                    ['Going Hero! (Free Action, no Energy)', 'What Does This Button Do?! (Free Action, 2 Energy)']
                )
            },
            conhecimentosIds: ['acrobacias'],
            tracos: [],
            aptidoesEvolutivas: [apt('agilidade-aprimorada'), apt('aceleracao-sem-atrito'), apt('durabilidade-aprimorada', false)],
            armaPrimaria: L(
                'Blaster (1 PAX) — 1d20 + 2; 1d6 Energia • Golpe desarmado 1d20 + 1; 1d6 Físico',
                'Blaster (1 PAX) — 1d20 + 2; 1d6 Energy • Unarmed Strike 1d20 + 1; 1d6 Physical'
            ),
            armadura: '',
            gadgets: badge,
            motivacao: L('"Erre rápido. Aprenda mais rápido. Continue andando!"', '"Fail fast. Learn faster. Keep moving!"'),
            relacionamentosChave: L('Dr. Tikk "Tick" Voll (parceiro de esquadrão)', 'Dr. Tikk "Tick" Voll (squadmate)')
        },
        {
            ...base,
            id: 'pregen_tikk',
            heroName: 'Dr. Tikk "Tick" Voll',
            especie: nomeEsp('Galvaniano', 'Galvan'),
            planetaNatal: 'Galvan Prime',
            atributos: { FOR: 0, AGI: 0, RES: 0, MND: 6, SPI: 0, PRE: 1 },
            energiaMax: 10,
            energiaAtual: 10,
            bloqueioAtivo: 12,
            esquivaAtiva: 12,
            iniciativa: 9,
            pontosHeroi: 0,
            percepcaoUnica: L('Microdiagnóstico', 'Micro-Diagnostic'),
            complicacaoEspecie: L('Fragilidade Física', 'Physical Fragility'),
            caminhoEvolutivo: nomeEsp('Mestre Arquiteto', 'Master Architect'),
            arquetipo: {
                nome: nomeEsp('O Tecnocérebro', 'The Techno-Brain'),
                falha: L('Pensar Demais (Iniciativa = 10 + AGI − MND)', 'Overthinking (Initiative = 10 + AGI − MND)'),
                bonus: L('Conhecimento Tech de graça', 'Tech Skill for free'),
                habilidades: L(
                    ['Já Tentou Desligar e Ligar de Novo? (1 Ação, 2 Energia)', 'Invenção Improvisada (1 Ação, 1 Energia)'],
                    ['Have You Tried Turning It Off and On Again? (1 Action, 2 Energy)', 'Jury-Rigged Invention (1 Action, 1 Energy)']
                )
            },
            conhecimentosIds: ['tecnologia-alienigena', 'tech'],
            tracos: [{ id: 'alien-utility-bag', nome: nomeEsp('Bolsa de Utilidades Alienígena', 'Alien Utility Bag'), tierTraco: L('Intermediário', 'Intermediary'), custo: 4 }],
            aptidoesEvolutivas: [apt('sentidos-aprimorados'), apt('hiper-cognicao')],
            armaPrimaria: L(
                'Blaster (1 PAX) — 1d20 + 2; com Mira Preditiva 1d20 + 7; 1d6 Energia',
                'Blaster (1 PAX) — 1d20 + 2; with Predictive Targeting 1d20 + 7; 1d6 Energy'
            ),
            armadura: '',
            gadgets: L('Holovisor (1 PAX, 3 cargas)', 'Holo-Viewer (1 PAX, 3 charges)') + ` | ${badge}`,
            motivacao: L('"Não existe ideia ruim. Só hipótese insuficiente."', '"There\'s no such thing as a bad idea. Only an inadequate hypothesis."'),
            relacionamentosChave: L('Zyp "Skip" Fexx (parceiro de esquadrão)', 'Zyp "Skip" Fexx (squadmate)')
        },
        {
            ...base,
            id: 'pregen_braxxa',
            heroName: 'Braxxa "Brax" Korr',
            especie: nomeEsp('Tetramando', 'Tetramand'),
            planetaNatal: 'Khoros',
            atributos: { FOR: 3, AGI: 0, RES: 2, MND: 1, SPI: 0, PRE: 0 },
            energiaMax: 10,
            energiaAtual: 10,
            bloqueioAtivo: 14,
            esquivaAtiva: 12,
            iniciativa: 10,
            pontosHeroi: 0,
            percepcaoUnica: L('Pegada Quádrupla', 'Quad-Grip'),
            complicacaoEspecie: L('Orgulho Dominante', 'Overbearing Pride'),
            caminhoEvolutivo: nomeEsp('Gladiador de Quatro Braços', 'Four-Armed Gladiator'),
            arquetipo: {
                nome: nomeEsp('O Brigão', 'The Brawler'),
                falha: L('Pavio Curto', 'Short Fuse'),
                bonus: L('+2 de dano físico em todos os ataques corpo a corpo', '+2 physical damage to all melee attacks'),
                habilidades: L(
                    ['Agarrão Esmagador (1 Ação, 2 Energia)', '"Hora de Socar!" (1 Ação, 1 Energia)'],
                    ['Clustered Clasp (1 Action, 2 Energy)', '"It\'s Punching Time!" (1 Action, 1 Energy)']
                )
            },
            conhecimentosIds: [],
            tracos: [
                {
                    id: 'catchphrase',
                    nome: L(
                        'Bordão (Catchphrase): "Vem, morte, traz toda a tua arte! Tenho quatro punhos e um coração que não parte."',
                        'Catchphrase: "Come, death, bring all your dreadful art! I\'ve four hard fists and one glad heart."'
                    ),
                    tierTraco: L('Intermediário', 'Intermediary'),
                    custo: 4
                }
            ],
            aptidoesEvolutivas: [apt('hiper-musculatura'), apt('musculatura-polimembros'), apt('durabilidade-aprimorada', false), apt('salto-aprimorado', false)],
            armaPrimaria: L(
                'Golpe de Quatro Punhos — 1d20 + 3; 1d6 + 5 Físico (FOR 3, Brigão 2)',
                'Four-Fisted Strike — 1d20 + 3; 1d6 + 5 Physical (FOR 3, Brawler 2)'
            ),
            armadura: '',
            gadgets: badge,
            motivacao: L('"Você entende a violência que é preciso para ser tão gentil?"', '"Do you understand the violence it takes to be this gentle?"'),
            relacionamentosChave: L('O esquadrão do QuickStart', 'The QuickStart squad')
        },
        {
            ...base,
            id: 'pregen_ves',
            heroName: 'Vesphr "Ves" Rymgraev',
            especie: nomeEsp('Necrofrigiano', 'Necrofriggian'),
            planetaNatal: 'Kylmyys',
            atributos: { FOR: 0, AGI: 0, RES: 0, MND: 0, SPI: 2, PRE: 0 },
            energiaMax: 10,
            energiaAtual: 10,
            bloqueioAtivo: 12,
            esquivaAtiva: 12,
            iniciativa: 10,
            pontosHeroi: 0,
            percepcaoUnica: L('Visão Térmica', 'Thermal Sight'),
            complicacaoEspecie: L('Vulnerabilidade a Calor e Fogo Solar', 'Heat & Solar Vulnerability'),
            caminhoEvolutivo: nomeEsp('Fantasma Gélido', 'Frostbite Phantom'),
            arquetipo: {
                nome: nomeEsp('O Fora da Lei', 'The Outlaw'),
                falha: L('Má Reputação', 'Bad Reputation'),
                bonus: L('1 item de Armas & Equipamentos grátis (Máscara de Identidade)', 'One free item from Weapons and Gear (ID Mask)'),
                habilidades: L(
                    ['Escapar das Algemas dos Encanadores (1 Ação, 2 Energia)', 'Conexões na Cidade de Baixo (1 Ação, sem Energia)'],
                    ['Slip the Plumber Cuffs (1 Action, 2 Energy)', 'Undertown Connections (1 Action, no Energy)']
                )
            },
            conhecimentosIds: ['subterfugio', 'xenodiplomacia'],
            tracos: [],
            aptidoesEvolutivas: [apt('criocinese'), apt('voo'), apt('intangibilidade-molecular'), apt('manipulacao-de-densidade', false)],
            armaPrimaria: L(
                'Fluxo Gélido — 1d20 + 2 (SPI); 1d6 + 2 Elemental • Golpe desarmado 1d20 + 0; 1d6 Físico',
                'Frost Stream — 1d20 + 2 (SPI); 1d6 + 2 Elemental • Unarmed Strike 1d20 + 0; 1d6 Physical'
            ),
            armadura: '',
            gadgets: L(
                'Holovisor (1 PAX, 3 cargas) | Máscara de Identidade (grátis — Fora da Lei, 3 cargas)',
                'Holo-Viewer (1 PAX, 3 charges) | ID Mask (free — Outlaw, 3 charges)'
            ),
            motivacao: L(
                '"Uma morte gloriosa? Que encanto. Fica melhor na lápide que \'sobrevivência indigna\'."',
                '"A glorious death? How charming. Reads better than \'undignified survival\' on one\'s tombstone."'
            ),
            relacionamentosChave: L('Velhos sócios, dívidas não pagas e ofertas irresistíveis', 'Old partners, unpaid debts, and irresistible offers')
        },
        {
            ...base,
            id: 'pregen_jax',
            heroName: 'Jax "Patch" Mercer',
            especie: nomeEsp('Humano', 'Human'),
            planetaNatal: L('Terra', 'Earth'),
            atributos: { FOR: 0, AGI: 1, RES: 0, MND: 1, SPI: 1, PRE: 1 },
            energiaMax: 11,
            energiaAtual: 11,
            bloqueioAtivo: 12,
            esquivaAtiva: 13,
            iniciativa: 11,
            pontosHeroi: 0,
            percepcaoUnica: L('"Alguém Mais Acha Isso Estranho?"', '"Does Anybody Else Find This Strange?"'),
            complicacaoEspecie: L('Vulnerabilidade Não Aprimorada', 'Unenhanced Vulnerability'),
            caminhoEvolutivo: nomeEsp('Adaptador Universal', 'Universal Adaptor'),
            arquetipo: {
                nome: nomeEsp('O Protetor', 'The Protector'),
                falha: L('Código de Proteção', 'Code of Protection'),
                bonus: L('Vantagem em Testes nas Cenas de Resgate', 'Advantage on Tests in Rescue Scenes'),
                habilidades: L(
                    ['Tô Contigo! (1 Ação, 3 Energia)', '"Vai Ter Que Passar Por Mim!" (Reação, 2 Energia)'],
                    ['I Got Your Back! (1 Action, 3 Energy)', '"You\'ll Have to Get Through Me!" (Reaction, 2 Energy)']
                )
            },
            conhecimentosIds: ['primeiros-socorros', 'pilotagem', 'xenodiplomacia'],
            tracos: [{ id: 'brave', nome: L('Corajoso (Brave) — Versatilidade', 'Brave — Versatility'), tierTraco: L('Básico', 'Basic'), custo: 0 }],
            aptidoesEvolutivas: [
                apt('arsenal-omni-tech-universal'),
                { nome: L('Versatilidade', 'Versatility'), grau: L('Humano', 'Human'), pax: 0, notas: L('1 Conhecimento e 1 Traço Básico extras', 'One bonus Skill and one bonus Basic Trait') }
            ],
            armaPrimaria: L(
                'Blaster (1 PAX) — 1d20 + 2; 1d6 Energia • Lâmina de Energia (Proto-Ferramenta) 1d20 + 1; 1d6 Energia',
                'Blaster (1 PAX) — 1d20 + 2; 1d6 Energy • Energy Blade (Proto-Tool) 1d20 + 1; 1d6 Energy'
            ),
            armadura: '',
            gadgets: L('Algemas de Energia (1 PAX, 3 cargas)', 'Energy Cuffs (1 PAX, 3 charges)') + ` | ${badge}`,
            motivacao: L('"Relaxa. Eu cuido disso. Tá, quem tem um extintor?"', '"Relax. I\'ve got this. Okay, who\'s got a fire extinguisher?"'),
            relacionamentosChave: L('O esquadrão do QuickStart', 'The QuickStart squad')
        }
    ];
}

/** Heróis prontos no idioma atual do site. */
export const fichasProntas = () => montar(idiomaAtual() === 'en');
