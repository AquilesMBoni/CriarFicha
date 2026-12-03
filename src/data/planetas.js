/* =========================================================
   PLANETAS & ESPÉCIES DO QUICKSTART (MÓDULO 01 — MAPA GALÁCTICO)
   x / y: posição no disco da galáxia (0 a 1).
   cena3d: como o planeta aparece no dossiê (lib/efeitos/planeta3d.js)
     glb ou textura → superfície • nuvens, atmosfera, neve, fogo,
     lava, tempestade e sóis → efeitos ao redor do planeta.
========================================================= */

import { aoTrocarIdioma } from '@/lib/idioma';
import { PLANETAS_EN } from './especiesEn';

const PLANETAS_PT = [
    {
        id: 'terra',
        planeta: 'Terra (Earth)',
        especie: 'Humano (Human)',
        especieCurta: 'HUMANO',
        codigo: 'SISTEMA SOLAR',
        setor: 'SISTEMA SOLAR // SETOR LOCAL',
        cor: '#63c8ff',
        classeEsfera: 'terra',
        simbolo: '◎',
        x: 0.19,
        y: 0.6,
        descricaoEspecie: 'Se você está lendo isto, provavelmente é humano. O Homo sapiens do planeta Terra dispensa apresentações: sem poderes naturais, mas com adaptabilidade, criatividade e um talento enorme para se meter em encrenca intergaláctica.',
        descricaoPlaneta: 'A Terra é um planeta rochoso localizado no Sistema Solar, com grande diversidade de ambientes naturais, incluindo oceanos, florestas, desertos, montanhas e regiões polares.\n\nÉ o mundo natal da humanidade e abriga diversas formas de vida.',
        imagemPlaneta: '/img/planetas/terra.webp',
        cena3d: {
            glb: '/modelos_3d/Terra.glb',
            nuvens: { textura: '/img/planetas/terra_nuvens.webp', velocidade: 0.0016, raio: 1.028 },
            atmosfera: { cor: '#6fc3ff', forca: 0.9 }
        },
        imagemEspecie: '/img/racas/Humano.webp',
        imagemEspecieAlbedo: '/img/racas/Humano_Albedo.webp',
        designacao: 'FORMA BASE // HUMANO'
    },
    {
        id: 'kylmyys',
        planeta: 'Kylmyys',
        especie: 'Necrofrigiano (Necrofriggian)',
        especieCurta: 'NECROFRIGIANO',
        codigo: 'SISTEMA KYLMYYS',
        setor: 'SETOR KYLMYYS // REGIÃO GLACIAL',
        cor: '#8be8ff',
        classeEsfera: 'kylmyys',
        simbolo: '❄',
        x: 0.39,
        y: 0.29,
        descricaoEspecie: 'Parecidos com mariposas (um inseto nativo da Terra), os Necrofrigianos são humanoides do planeta gelado Kylmyys. Têm habilidades naturais como manipular gelo, ficar intangíveis e voar com suas asas segmentadas.\n\nMuitos parecem (adivinhou!) frios e distantes, mas têm um forte senso de comunidade.',
        descricaoPlaneta: 'Kylmyys é associado aos Necrofrigianos e apresenta condições extremamente frias, compatíveis com as características biológicas da espécie.',
        imagemPlaneta: '/img/planetas/kylmyys.webp',
        cena3d: {
            glb: '/modelos_3d/Kylmyys.glb',
            nuvens: { textura: '/img/planetas/kylmyys_nuvens.webp', velocidade: 0.0022, duplas: true, raio: 1.03, opacidade: 0.6 },
            neve: { quantidade: 1400 },
            atmosfera: { cor: '#bff0ff', forca: 1 },
            luz: { cor: '#e6f7ff', intensidade: 1.5 }
        },
        imagemEspecie: '/img/racas/Necrofigiano.webp',
        imagemEspecieAlbedo: '/img/racas/Necrofigiano_Albedo.webp',
        designacao: 'FORMA BASE // NECROFRIGIANO'
    },
    {
        id: 'khoros',
        planeta: 'Khoros',
        especie: 'Tetramando (Tetramand)',
        especieCurta: 'TETRAMANDO',
        codigo: 'SISTEMA KHOROS',
        setor: 'SETOR KHOROS // ZONA DE ALTO RISCO',
        cor: '#ff9b64',
        classeEsfera: 'khoros',
        simbolo: '✦',
        x: 0.57,
        y: 0.68,
        descricaoEspecie: 'Forte. Forte. Forte. Forte. Talvez essa seja a descrição mais precisa dos nativos de Khoros: os Tetramandos.\n\nVindos de uma cultura que valoriza a força acima de tudo, esses humanoides musculosos de quatro braços vão te dar quatro socos primeiro e fazer perguntas depois.',
        descricaoPlaneta: 'Khoros é o planeta natal dos Tetramandos. É conhecido por abrigar ambientes hostis e criaturas selvagens, sendo associado a uma cultura que valoriza força e capacidade de combate.',
        imagemPlaneta: '/img/planetas/khoros.webp',
        cena3d: {
            glb: '/modelos_3d/Korros.glb',
            atmosfera: { cor: '#ff9b64', forca: 0.7 }
        },
        imagemEspecie: '/img/racas/Tetramando.webp',
        imagemEspecieAlbedo: '/img/racas/Tetramando_Albedo.webp',
        designacao: 'FORMA BASE // TETRAMANDO'
    },
    {
        id: 'pyros',
        planeta: 'Pyros',
        especie: 'Pyronita (Pyronite)',
        especieCurta: 'PYRONITA',
        codigo: 'SISTEMA PYROS',
        setor: 'SETOR PYROS // REGIÃO VULCÂNICA',
        cor: '#ff9a35',
        classeEsfera: 'pyros',
        simbolo: '✹',
        x: 0.79,
        y: 0.38,
        descricaoEspecie: 'Os Pyronitas são seres de magma, a própria personificação da termodinâmica.\n\nPara eles, a energia térmica é mais do que um fenômeno físico: é um modo de vida, um conceito filosófico que guia toda a existência. Para quem vê de fora, porém, podem parecer pouco mais que chamas ambulantes.',
        descricaoPlaneta: 'O planeta-estrela Pyros é tão ardente quanto seus habitantes, os Pyronitas. É um ambiente de natureza extremamente quente, associado a atividades vulcânicas e condições de temperatura elevadíssimas.',
        imagemPlaneta: '/img/planetas/pyros.webp',
        cena3d: {
            glb: '/modelos_3d/Pyros.glb',
            lava: { cor: '#ff5a12', minimo: 0.35, variacao: 0.6 },
            fogo: { quantidade: 700 },
            atmosfera: { cor: '#ff6a1a', forca: 1.1, raio: 1.17, potencia: 2.4 },
            luz: { cor: '#ffd2a0', intensidade: 1.3 }
        },
        imagemEspecie: '/img/racas/Pyronita.webp',
        imagemEspecieAlbedo: '/img/racas/Pyronita_Albedo.webp',
        designacao: 'FORMA BASE // PYRONITA'
    },
    {
        id: 'kinet',
        planeta: 'Kinet',
        especie: 'Kinecelerano (Kineceleran)',
        especieCurta: 'KINECELERANO',
        codigo: 'SISTEMA KINET',
        setor: 'SETOR KINET // ZONA DE TEMPESTADES ELÉTRICAS',
        cor: '#00e5ff',
        classeEsfera: 'kinet',
        simbolo: '⚡',
        x: 0.85,
        y: 0.72,
        descricaoEspecie: 'Os Kineceleranos são uma espécie reptiliana de pele azul capaz de acelerar sem atrito graças às rodas naturais presas aos pés — algumas das criaturas mais rápidas do universo.',
        descricaoPlaneta: 'Kinet é tão acelerado quanto seus nativos: tempestades e outros perigos climáticos surgem num piscar de olhos (humano).\n\nPara enfrentar seu ambiente hostil, os jovens Kineceleranos participam de uma tradição conhecida como Running of the Gauntlet, na qual precisam atravessar terrenos perigosos em alta velocidade para recuperar os planadores utilizados nos pés.',
        imagemPlaneta: '/img/planetas/kinet.webp',
        cena3d: {
            glb: '/modelos_3d/Kinet.glb',
            nuvens: { textura: '/img/planetas/kinet_tempestade.webp', velocidade: 0.0042, duplas: true, raio: 1.03, reflexo: 0 },
            tempestade: true,
            atmosfera: { cor: '#4fd2ff', forca: 0.95 },
            luz: { cor: '#cfe9ff', intensidade: 1.2 },
            exposicao: 1.0
        },
        imagemEspecie: '/img/racas/Kinecelerano.webp',
        imagemEspecieAlbedo: '/img/racas/Kinecelerano_Albedo.webp',
        designacao: 'FORMA BASE // KINECELERANO'
    },
    {
        id: 'galvan-prime',
        planeta: 'Galvan Prime',
        especie: 'Galvaniano (Galvan)',
        especieCurta: 'GALVANIANO',
        codigo: 'SISTEMA GALVAN',
        setor: 'SETOR GALVAN // POLO CIENTÍFICO GALÁCTICO',
        cor: '#7ce850',
        classeEsfera: 'galvan-prime',
        simbolo: '◈',
        x: 0.51,
        y: 0.14,
        descricaoEspecie: 'Nativos de Galvan Prime, os Galvanianos são a personificação do que os humanos imaginam quando pensam em homenzinhos cinzentos. Ênfase em "inho".\n\nMas não se engane com o tamanho: o intelecto deles está tão além da compreensão humana que explicar a diferença entre um Galvaniano comum e o humano mais inteligente seria perda de tempo.',
        descricaoPlaneta: 'Galvan Prime é conhecido por abrigar algumas das mentes mais brilhantes da galáxia.\n\nO planeta também possui um banco de DNA contendo informações genéticas de diversas espécies alienígenas, tornando-se um importante centro de pesquisa genética e conhecimento científico do universo.',
        imagemPlaneta: '/img/planetas/galvan_prime.webp',
        cena3d: {
            glb: '/modelos_3d/Galvan.glb',
            atmosfera: { cor: '#7ce850', forca: 0.75 }
        },
        imagemEspecie: '/img/racas/Galvaniano.webp',
        imagemEspecieAlbedo: '/img/racas/Galvaniano_Albedo.webp',
        designacao: 'FORMA BASE // GALVANIANO'
    },
    {
        id: 'solumbra',
        planeta: 'Solumbra',
        especie: 'Auguraviano (Auguravian)',
        especieCurta: 'AUGURAVIANO',
        codigo: 'SISTEMA SOLUMBRA',
        setor: 'SISTEMA BINÁRIO RAEL & DOHM // FLORESTAS DE SOLUMBRA',
        cor: '#f2c94c',
        classeEsfera: 'solumbra',
        simbolo: '♪',
        x: 0.34,
        y: 0.83,
        novo: true,
        descricaoEspecie: 'Os Auguravianos (que muitos conhecem como a espécie do Kickin Hawk) são aves sapientes divididas em seis grandes grupos, os Sophorniths — "pássaros sábios" ou "pássaros pensantes".\n\nOs Spurianthropes ("Spurian") são robustos e não voam, com pernas musculosas, garras e esporões formidáveis; os Minimus ("Minus") descendem de rapinas noturnas e dominam a observação acústica e o movimento silencioso; os Cantavians ("Canta") têm flexibilidade vocal impressionante e reproduzem quase qualquer som.',
        descricaoPlaneta: 'Solumbra é coberto por florestas com árvores de mais de um quilômetro e meio de altura, iluminadas por dois sóis: Rael, o sol dourado, e Dohm, a estrela escura.\n\nA cada cerca de vinte anos terrestres o equilíbrio entre os dois muda e o planeta passa pelo Mazahir, a Maré-Canção: florestas despertam ou adormecem, populações inteiras migram, territórios trocam de mãos e bilhões de criaturas começam a cantar, dos galhos mais altos às raízes mais profundas.',
        imagemPlaneta: '/img/planetas/solumbra.webp',
        /* Sem .glb: superfície gerada a partir de uma textura procedural */
        cena3d: {
            textura: '/img/planetas/solumbra_mapa.webp',
            nuvens: { textura: '/img/planetas/solumbra_nuvens.webp', velocidade: 0.0009, raio: 1.018 },
            atmosfera: { cor: '#c8f56a', forca: 0.85, raio: 1.16 },
            luz: { cor: '#ffd36a', intensidade: 2.6, ambiente: 0.2, secundaria: '#8a5cff', intensidadeSecundaria: 1.15 },
            sois: [
                { cor: '#ffd36a', tamanho: 2.6, x: -4.2, y: 2.6 },
                { cor: '#8a5cff', tamanho: 1.6, x: 4.4, y: -2.2 }
            ]
        },
        imagemEspecie: '/img/racas/Auguraviano.webp',
        imagemEspecieAlbedo: '/img/racas/Auguraviano_Albedo.webp',
        designacao: 'FORMA BASE // AUGURAVIANO (CLADO SPURIAN)'
    },
    /* PLANETA SECRETO: só aparece no mapa depois de achar as 5 cartas de sumô (ver data/cartasSumo.js).
       Espécie criada para o site (não está no livro). */
    {
        id: 'arburia',
        planeta: 'Arburia',
        especie: 'Pelarota Arburiano (Arburian Pelarota)',
        especieCurta: 'PELAROTA',
        codigo: 'SISTEMA ARBURIA',
        setor: 'SETOR ARBURIA // DESTROÇOS DE UM MUNDO PERDIDO',
        cor: '#f2b632',
        classeEsfera: 'arburia',
        simbolo: '●',
        x: 0.13,
        y: 0.3,
        secreto: true,
        descricaoEspecie: 'Os Pelarotas Arburianos são uma espécie originária do planeta Arburia, um mundo que foi destruído. São criaturas robustas, de corpo predominantemente branco, com a região superior preta e placas naturais de blindagem amarela distribuídas pelas costas, ombros e braços.\n\nSua capacidade de transformar o corpo numa esfera permite alcançar altas velocidades, ricochetear em superfícies e resistir a impactos extraordinários. São naturalmente pacíficos e usam essas características principalmente para defesa e sobrevivência.',
        descricaoPlaneta: 'Arburia era o planeta natal dos Pelarotas Arburianos e foi destruído. Os sobreviventes da espécie vivem hoje espalhados pela galáxia.',
        tagMundo: 'MUNDO NATAL // DESTRUÍDO',
        /* Sem modelo 3D: o "planeta" é a própria carta de sumô dourada */
        imagemPlaneta: '/img/carta_sumo.webp',
        cartaSumo: true,
        imagemEspecie: '/img/racas/Pelarota.webp',
        imagemEspecieAlbedo: '/img/racas/Pelarota_Albedo.webp',
        designacao: 'FORMA BASE // PELAROTA ARBURIANO'
    }
];

const PLANETAS_EN_LISTA = PLANETAS_PT.map(p => ({ ...p, ...PLANETAS_EN[p.id] }));

export let PLANETAS = PLANETAS_PT;
aoTrocarIdioma(idioma => {
    PLANETAS = idioma === 'en' ? PLANETAS_EN_LISTA : PLANETAS_PT;
});

/* Planetas visíveis no mapa: o secreto só entra depois de desbloqueado. */
export function planetasVisiveis(arburiaDesbloqueado) {
    return PLANETAS.filter(p => !p.secreto || arburiaDesbloqueado);
}

export function obterPlaneta(id) {
    return PLANETAS.find(p => p.id === id) || null;
}

/* Imagem da espécie conforme o tema: no modo Albedo usa a versão do Albedo, quando existir. */
export function imagemEspecieDoTema(planeta, modoAlbedo) {
    return (modoAlbedo && planeta?.imagemEspecieAlbedo) || planeta?.imagemEspecie || null;
}

/* Todas as imagens usadas no módulo Origem (pré-carregadas na viagem espacial). */
export const ASSETS_ORIGEM = PLANETAS_PT.filter(p => !p.secreto).flatMap(p => [p.imagemPlaneta, p.imagemEspecie]).filter(Boolean);
