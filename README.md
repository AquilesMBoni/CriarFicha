> ⚠️ **AVISO IMPORTANTE — PROJETO INDEPENDENTE DE FÃ (NÃO OFICIAL)**
>
> O **CriarFicha** é uma iniciativa independente, gratuita e **sem fins lucrativos**, desenvolvida por um fã para a comunidade de RPG de mesa. **Este projeto não é oficial** e não possui vínculo comercial, parceria, patrocínio ou aprovação institucional da **Warner Bros. Discovery**, **Man of Action** ou **D20 Culture**.
>
> Todos os direitos sobre a franquia **Ben 10** e **Ben 10 Beyond: The Roleplaying Game** — incluindo nomes, marcas, personagens, espécies, planetas, conceitos e propriedades intelectuais — pertencem exclusivamente aos seus respectivos detentores de direitos (**Man of Action**, **Warner Bros. Discovery** e **D20 Culture**). Nenhum conteúdo deste site substitui os livros, materiais ou produtos oficiais do jogo.

---

<h1 align="center">CriarFicha — Ben 10 Beyond</h1>

<p align="center">
  Criador de fichas interativo feito de fã para a comunidade de <strong>Ben 10 Beyond: The Roleplaying Game</strong>,<br>
  com <strong>menu 3D do Omnitrix</strong>, <strong>mapa galáctico procedural</strong>, <strong>planetas 3D</strong> e <strong>PDF editável</strong>.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black">
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-0.183-000000?logo=threedotjs&logoColor=white">
  <img alt="model-viewer" src="https://img.shields.io/badge/model--viewer-4.4-4285F4?logo=google&logoColor=white">
  <img alt="pdf-lib" src="https://img.shields.io/badge/pdf--lib-1.17-E34F26">
  <img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub%20Pages-export%20est%C3%A1tico-222?logo=github">
  <img alt="Projeto de Fã" src="https://img.shields.io/badge/Projeto%20de%20F%C3%A3-Sem%20Fins%20Lucrativos-2EA043">
</p>

## Sobre o projeto

O **CriarFicha** é um projeto independente e sem fins lucrativos que transforma a montagem da ficha de **Ben 10 Beyond** numa experiência temática: Omnitrix, sistemas estelares, espécies alienígenas e tecnologia dos Encanadores, direto no navegador, sem instalação nem cadastro.

Esta é a **versão 2 em Next.js**. A identidade visual é a mesma da versão HTML; o código foi reorganizado em componentes e ganhou melhorias de experiência.

> **Dados só na sessão:** o rascunho e as fichas ficam no `sessionStorage`. Sobrevivem à troca de página e ao F5, mas somem ao fechar a aba — nada vai para servidor.

## O que há de novo na versão Next.js

- **Tela de carregamento:** "BEN 10 BEYOND" no fundo espacial, que se desfaz em fumaça de bolhas e rematerializa no mesmo lugar, no parallax da Home.
- **Novo mundo — Solumbra:** lar dos **Auguravianos** (a espécie do Kickin Hawk), com dados do QuickStart: aptidões, Percepção Única, Complicação e os 3 Caminhos Evolutivos. Como ainda não existe modelo `.glb`, o planeta é gerado em **Three.js** (textura procedural, nuvens, atmosfera e os dois sóis, Rael e Dohm).
- **PAX único para todos os módulos:** os gastos da Origem (atributos, energia, aptidões) agora contam no mesmo saldo de Conhecimentos, Traços e Equipamentos. O HUD mostra onde cada ponto foi gasto.
- **Navegação guiada:** linha de etapas clicável, botões "próximo/anterior", selos de concluído no hub, barra de progresso e botão para recomeçar a ficha.
- **Atributos completos:** entrou **Precisão (PRE)**, o 6º atributo da Hero Sheet. Energia, Defesa, Bloqueio, Esquiva e Iniciativa usam as mesmas fórmulas da ficha final.
- **Bônus de regra aplicados:** Tecnocérebro (Tech grátis), Fora da Lei (1 equipamento grátis) e Humano (1 Conhecimento + 1 Traço Básico grátis).
- **Detalhes Finais alinhados à Hero Sheet:** nome, jogador, organização, motivação, relacionamentos e arsenal agora vão para a ficha e para o PDF. Uma checklist mostra o que falta, com atalho para o módulo certo.
- **Fichas:** edições feitas na folha ficam salvas na sessão; a ficha recém-criada abre sozinha.
- **Leveza:** imagens em WebP e texturas dos modelos 3D comprimidas (de ~65 MB para ~6 MB no total). three, model-viewer e pdf-lib vêm do npm (sem CDN).
- **Links diretos:** `/criar-fichas/#origem` abre o módulo direto.
- **Planetas vivos:** cada mundo tem efeitos em volta, em Three.js — Terra (modelo novo, poucas nuvens), Kylmyys (nuvens densas e neve), Pyros (lava pulsando e fagulhas de fogo), Kinet (nuvens de tempestade e raios), Solumbra (dois sóis) etc. Arraste para girar.

## Regras revisadas pelo QuickStart

