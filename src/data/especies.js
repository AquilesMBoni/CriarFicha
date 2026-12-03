/* =========================================================
   ESPÉCIES — QuickStart, "Species" (p. 51–56)
   Cada espécie dá três coisas, de graça:
   - os Usos Criativos (Grau 0) das suas Aptidões Evolutivas
   - uma Percepção Única
   - uma Complicação (ative para ganhar 1 Ponto de Herói)
   e você escolhe 1 dos Caminhos Evolutivos.
   No QuickStart NÃO existe atributo base por espécie:
   todos os atributos começam em 0.
========================================================= */

import { aoTrocarIdioma } from '@/lib/idioma';
import { BIOLOGIA_EN } from './especiesEn';

const BIOLOGIA_PT = {
    terra: {
        aptidoes: ['arsenal-omni-tech-universal'],
        versatilidade: true,
        notaAptidoes: 'Arsenal Omni-Tech e Versatilidade (1 Conhecimento e 1 Traço Básico extras, de graça).',
        percepcaoUnica: {
            titulo: '"Alguém Mais Acha Isso Estranho?"',
            descricao: 'O universo tem trilhões de planetas e você provavelmente cresceu numa cidadezinha humana comum. Agora vive caindo em situações de filme de ficção científica dos anos 60.\n\nSeu maior trunfo é o bom senso: fica óbvio que o "definitivamente-não-um-caçador-de-recompensas" que entrou na cantina não é o que parece, e que naves não deveriam ter uma entrada em forma de boca de predador.'
        },
        complicacoes: [
            {
                titulo: 'Vulnerabilidade Não Aprimorada',
                descricao: 'Sem armadura natural nem resistência a energia. Sem o equipamento certo, você tem Desvantagem em Testes de Resistência contra ambientes cósmicos ou elementais.'
            }
        ],
        caminhosEvolutivos: [
            {
                id: 'humano-lider-tatico',
                tag: 'CAMINHO // TACTICAL LEADER',
                titulo: 'Líder Tático',
                descricao: 'Você mantém o esquadrão funcionando quando tudo desaba.',
                beneficio: 'BENEFÍCIO: 1x/Rodada, como Ação Livre, dê a um aliado um bônus igual ao seu Tier na próxima rolagem dele durante uma crise.'
            },
            {
                id: 'humano-adaptador-universal',
                tag: 'CAMINHO // UNIVERSAL ADAPTOR',
                titulo: 'Adaptador Universal',
                descricao: 'Você aprende rápido e usa bem tudo o que sabe.',
                beneficio: 'BENEFÍCIO: Bônus igual ao seu Tier em Testes de Conhecimentos que você possui.'
            },
            {
                id: 'humano-vontade-inabalavel',
                tag: 'CAMINHO // UNWAVERING WILL',
                titulo: 'Vontade Inabalável',
                descricao: 'Nenhum horror cósmico dobra sua determinação.',
                beneficio: 'BENEFÍCIO: Bônus igual ao seu Tier em todos os Testes de Espírito para resistir a controle mental, medo ou desespero.'
            }
        ]
    },

    kylmyys: {
        aptidoes: ['criocinese', 'manipulacao-de-densidade', 'voo', 'intangibilidade-molecular'],
        percepcaoUnica: {
            titulo: 'Visão Térmica',
            descricao: 'Você vê os rastros de calor deixados por seres vivos e máquinas usadas há pouco, mesmo no escuro total ou quando estão invisíveis.\n\nVantagem em Testes de Mente (Investigação) para rastrear movimento ou saber quando uma área foi deixada.'
        },
        complicacoes: [
            {
                titulo: 'Vulnerabilidade a Calor e Fogo Solar',
                descricao: 'Calor extremo ou fogo solar bagunçam seu controle de densidade. Esses ataques causam dano dobrado em você.'
            }
        ],
        caminhosEvolutivos: [
            {
                id: 'necro-mais-frio',
                tag: 'CAMINHO // COOLER THAN COOL',
                titulo: 'Mais Frio que o Frio',
                descricao: 'Você só fica ali, sendo frio... e some.',
                beneficio: 'BENEFÍCIO: 1x/Cena, como Ação Livre, desapareça e reapareça instantaneamente em algum ponto a alcance Próximo.'
            },
            {
                id: 'necro-fantasma-gelido',
                tag: 'CAMINHO // FROSTBITE PHANTOM',
                titulo: 'Fantasma Gélido',
                descricao: 'Sua forma intangível é quase impossível de ferir.',
                beneficio: 'BENEFÍCIO: Enquanto estiver intangível (Intangibilidade), ganhe RD extra igual ao seu Tier.'
            },
            {
                id: 'necro-espectro-de-gelo',
                tag: 'CAMINHO // ICE GHOST',
                titulo: 'Espectro de Gelo',
                descricao: 'Você atravessa o inimigo e deixa o frio lá dentro.',
                beneficio: 'BENEFÍCIO: 1x/Rodada, intangível, deslize através de um alvo: Teste Resistido de Espírito contra a Agilidade ou Resistência dele (a maior). Se vencer, ele fica Lento até o fim do seu próximo turno.'
            }
        ]
    },

    khoros: {
        aptidoes: ['durabilidade-aprimorada', 'salto-aprimorado', 'hiper-musculatura', 'musculatura-polimembros'],
        percepcaoUnica: {
            titulo: 'Pegada Quádrupla',
            descricao: 'Seu cérebro pensa em alavanca e tensão estrutural.\n\nVeja uma criatura dar um passo e você sabe a densidade dos ossos dela e quanto ela levanta. Olhe uma barreira ou veículo e você sabe exatamente quanta força é preciso — e onde bater — para estilhaçar, entortar ou arrancar.'
        },
        complicacoes: [
            {
                titulo: 'Orgulho Dominante',
                descricao: 'Recusar um desafio físico direto ou recuar de uma briga fere seu orgulho guerreiro: você tem Desvantagem no próximo Teste.'
            }
        ],
        caminhosEvolutivos: [
            {
                id: 'tetra-gladiador',
                tag: 'CAMINHO // FOUR-ARMED GLADIATOR',
                titulo: 'Gladiador de Quatro Braços',
                descricao: 'Quatro punhos, nenhuma pausa.',
                beneficio: 'BENEFÍCIO: O segundo Ataque corpo a corpo que você faz a cada turno causa dano extra igual ao seu Tier.'
            },
            {
                id: 'tetra-onda-de-choque',
                tag: 'CAMINHO // SHOCKWAVE CHAMPION',
                titulo: 'Campeão da Onda de Choque',
                descricao: 'Você golpeia o chão e todo mundo por perto sente.',
                beneficio: 'BENEFÍCIO: Gaste 2 Ações para soltar uma onda de choque: cada alvo Adjacente faz um Teste Resistido de Resistência contra sua Força. Quem perder fica Caído e sofre dano igual ao Dado de Tier + seu Tier.'
            },
            {
                id: 'tetra-lutador-tita',
                tag: 'CAMINHO // TITAN WRESTLER',
                titulo: 'Lutador Titã',
                descricao: 'Quando tudo desaba, você segura.',
                beneficio: 'BENEFÍCIO: Bônus igual ao seu Tier em Testes de Força para erguer destroços pesados nas Cenas de Resgate.'
            }
        ]
    },

    pyros: {
        aptidoes: ['rajada-de-energia', 'voo', 'pirocinese', 'autossustentacao'],
        percepcaoUnica: {
            titulo: 'Visão de Calor',
            descricao: 'Para um Pyronita, calor intenso é aconchegante e seguro; temperatura ambiente parece um vazio escuro e hostil.\n\nVantagem em Testes de Mente (Sobrevivência ou Investigação) para avaliar o quão inflamável algo é, seu ponto de fusão e o quão "termicamente segura" é uma área.\n\nCriaturas de sangue frio, armadilhas criogênicas, vazamentos de refrigerante e correntes de ar aparecem como silhuetas pretas num cômodo iluminado — não têm como se esconder.'
        },
        complicacoes: [
            {
                titulo: 'Submersão que Apaga',
                descricao: 'Água ou espuma antichamas apagam sua chama: você sofre 1 Dado de Tier de dano e não pode usar poderes de fogo por 2 rodadas.'
            }
        ],
        caminhosEvolutivos: [
            {
                id: 'pyro-aviador',
                tag: 'CAMINHO // FLARE AVIATOR',
                titulo: 'Aviador Flamejante',
                descricao: 'Você surfa na própria propulsão de fogo.',
                beneficio: 'BENEFÍCIO: Voando, sua primeira Ação de Movimento em cada turno leva você 1 categoria de alcance extra.'
            },
            {
                id: 'pyro-armadura-derretida',
                tag: 'CAMINHO // MOLTEN ARMOR',
                titulo: 'Armadura Derretida',
                descricao: 'Encostar em você é má ideia.',
                beneficio: 'BENEFÍCIO: Inimigos que te atacam corpo a corpo sofrem dano de fogo igual ao seu Tier.'
            },
            {
                id: 'pyro-supernova',
                tag: 'CAMINHO // SUPERNOVA BLASTER',
                titulo: 'Atirador Supernova',
                descricao: 'Quem já está queimando sente ainda mais.',
                beneficio: 'BENEFÍCIO: Suas rajadas de fogo causam dano de fogo extra igual ao seu Tier contra alvos que já estão Queimando.'
            }
        ]
    },

    kinet: {
        aptidoes: ['agilidade-aprimorada', 'durabilidade-aprimorada', 'aceleracao-sem-atrito'],
        percepcaoUnica: {
            titulo: 'Tudo É Tão Lento',
            descricao: 'Seu cérebro processa tudo tão rápido que o mundo parece em câmera lenta.\n\nVocê conta as balas de uma rajada, lê um livro de 500 páginas folheando em segundos e memoriza onde está cada coisa num cômodo durante um único relâmpago.'
        },
        complicacoes: [
            {
                titulo: 'Sensibilidade ao Frio',
                descricao: 'Frio extremo ou perigos adesivos travam suas rodas-orbe: você fica Lento e não pode usar habilidades de velocidade por 2 rodadas.'
            }
        ],
        caminhosEvolutivos: [
            {
                id: 'kinet-acelerador-sonico',
                tag: 'CAMINHO // SONIC ACCELERATOR',
                titulo: 'Acelerador Sônico',
                descricao: 'Você cria um vácuo ao passar correndo.',
                beneficio: 'BENEFÍCIO: Gaste 1 Ação e 2 Energia: alvos Adjacentes precisam vencer um Teste Resistido de Agilidade contra sua Agilidade + Tier ou ficam Caídos e derrubam o que estiverem segurando.'
            },
            {
                id: 'kinet-golpeador-veloz',
                tag: 'CAMINHO // SPEED-BEAST STRIKER',
                titulo: 'Golpeador Fera-Veloz',
                descricao: 'Acerte antes que percebam o que aconteceu.',
                beneficio: 'BENEFÍCIO: Ao acertar um Ataque corpo a corpo, você pode gastar 1 Ação para golpear de novo, somando +1 Dado de Tier.'
            },
            {
                id: 'kinet-deslizador',
                tag: 'CAMINHO // SURFACE SKIMMER',
                titulo: 'Deslizador de Superfície',
                descricao: 'Água, lava, gelo: tudo é pista.',
                beneficio: 'BENEFÍCIO: Corra sobre a água e superfícies perigosas e ganhe bônus igual ao seu Tier em Testes de Agilidade em alta velocidade.'
            }
        ]
    },

    'galvan-prime': {
        aptidoes: ['sentidos-aprimorados', 'hiper-cognicao'],
        percepcaoUnica: {
            titulo: 'Microdiagnóstico',
            descricao: 'Seus olhos de lentes compostas funcionam como microscópios.\n\nVocê dá zoom até o nível celular e lê resíduos químicos num teclado, vê microfissuras no motor de uma nave ou identifica veneno num copo d\'água só de olhar.'
        },
        complicacoes: [
            {
                titulo: 'Fragilidade Física',
                descricao: 'Você é minúsculo: golpes contundentes e explosões causam +1 Dado de Tier extra em você.'
            }
        ],
        caminhosEvolutivos: [
            {
                id: 'galvan-ciberinfiltrador',
                tag: 'CAMINHO // CYBER-INFILTRATOR',
                titulo: 'Ciberinfiltrador',
                descricao: 'Nenhum sistema está a salvo de você.',
                beneficio: 'BENEFÍCIO: Bônus igual ao seu Tier em Testes de Hack.'
            },
            {
                id: 'galvan-mestre-arquiteto',
                tag: 'CAMINHO // MASTER ARCHITECT',
                titulo: 'Mestre Arquiteto',
                descricao: 'Você entende máquinas melhor que quem as fez.',
                beneficio: 'BENEFÍCIO: Bônus igual ao seu Tier em todos os Testes para consertar, burlar ou sabotar maquinário físico.'
            },
            {
                id: 'galvan-microacrobata',
                tag: 'CAMINHO // MICRO-ACROBAT',
                titulo: 'Microacrobata',
                descricao: 'Ser pequeno já é uma defesa.',
                beneficio: 'BENEFÍCIO: Bônus igual ao seu Tier na Defesa contra ataques físicos de inimigos maiores.'
            }
        ]
    },

    solumbra: {
        aptidoes: ['agilidade-aprimorada', 'salto-aprimorado', 'armas-naturais', 'ressonadores-vocais'],
        percepcaoUnica: {
            titulo: 'Mapeamento da Maré-Canção',
            descricao: 'Você ouve ecos como informação sobre construções e corpos.\n\nSó de escutar passos, sabe se um lugar é estruturalmente seguro, encontra a frequência que estilhaça uma barreira não fortificada (vidro, madeira, alvenaria) e ouve o coração de alguém acelerar quando ele mente ou se prepara para lutar.'
        },
        complicacoes: [
            {
                titulo: 'Fixação de Cadência',
                descricao: 'Auguravianos são sintonizados com ritmos planetários e impulso aerodinâmico.\n\nQuando um oponente quebra seu ritmo com uma finta errática, um perigo imprevisível ou um pulso sônico irregular, você pode ativar esta Complicação: você hesita ou se compromete demais, sofre Desvantagem na rolagem e ganha 1 Ponto de Herói.'
            }
        ],
        caminhosEvolutivos: [
            {
                id: 'augu-mimico-harmonico',
                tag: 'CAMINHO // CANTAVIAN HARMONIC MIMIC',
                titulo: 'Mímico Harmônico Cantaviano',
                descricao: 'Sua siringe vocal especializada imita qualquer som ou voz com perfeição.',
                beneficio: 'BENEFÍCIO: Bônus igual ao seu Tier em Subterfúgio e Testes sociais com imitação de voz ou sons de distração.\n\nTambém pode gastar 1 Ação e 2 Energia para soltar um som falso ou guincho desorientador num inimigo Próximo: ele sofre penalidade igual ao seu Tier na próxima jogada de Ataque ou Teste de Mente.'
            },
            {
                id: 'augu-rapina-noturna',
                tag: 'CAMINHO // MINIMUS NIGHT-RAPTOR',
                titulo: 'Rapina Noturna Minimus',
                descricao: 'Penas macias e especializadas deixam seus movimentos completamente silenciosos.',
                beneficio: 'BENEFÍCIO: Bônus igual ao seu Tier em Testes de Agilidade para se esgueirar ou esconder e na Defesa ao usar Esquiva Ativa.\n\nGolpes corpo a corpo e com armas naturais contra alvos desprevenidos (ou isolados dos aliados) ignoram RD igual ao seu Tier.'
            },
            {
                id: 'augu-spur-striker',
                tag: 'CAMINHO // SPURIAN SPUR-STRIKER (CLADO KICKIN HAWK)',
                titulo: 'Golpeador de Esporões Spuriano',
                descricao: 'Suas pernas poderosas e os esporões dos cotovelos acertam como um canhão.',
                beneficio: 'BENEFÍCIO: Dano Físico extra igual ao seu Tier em todos os golpes desarmados, chutes e ataques com armas naturais, e bônus igual ao seu Tier em Testes de Força para empurrar, rasteirar ou derrubar alvos (Caído).'
            }
        ]
    },

    /* Espécie secreta (cartas de sumô). As 6 aptidões já existem no livro com as mesmas habilidades. */
    arburia: {
        aptidoes: ['derme-exoesqueletica', 'forma-esferica', 'hiper-musculatura', 'agilidade-aprimorada', 'salto-aprimorado', 'armas-naturais'],
        percepcaoUnica: {
            titulo: 'Senso Cinético-Acústico',
            descricao: 'Sua audição aguçada e seus pelos, sensíveis às mudanças do ar, funcionam como uma ecolocalização que não depende só de sons: você percebe o deslocamento de criaturas e objetos mesmo sem vê-los.\n\nVantagem em Testes de Mente (Investigação ou Sobrevivência) para notar criaturas se movendo por perto, perceber aproximações por mudanças no ar e ruídos, acompanhar trajetórias com a visão parcialmente bloqueada e identificar a origem de impactos e movimentos próximos.\n\nNão revela objetos completamente parados, não atravessa paredes e não substitui a visão.'
        },
        complicacoes: [
            {
                titulo: 'Inércia Acumulada',
                descricao: 'Sua forma esférica obedece à reflexão e à conservação do momento: frear ou mudar de direção de repente é muito difícil.\n\nSe você percorrer 2 ou mais categorias de alcance em Forma Esférica num turno e tentar parar bruscamente ou mudar muito a trajetória, sofre Desvantagem no Teste de Agilidade. Se falhar, continua 1 categoria de alcance na direção original ou colide com um obstáculo, conforme a situação.\n\nGanha 1 Ponto de Herói quando isso realmente causar problemas.'
            },
            {
                titulo: 'Aderência Problemática',
                descricao: 'Superfícies pegajosas podem grudar na sua carapaça e prender sua forma esférica, impedindo que você se mova ou volte ao normal.\n\nEm Forma Esférica, encostar numa superfície aderente o bastante deixa você Imobilizado. Para se soltar, gaste 1 Ação e vença um Teste Desafiador de Força (Tensão 15); enquanto estiver preso, não pode usar Enrolar e Rolar nem sair da forma esférica.\n\nGanha 1 Ponto de Herói quando isso realmente causar problemas. Se as duas Complicações forem provocadas pelo mesmo acontecimento, o Mestre concede só 1 Ponto de Herói.'
            }
        ],
        caminhosEvolutivos: [
            {
                id: 'pelarota-ariete-ricochete',
                tag: 'CAMINHO // RICOCHET RAM',
                titulo: 'Aríete Ricochete',
                descricao: 'Você transforma o próprio momento numa arma, aproveitando colisões com paredes e obstáculos para ricochetear sem perder velocidade.',
                beneficio: 'BENEFÍCIO: Em Forma Esférica, depois de percorrer pelo menos 1 categoria de alcance com Enrolar e Rolar, ganhe bônus igual ao seu Tier na próxima jogada de Ataque corpo a corpo naquele turno.'
            },
            {
                id: 'pelarota-bastiao-de-arburia',
                tag: 'CAMINHO // ARBURIAN BASTION',
                titulo: 'Bastião de Arburia',
                descricao: 'Suas placas ficam ainda mais resistentes e sua forma esférica vira um abrigo móvel para aliados e civis.',
                beneficio: 'BENEFÍCIO: Nas Cenas de Resgate, em Forma Esférica, ganhe bônus igual ao seu Tier em Testes de Força para proteger, transportar ou retirar criaturas de áreas perigosas.\n\nVocê também pode abrigar uma criatura voluntária que caiba na sua esfera; ela recebe a mesma proteção da carapaça, conforme a regra definida pelo Mestre.'
            },
            {
                id: 'pelarota-escavador-subterraneo',
                tag: 'CAMINHO // SUBTERRANEAN BURROWER',
                titulo: 'Escavador Subterrâneo',
                descricao: 'Massa, força e rotação: você perfura o solo e abre passagens até lugares inacessíveis pela superfície.',
                beneficio: 'BENEFÍCIO: Bônus igual ao seu Tier em Testes de Força para escavar, perfurar terrenos e romper barreiras naturais.\n\n1x/Cena, gaste 1 Ação e 1 Energia para escavar e percorrer 1 categoria de alcance através de terra, areia ou escombros soltos, emergindo numa área acessível. Rocha sólida, estruturas reforçadas e metal ainda exigem Testes.'
            }
        ]
    }
};

