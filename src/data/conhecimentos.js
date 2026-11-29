/* =========================================================
   CONHECIMENTOS (SKILLS) — QuickStart, p. 69–71 • 4 PAX cada
   Sem o Conhecimento você ainda pode tentar o Teste, mas com
   Desvantagem. São 12 no livro (a Hero Sheet lista 11 e deixa
   o Tech de fora — ele vem do bônus do Tecnocérebro).
========================================================= */

const c = (id, nome, nomeEn, resumo, habilidades) => ({ id, nome, nomeEn, custo: 4, resumo, habilidades });

export const CONHECIMENTOS = [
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
