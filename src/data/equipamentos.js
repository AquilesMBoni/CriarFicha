/* =========================================================
   ARMAS & EQUIPAMENTOS — QuickStart, p. 72–73
   Comprados com PAX na criação ou entre Episódios.
   slotFicha: em qual campo da Hero Sheet o item aparece.
========================================================= */

import { aoTrocarIdioma } from '@/lib/idioma';

const EQUIPAMENTOS_PT = [
    {
        id: 'plumber-badge',
        nome: 'Distintivo de Encanador',
        nomeEn: 'Plumber Badge',
        custo: 0,
        slotFicha: 'gadgets',
        tipo: 'Padrão dos Encanadores (0 PAX para afiliados)',
        desc: 'O distintivo em forma de estrela: tradutor universal, comunicador criptografado do esquadrão e localizador de longo alcance. Também projeta um mapa holográfico do Local ou dispara um sinal de emergência dos Encanadores. Você é um Encanador: sai de graça.'
    },
    {
        id: 'blaster',
        nome: 'Blaster',
        nomeEn: 'Blaster',
        custo: 1,
        slotFicha: 'armaPrimaria',
        tipo: 'Arma Padrão de Longo Alcance',
        desc: '+1 nas jogadas de Ataque a alcance Próximo, 1d6 de dano de Energia. Troque entre plasma letal e atordoamento como Ação Livre.'
    },
    {
        id: 'energy-cuffs',
        nome: 'Algemas de Energia',
        nomeEn: 'Energy Cuffs',
        custo: 1,
        slotFicha: 'gadgets',
        tipo: 'Contenção Tática • 3 cargas/Episódio',
        desc: '1 carga + 1 Ação: prenda um alvo Adjacente ou Próximo (Imobilizado; Teste Difícil de Força ou Agilidade para escapar). Contra quem resiste, exige acerto corpo a corpo ou Agarrão. Cada tentativa de forçar as algemas causa 1d6 de dano Elétrico.'
    },
    {
        id: 'holo-viewer',
        nome: 'Holovisor',
        nomeEn: 'Holo-Viewer',
        custo: 1,
        slotFicha: 'gadgets',
        tipo: 'Ferramenta de Infiltração • 3 cargas/Episódio',
        desc: '1 carga: holograma 3D de distração (inimigos a alcance Próximo precisam passar num Teste Desafiador de Mente, Tensão 15, ou gastam o próximo ataque nele). Ou 1 carga: Vantagem num Teste de Hack contra uma tranca eletrônica.'
    },
    {
        id: 'id-mask',
        nome: 'Máscara de Identidade',
        nomeEn: 'ID Mask',
        custo: 1,
        slotFicha: 'gadgets',
        tipo: 'Gadget • 1 Ação • 3 cargas/Episódio',
        desc: 'Disfarce de luz sólida que muda aparência, pele e voz: Vantagem em Subterfúgio e Testes sociais com o disfarce. 1 carga dura uma Cena inteira. Engana olhos e ouvidos, mas quem te tocar sente sua forma real.'
    },
    {
        id: 'magno-traction-boots',
        nome: 'Botas de Tração Magnética',
        nomeEn: 'Magno-Traction Boots',
        custo: 2,
        slotFicha: 'armadura',
        tipo: 'Equipamento Tático • Passivo',
        desc: 'Solas magnéticas para cascos de nave e bases em asteroides. Imune à desorientação de gravidade zero e a ser empurrado por vento ou gravidade; andar em paredes de metal não conta como Terreno Difícil.'
    },
    {
        id: 'uv-sun-burst-flare',
        nome: 'Sinalizador Solar UV',
        nomeEn: 'UV Sun-Burst Flare',
        custo: 1,
        slotFicha: 'gadgets',
        tipo: 'Gadget • 1 Ação • 3 cargas/Episódio',
        desc: 'Granada de clarão ultravioleta a alcance Próximo: quem for pego passa num Teste Desafiador de Agilidade ou Resistência ou fica Cego por 1 rodada. Criaturas intangíveis ou invisíveis voltam a ser vistas e perdem a camuflagem.'
    }
];

/* Texto original do livro (inglês): [tipo, descrição] */
const EN = {
    'plumber-badge': ['Standard Plumber Issue (0 PAX for affiliated Heroes)', "The iconic star-shaped badge: universal translator, encrypted squad comm-link, and long-range locator in one. It can also project a holographic map of the Location or send out an emergency Plumber beacon. You're a Plumber, so it's free."],
    blaster: ['Standard Long-Range Weapon', 'Grants +1 to Attack rolls at Near range, dealing 1d6 Energy damage. Switch between lethal plasma and non-lethal stun as a Free Action.'],
    'energy-cuffs': ['Tactical Restraint • 3 charges/Episode', 'Spend 1 Charge as an Action to cuff a target at Close or Near range (Immobilized; Hard Force or Agility Test to break free). Against an unwilling combatant it takes a successful melee hit or Grapple. Every attempt to force the cuffs deals 1d6 Electrical damage.'],
    'holo-viewer': ['Infiltration Tool • 3 charges/Episode', 'Spend 1 Charge to project a 3D hologram as a distraction (enemies at Near range must pass a Challenging Mind Test, Tension 15, or waste their next attack on it). Or spend 1 Charge to gain Advantage on a Hack Test against an electronic lock.'],
    'id-mask': ['Gadget • 1 Action • 3 charges/Episode', 'A hard-light disguise that changes your looks, skin, and voice: Advantage on Subterfuge and social Tests involving it. One Charge lasts a full Scene. It fools eyes and ears, but anyone who touches you can feel your real shape.'],
    'magno-traction-boots': ['Tactical Equipment • Passive', "Heavy magnetic soles built for ship hulls and asteroid bases. You're immune to zero-gravity disorientation and to being pushed around by wind or gravity, and walking up metal walls doesn't count as Difficult Terrain."],
    'uv-sun-burst-flare': ['Gadget • 1 Action • 3 charges/Episode', 'A flash-grenade of ultraviolet light across Near range: anyone caught in it must pass a Challenging Agility or Resistance Test or be Blinded for 1 round. Phased or invisible creatures are forced back into view and lose their cloaking.']
};

const EQUIPAMENTOS_EN = EQUIPAMENTOS_PT.map(e => ({ ...e, nome: e.nomeEn, tipo: EN[e.id][0], desc: EN[e.id][1] }));

export let EQUIPAMENTOS = EQUIPAMENTOS_PT;
aoTrocarIdioma(idioma => {
    EQUIPAMENTOS = idioma === 'en' ? EQUIPAMENTOS_EN : EQUIPAMENTOS_PT;
});
