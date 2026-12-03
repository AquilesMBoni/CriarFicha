/* =========================================================
   CONHECIMENTOS (SKILLS) — QuickStart, p. 69–71 • 4 PAX cada
   Sem o Conhecimento você ainda pode tentar o Teste, mas com
   Desvantagem. São 12 no livro (a Hero Sheet lista 11 e deixa
   o Tech de fora — ele vem do bônus do Tecnocérebro).
========================================================= */

import { aoTrocarIdioma } from '@/lib/idioma';

const c = (id, nome, nomeEn, resumo, habilidades) => ({ id, nome, nomeEn, custo: 4, resumo, habilidades });

const CONHECIMENTOS_PT = [
    c('acrobacias', 'Acrobacias', 'Acrobatics', 'Você praticamente "voa" por espaçoportos e cidades: saltar estruturas alienígenas, escalar paredes e manobras ágeis fazem parte do seu dia.', [
        'Escalada e Salto: Vantagem ao escalar superfícies verticais, pular entre telhados ou fazer manobras acrobáticas.',
        'Salto Acrobático (1x/Episódio): sucesso automático numa façanha incrível de salto ou acrobacia aérea.',
        'Corrida Livre: ao atravessar uma área cheia de obstáculos urbanos ou estruturais, reduza a Tensão em 5.'
    ]),
    c('tecnologia-alienigena', 'Tecnologia Alienígena', 'Alien Tech', 'Engenharia não terrestre de cabo a rabo, dos eletrônicos comuns da Terra às obras-primas Galvanianas ou Techadon de Nível 20.', [
        'Perícia em Engenharia: Vantagem ao consertar naves danificadas ou desarmar detonadores de alta tecnologia.',
        'Sobrecarga Improvisada (1x/Episódio): sucesso automático ao burlar uma tranca alienígena complexa ou consertar um dispositivo no improviso.',
        'Maestria de Alto Nível: ao analisar, operar ou fazer engenharia reversa em tecnologia alienígena desconhecida, reduza a Tensão em 5.'
    ]),
    c('astronavegacao', 'Astronavegação', 'Astro-Navigation', 'Rotas de salto hiperespacial, mecânica orbital e a geografia perigosa do Vácuo Nulo.', [
        'Navegação Cósmica: Vantagem ao traçar coordenadas de hiperpropulsão, navegar anomalias espaciais ou sobreviver em gravidade zero.',
        'Atalho do Vácuo Nulo (1x/Episódio): sucesso automático ao localizar uma fenda espacial, portal de salto ou saída dimensional.',
        'Instinto de Viajante Espacial: ao calcular reentrada atmosférica ou evitar perigos do espaço profundo (asteroides, erupções solares), reduza a Tensão em 5.'
    ]),
    c('primeiros-socorros', 'Primeiros Socorros', 'Emergency First Aid', 'Medicina de campo: remendar aliados feridos e tratar ferimentos no meio da luta.', [
        'Perícia Médica: Vantagem ao tratar ferimentos físicos, estabilizar aliados ou fazer triagem de civis.',
        'Salva-Vidas (1x/Episódio): sucesso automático num Teste para estabilizar um aliado ou civil morrendo ou Derrotado numa crise.',
        'Triagem em Massa: ao tratar vítimas civis ou traumas ambientais em Cenas de Resgate, reduza a Tensão em 5.'
    ]),
    c('historia-galactica', 'História Galáctica', 'Galactic History', 'Anos debruçado sobre mapas estelares antigos, civilizações perdidas, guerras cósmicas e artefatos lendários.', [
        'Perícia Histórica: Vantagem ao lembrar história alienígena obscura, mitos planetários ou a origem de relíquias.',
        'Descoberta Arquivística (1x/Episódio): sucesso automático ao decifrar uma inscrição antiga, mapa estelar histórico ou enigma precursor.',
        'Análise de Ruínas: ao investigar monumentos, templos perdidos ou complexos de ruínas alienígenas, reduza a Tensão em 5.'
    ]),
    c('investigacao', 'Investigação', 'Investigation', 'Nada passa despercebido: você reconstrói uma cena de crime e segue rastros fracos de energia por quarteirões.', [
        'Perícia Dedutiva: Vantagem ao analisar uma cena de crime, procurar pistas ocultas ou rastrear energia residual.',
        'Dedução Eureca (1x/Episódio): sucesso automático ao montar um mistério complexo ou descobrir uma pista vital escondida num Local.',
        'Reconstrução de Impacto: ao examinar queimaduras, marcas de ácido ou destroços para deduzir a espécie ou arma responsável, reduza a Tensão em 5.'
    ]),
    c('pilotagem', 'Pilotagem', 'Piloting', 'Coloque você nos controles de qualquer coisa — hover-motos, cargueiros Taydenitas, caças dos Encanadores, até naves capitais — e você pilota.', [
        'Maestria em Voo e Direção: Vantagem em manobras evasivas em alta velocidade, acrobacias de combate aéreo ou fugas.',
        'Manobra de Ás (1x/Episódio): uma acrobacia aérea impossível (voar por um cânion estreito, desviar de uma salva de mísseis) com sucesso automático.',
        'Perseguição em Alta Velocidade: ao perseguir um veículo inimigo ou fugir por céus urbanos lotados, reduza a Tensão em 5.'
    ]),
    c('subterfugio', 'Subterfúgio', 'Subterfuge', 'Esgueirar-se nas sombras, abrir fechaduras, passar por sensores alienígenas e escapar de algemas dos Encanadores é natural para você.', [
        'Perícia Furtiva: Vantagem para passar por guardas, abrir fechaduras ou plantar rastreadores sem ser notado.',
        'Escapada Fantasma (1x/Episódio): sucesso automático ao escapar de algemas, agarrões ou teias adesivas.',
        'Infiltração nas Sombras: ao burlar grades de segurança, seguir um suspeito ou navegar cofres restritos de espaçoportos, reduza a Tensão em 5.'
    ]),
    c('sobrevivencia', 'Sobrevivência', 'Survival', 'Caçar, rastrear e sobreviver em qualquer lugar, de tundras congeladas a mundos mortais como Vulpin.', [
        'Perícia Selvagem: Vantagem ao rastrear feras alienígenas, achar água limpa em mundos desconhecidos ou armar armadilhas.',
        'Sobrevivência Extrema (1x/Episódio): sucesso automático num Teste para atravessar um perigo ambiental severo (pântanos tóxicos, cinzas vulcânicas, terremotos).',
        'Navegação em Mundo Mortal: ao suportar temperaturas planetárias extremas ou rastrear uma presa por biomas selvagens, reduza a Tensão em 5.'
    ]),
    c('tech', 'Tech', 'Tech', 'Especialista em eletrônica, programação e dispositivos avançados: hackear, consertar e montar gadgets de última hora.', [
        'Hacker: com as ferramentas certas, Vantagem em Testes para hackear sistemas e quebrar códigos.',
        'Engenharia Reversa: gaste uma Cena estudando um item tecnológico para entender como ele funciona.',
        'Gadgeteiro: no início de cada Episódio, escolha um Gadget. Você o carrega até o fim do Episódio.'
    ]),
    c('xenobiologia', 'Xenobiologia', 'Xenobiology', 'A anatomia e a genética de milhares de espécies alienígenas pelo Omniverso.', [
        'Perícia Anatômica: Vantagem ao analisar a estrutura biológica de uma espécie, tratar um aliado não humano em campo ou sintetizar antídotos.',
        'Avanço Diagnóstico (1x/Episódio, num Interlúdio): sucesso automático num Teste para neutralizar um mutagênico, parasita alienígena ou toxina química.',
        'Compreensão da Espécie: ao analisar uma ameaça alienígena conhecida para achar sua Complicação natural ou ponto fraco biológico, reduza a Tensão em 5.'
    ]),
    c('xenodiplomacia', 'Xenodiplomacia', 'Xeno-Diplomacy', 'Você sabe conversar com praticamente qualquer espécie, entende os códigos de jurisdição dos Encanadores e acalma impasses planetários.', [
        'Perícia Pacificadora: Vantagem ao apaziguar impasses entre espécies hostis, persuadir monarcas alienígenas ou recitar protocolos de setor.',
        'Quebra de Tratado (1x/Episódio): sucesso automático ao convencer autoridades alienígenas hostis ou oficiais Encanadores a dar imunidade ou autorização temporária ao esquadrão.',
        'Controle de Multidões: ao acalmar civis em pânico durante invasões globais ou riscos biológicos, reduza a Tensão em 5.'
    ])
];