- **Sem atributo base por espécie e sem Determinação:** todos os atributos começam em **+0** e só sobem com PAX (**3 PAX = +1**). No Tier D o limite é **+3**, sem contar bônus de Aptidões (ex.: Cérebro Maior +3 MND).
- **Energia:** base do Tier (10 no Tier D) **+1 por 2 PAX** (+1 com Juventude Imprudente).
- **Espécie:** Usos Criativos (Grau 0) das suas Aptidões **de graça**, Percepção Única, 1 Complicação e 1 dos 3 Caminhos Evolutivos. Grau 1 custa o PAX da aptidão; cada habilidade ativada custa 1 Energia. Qualquer espécie pode comprar o **Arsenal Omni-Tech**.
- **Derivados:** Defesa 12 (+1 Escala Minúscula), Bloqueio = Defesa + RES, Esquiva = Defesa + AGI, Iniciativa = 10 + AGI (Tecnocérebro: 10 + AGI − MND), Pontos de Herói começam em 0 (salvo Traço/habilidade).
- **Bônus gratuitos:** Tecnocérebro (Conhecimento **Tech**, já marcado), Fora da Lei (1 equipamento), Humano/Versatilidade (1 Conhecimento + 1 Traço Básico). **Escala Minúscula** só para Galvanianos.
- **Conhecimentos:** 12, incluindo **Tech** (eletrônica), separado de Tecnologia Alienígena — também na Hero Sheet e no PDF.
- **Fichas de exemplo:** os 5 heróis prontos do QuickStart, com os valores do livro.

## Como rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # gera a pasta out/ (site estático)
```

## Publicar no GitHub Pages

1. Suba o projeto para o repositório `CriarFicha` (branch `main`).
2. Em **Settings → Pages**, escolha **Source: GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` faz o build e publica a cada push.

O site fica em `https://<usuario>.github.io/CriarFicha/`. O prefixo `/CriarFicha` vem do `basePath` em `next.config.mjs`. Se o nome do repositório mudar (ou usar domínio próprio), ajuste ali ou defina `NEXT_PUBLIC_BASE_PATH`.

## Estrutura

```
src/
├── app/                      # rotas: / · /criar-fichas · /fichas · /sobre
├── components/
│   ├── layout/               # Omnitrix 3D, tela de carregamento, rastro de bolhas
│   ├── home/                 # Parallax, "Sua Lenda", Man of Action
│   ├── sobre/
│   ├── criar/                # hub, stepper, HUD de PAX, viagem espacial
│   │   ├── tier/
│   │   ├── origem/           # galáxia, dossiê, arquétipo, atributos, aptidões
│   │   ├── conhecimento/
│   │   ├── detalhes/
│   │   └── comum/            # pesquisa, cards selecionáveis, avisos de bônus
│   ├── fichas/               # lista + Hero Record editável
│   └── ui/
├── context/                  # FichaContext (sessão), Toast, Interface
├── data/                     # planetas, espécies, arquétipos, aptidões, tiers…
├── lib/
│   ├── calculos.js           # regras de PAX/atributos (fonte única)
│   ├── efeitos/              # canvas e Three.js (galáxia, bolhas, circuitos…)
│   └── pdf/                  # geração do PDF editável
└── styles/                   # CSS por área, importado em ordem
```

**Para adicionar um planeta:** inclua o objeto em `src/data/planetas.js` e a biologia em `src/data/especies.js` (mesmo `id`). A cena 3D fica em `cena3d`: use `glb` (modelo em `public/modelos_3d/`) ou `textura` (esfera procedural), e ligue os efeitos que quiser — `nuvens`, `atmosfera`, `neve`, `fogo`, `lava`, `tempestade`, `sois`. Quem desenha é `src/lib/efeitos/planeta3d.js`.

## Direitos autorais, créditos e atribuições


**Este é um projeto independente, desenvolvido por um fã para a comunidade, sem fins lucrativos e sem qualquer intenção de comercialização.**

- **Propriedade Intelectual:** Todos os direitos relacionados à franquia **Ben 10**, incluindo personagens, espécies, nomes, marcas, logotipos, conceitos, elementos visuais e demais propriedades intelectuais, pertencem aos seus respectivos detentores de direitos.
- **Criadores e Licenciadores Oficiais:** A **Man of Action** é reconhecida como criadora da franquia Ben 10; a **Warner Bros. Discovery** é responsável pelo licenciamento da propriedade intelectual; e a **D20 Culture** é responsável pelo desenvolvimento e publicação do RPG oficial **Ben 10 Beyond** em colaboração com a Man of Action.
- **Recursos Visuais e Modelos 3D:** Os modelos 3D, ilustrações e demais recursos utilizados na interface pertencem aos seus respectivos autores e artistas, sendo empregados exclusivamente para fins ilustrativos e de entretenimento entre fãs.

### 3D Model Attribution

- **Model:** *"Alien Force Omnitrix"* by **Just Another Josh**
- **Source:** https://skfb.ly/pxJMw
- **License:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)
- **Modifications:** Adapted for integration into the CriarFicha fan website, including Three.js hierarchy animation, materials, lighting, and visual transition effects.

---

*Este projeto é uma iniciativa de fã, criada exclusivamente para entretenimento pessoal e diversão entre amigos. Nenhum conteúdo deste repositório deve ser interpretado como material oficial ou substituto dos produtos licenciados de Ben 10 Beyond.*
