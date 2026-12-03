/* =========================================================
   TRAÇOS — QuickStart, p. 71–72
   Básicos: 2 PAX • Intermediários: 4 PAX
   somenteEspecies: o Traço só pode ser escolhido por essas espécies.
========================================================= */

import { aoTrocarIdioma } from '@/lib/idioma';

const t = (id, nome, nomeEn, tierTraco, desc, extra = {}) => ({ id, nome, nomeEn, tierTraco, custo: tierTraco === 'Básico' ? 2 : 4, desc, ...extra });

const TRACOS_PT = [
    t('alien-companion', 'Companheiro Alienígena', 'Alien Companion', 'Básico', 'Um cadete leal, uma fera treinada ou um drone com IA te protege. Ele age na sua Iniciativa com 1 Ação própria, tem 1 Caixa de Condição e pode usar Ajudar ou atacar com seu Bônus de Ataque (1d6 de dano, do tipo que você escolher ao pegar o Traço).'),
    t('brave', 'Corajoso', 'Brave', 'Básico', 'Nada te assusta, nem horrores galácticos. Imune aos status Amedrontado e Abalado, e Vantagem em Testes de Espírito contra intimidação alienígena.'),
    t('insolent-quip', 'Tirada Insolente', 'Insolent Quip', 'Básico', '1x/Episódio, solte uma piada, tirada ou comentário sarcástico em personagem sobre o que está acontecendo. Se os outros jogadores rirem de verdade, você ganha Vantagem na próxima rolagem.'),
    t('public-hero', 'Herói Público', 'Public Hero', 'Básico', 'Sua marca de herói, vlogs ou streams te deixaram famoso. Vantagem em Testes sociais com quem te reconhece. 1x/Episódio, ao resolver uma crise ou resgatar civis em público, ganhe 1 Ponto de Herói.'),
    t('reckless-youth', 'Juventude Imprudente', 'Reckless Youth', 'Básico', 'Jovem, cabeça-dura e cheio de energia. 1x/Episódio, ao agir por impulso sem plano, Vantagem num Teste de Agilidade ou Força. Você também ganha +1 de Energia. Complicação: Desvantagem em Testes sociais para convencer autoridades adultas rígidas ou diplomatas.'),
    t('tiny-scale', 'Escala Minúscula', 'Tiny Scale', 'Básico', 'Sua espécie é naturalmente minúscula. +1 de Defesa e Vantagem em Testes de Agilidade para se esgueirar, esconder ou manter o equilíbrio. Só para Galvanianos ou outra espécie pequena.', { somenteEspecies: ['galvan-prime'] }),
    t('trusted-contact', 'Contato Confiável', 'Trusted Contact', 'Básico', 'Você tem um informante leal de outro mundo, um lojista da Cidade de Baixo ou um patrulheiro aposentado. 1x/Episódio, contate-o para informações cruciais, um item que não seja arma ou um esconderijo temporário, sem perguntas.'),
    t('undertown-regular', 'Frequentador da Cidade de Baixo', 'Undertown Regular', 'Básico', 'Você conhece cada beco, mercado de contrabando e bar clandestino dos submundos alienígenas. Vantagem em Testes para se orientar neles, comprar no mercado negro ou achar um esconderijo fora do radar.'),
    t('alien-utility-bag', 'Bolsa de Utilidades Alienígena', 'Alien Utility Bag', 'Intermediário', 'Uma bolsa de ferramentas especializadas: 3 cargas utilitárias por Episódio (dispositivo PEM, bomba de gel adesivo, sequenciador criptográfico, chamariz holográfico...), cada uma usada com uma Ação.'),
    t('catchphrase', 'Bordão', 'Catchphrase', 'Intermediário', 'Você tem um grito de guerra (tipo "É Hora do Herói!"). 1x/Episódio, grite seu bordão ao agir para ganhar 1 Ponto de Herói.'),
    t('heroic-bloodline', 'Linhagem Heroica', 'Heroic Bloodline', 'Intermediário', 'Filho, neto ou herdeiro genético de um campeão galáctico lendário. Vantagem em Testes sociais com autoridades intergalácticas e historiadores, e comece cada Episódio com 1 Ponto de Herói extra. O porém: inimigos que conhecem sua família vêm atrás de você primeiro.'),
    t('venerable-mentor', 'Mentor Venerável', 'Venerable Mentor', 'Intermediário', 'Um herói veterano, comandante aposentado ou estudioso Galvaniano cuida de você. 1x/Episódio, lembre um conselho dele para ganhar Vantagem num Teste ou remover um status mental (Confuso, Abalado ou Amedrontado).')
];

/* Texto original do livro (inglês) */
const DESC_EN = {
    'alien-companion': 'A loyal cadet, a trained alien beast, or an AI drone has your back. It acts on your Initiative with 1 Action of its own, has 1 Condition Box, and can take the Help action or attack using your Attack Bonus (1d6 damage of a type you choose when you take this Trait).',
    brave: "Nothing scares you, not even galactic horrors. You're immune to the Frightened and Shaken statuses, and you gain Advantage on Spirit Tests against alien intimidation.",
    'insolent-quip': "Once per Episode, crack an in-character joke, quip, or sarcastic remark about what's going on. If the other players genuinely laugh, gain Advantage on your next roll.",
    'public-hero': 'Your hero brand, vlogs, or streams have made you famous. Gain Advantage on social Tests with people who recognize you. Once per Episode, when you resolve a crisis or rescue civilians in public view, gain 1 Hero Point.',
    'reckless-youth': "You're young, headstrong, and full of reckless energy. Once per Episode, when you do something impulsive without a plan, gain Advantage on an Agility or Force Test. You also get +1 Energy. Complication: Disadvantage on social Tests to convince strict adult authorities or diplomats.",
    'tiny-scale': "Your species is naturally tiny. Gain +1 Defense, and Advantage on Agility Tests to sneak, hide, or keep your balance. Only for Galvans or another small species.",
    'trusted-contact': "You've got a loyal off-world informant, Undertown shopkeeper, or retired patrol officer. Once per Episode, contact them for crucial intel, an item that isn't a weapon, or a temporary safehouse, no questions asked.",
    'undertown-regular': 'You know every back alley, contraband market, and illegal speakeasy in alien underworlds. Gain Advantage on Tests to find your way around them, buy black-market goods, or locate an off-grid safehouse.',
    'alien-utility-bag': 'You carry a bag of specialized tools: 3 utility charges per Episode (such as an EMP device, adhesive gel bomb, cryptographic sequencer, or holographic decoy), each used as an Action.',
    catchphrase: 'You have a signature battle cry (like "It\'s Hero Time!"). Once per Episode, shout your catchphrase as you act to gain 1 Hero Point.',
    'heroic-bloodline': "You're the child, grandchild, or genetic heir of a legendary galactic champion. Gain Advantage on social Tests with intergalactic authorities and historians, and start every Episode with 1 extra Hero Point. The catch: enemies who know your family come after you first.",
    'venerable-mentor': 'A veteran hero, retired commander, or Galvan scholar is looking out for you. Once per Episode, remember their advice to gain Advantage on a Test or clear a mental status (Confused, Shaken, or Frightened).'
};
const TIER_EN = { Básico: 'Basic', Intermediário: 'Intermediary' };

const TRACOS_EN = TRACOS_PT.map(x => ({ ...x, nome: x.nomeEn, tierTraco: TIER_EN[x.tierTraco], desc: DESC_EN[x.id] }));

export let TRACOS = TRACOS_PT;
aoTrocarIdioma(idioma => {
    TRACOS = idioma === 'en' ? TRACOS_EN : TRACOS_PT;
});
