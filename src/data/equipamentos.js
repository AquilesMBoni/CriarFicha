/* =========================================================
   ARMAS & EQUIPAMENTOS — QuickStart, p. 72–73
   Comprados com PAX na criação ou entre Episódios.
   slotFicha: em qual campo da Hero Sheet o item aparece.
========================================================= */

export const EQUIPAMENTOS = [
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