/* Texto original do livro (inglês) */
const EN = {
    acrobacias: ['You practically "fly" through spaceports and cities. Jumping over alien structures, climbing walls, and pulling off agile moves are just part of your day.', [
        'Scaling & Vaulting: when climbing vertical surfaces, jumping between rooftops, or performing acrobatic maneuvers, gain Advantage on your Test.',
        'Acrobatic Leap: once per Episode, get an automatic success by performing an incredible jumping or aerial stunt.',
        'Freerunning: when crossing an area filled with urban or structural obstacles, reduce the Tension by 5.'
    ]],
    'tecnologia-alienigena': ['You know non-terrestrial engineering inside and out, from everyday Earth electronics up to Level 20 Galvan or Techadon masterworks.', [
        'Engineering Expertise: gain Advantage when repairing damaged starships or disarming high-tech explosive triggers.',
        'Jury-Rig Overclock: once per Episode, get an automatic success when bypassing a complex alien security lock or repairing a device on the fly.',
        'High-Level Mastery: when analyzing, operating, or reverse-engineering unfamiliar alien technology, reduce the Tension by 5.'
    ]],
    astronavegacao: ['You know space: hyperdrive jump routes, orbital mechanics, and the dangerous geography of the Null Void.', [
        'Cosmic Navigation: gain Advantage when plotting hyper-drive coordinates, navigating spatial anomalies, or surviving in zero-gravity.',
        'Null Void Shortcut: once per Episode, get an automatic success when locating a spatial rift, jump-gate, or dimensional exit route.',
        "Space-Farer's Instinct: when calculating atmospheric re-entry or avoiding deep-space hazards (asteroid fields, solar flares), reduce the Tension by 5."
    ]],
    'primeiros-socorros': ['You know field medicine: patching up wounded squadmates and treating injuries in the middle of a fight.', [
        'Medical Expertise: gain Advantage when treating physical wounds, stabilizing squadmates, or performing field triage on civilians.',
        'Lifesaver: once per Episode, get an automatic success on a Test to stabilize a dying or Defeated ally or civilian during a crisis.',
        'Mass Triage: when treating civilian casualties or environmental trauma during Rescue Scenes, reduce the Tension by 5.'
    ]],
    'historia-galactica': ["You've spent years poring over ancient star charts, lost civilizations, cosmic wars, and legendary alien artifacts.", [
        'Historical Expertise: gain Advantage when recalling obscure alien history, ancient planetary myths, or relic origins.',
        'Archival Breakthrough: once per Episode, get an automatic success when deciphering an ancient inscription, historical star map, or precursor puzzle.',
        'Ruins Analysis: when investigating ancient alien monuments, lost temples, or ruin complexes, reduce the Tension by 5.'
    ]],
    investigacao: ['Nothing gets past you. You can reconstruct a crime scene and follow faint energy scorches across city blocks.', [
        'Deductive Expertise: gain Advantage when analyzing a crime scene, searching for hidden clues, or tracking residual energy trails.',
        'Eurekan Deduction: once per Episode, get an automatic success when piecing together a complex mystery or discovering a vital hidden clue.',
        'Blast Reconstruction: when inspecting scorch marks, acid burns, or wreckage to deduce the species or weapon responsible, reduce the Tension by 5.'
    ]],
    pilotagem: ['Put you behind the controls of anything (hover-cycles, Taydenite haulers, Plumber jet-fighters, even capital starships) and you can fly it.', [
        'Flight & Drive Mastery: gain Advantage on high-speed evasive maneuvers, dogfight stunts, or outrunning pursuers.',
        'Ace Stunt: once per Episode, perform an impossible aerial stunt (like flying through a narrow canyon or dodging a missile salvo) with an automatic success.',
        'High-Speed Chase: when pursuing an enemy vehicle or escaping through crowded city skies, reduce the Tension by 5.'
    ]],
    subterfugio: ['Sneaking through shadows, picking locks, getting past alien motion sensors, and slipping out of Plumber cuffs come naturally to you.', [
        'Covert Expertise: gain Advantage when sneaking past guards, picking locks, or planting tracking bugs unnoticed.',
        'Ghost Slip: once per Episode, get an automatic success when escaping from cuffs, grapples, or adhesive web traps.',
        'Shadow Infiltration: when bypassing security grids, tailing a suspect, or navigating restricted spaceport vaults, reduce the Tension by 5.'
    ]],
    sobrevivencia: ['You can hunt, track, and survive anywhere, from frozen tundras to deadly death-worlds like Vulpin.', [
        'Wilderness Expertise: gain Advantage when tracking wild alien beasts, finding clean water on uncharted worlds, or setting snares.',
        'Apex Survival: once per Episode, get an automatic success on a Test to get through a severe environmental hazard (toxic swamps, volcanic ash, earthquakes).',
        'Death-World Navigation: when enduring extreme planetary temperatures or tracking quarry across wild biomes, reduce the Tension by 5.'
    ]],
    tech: ["You're an expert in electronics, programming, and advanced devices. You know how to hack, fix, and build last-minute gadgets.", [
        'Hacker: with the right tools, gain Advantage on Tests to hack systems and break codes.',
        'Reverse Engineering: spend a Scene studying a technological item to understand how it works.',
        'Gadgeteer: at the start of each Episode, choose a Gadget. You carry it until the end of the Episode.'
    ]],
    xenobiologia: ['You know the anatomy and genetics of thousands of alien species across the Omniverse.', [
        "Anatomical Expertise: gain Advantage when analyzing a species' biology, field-treating a non-human squadmate, or synthesizing antivenoms.",
        'Diagnostic Breakthrough: once per Episode, during an Interlude, get an automatic success on a Test to neutralize a mutagen, alien parasite, or chemical toxin.',
        'Species Insight: when analyzing a known alien threat to pinpoint its Complication or biological weak point, reduce the Tension by 5.'
    ]],
    xenodiplomacia: ['You know how to talk to just about any species, understand Plumber jurisdiction codes, and can calm down planetary standoffs.', [
        'Peacekeeping Expertise: gain Advantage when de-escalating standoffs between hostile species, persuading alien monarchs, or reciting sector protocol.',
        'Treaty Override: once per Episode, get an automatic success when persuading hostile alien authorities or Plumber officers to grant your squad temporary immunity or clearance.',
        'Crowd De-escalation: when calming panicked civilian crowds during global invasions or bio-hazards, reduce the Tension by 5.'
    ]]
};

const CONHECIMENTOS_EN = CONHECIMENTOS_PT.map(k => ({ ...k, nome: k.nomeEn, resumo: EN[k.id][0], habilidades: EN[k.id][1] }));

export let CONHECIMENTOS = CONHECIMENTOS_PT;
aoTrocarIdioma(idioma => {
    CONHECIMENTOS = idioma === 'en' ? CONHECIMENTOS_EN : CONHECIMENTOS_PT;
});