/* Inglês: mesmos ids, aptidões e regras; textos do livro */
const BIOLOGIA_EN_LISTA = Object.fromEntries(
    Object.entries(BIOLOGIA_PT).map(([id, b]) => {
        const en = BIOLOGIA_EN[id];
        return [
            id,
            {
                ...b,
                ...(en.notaAptidoes && { notaAptidoes: en.notaAptidoes }),
                percepcaoUnica: en.percepcaoUnica,
                complicacoes: en.complicacoes.map(([titulo, descricao]) => ({ titulo, descricao })),
                caminhosEvolutivos: b.caminhosEvolutivos.map((c, i) => {
                    const [titulo, descricao, beneficio] = en.caminhos[i];
                    return { ...c, tag: c.tag.replace('CAMINHO //', 'PATH //').replace(/\(CLADO (.+)\)$/, '($1 CLADE)'), titulo, descricao, beneficio };
                })
            }
        ];
    })
);

export let BIOLOGIA_ESPECIES = BIOLOGIA_PT;
aoTrocarIdioma(idioma => {
    BIOLOGIA_ESPECIES = idioma === 'en' ? BIOLOGIA_EN_LISTA : BIOLOGIA_PT;
});

export function obterBiologia(planetaId) {
    return BIOLOGIA_ESPECIES[planetaId] || BIOLOGIA_ESPECIES.terra;
}
