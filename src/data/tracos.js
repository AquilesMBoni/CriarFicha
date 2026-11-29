/* =========================================================
   TRAÇOS — QuickStart, p. 71–72
   Básicos: 2 PAX • Intermediários: 4 PAX
   somenteEspecies: o Traço só pode ser escolhido por essas espécies.
========================================================= */

const t = (id, nome, nomeEn, tierTraco, desc, extra = {}) => ({ id, nome, nomeEn, tierTraco, custo: tierTraco === 'Básico' ? 2 : 4, desc, ...extra });

export const TRACOS = [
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
