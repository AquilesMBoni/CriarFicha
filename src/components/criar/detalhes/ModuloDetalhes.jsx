'use client';

import { useRouter } from 'next/navigation';
import { useFicha } from '@/context/FichaContext';
import { EQUIPAMENTOS } from '@/data/equipamentos';
import GradeSelecionavel from '../comum/GradeSelecionavel';
import AvisosBonus from '../comum/AvisosBonus';
import { obterModulo } from '../modulos';
import CampoTexto from './CampoTexto';
import ResumoFicha from './ResumoFicha';
import { tr } from '@/lib/idioma';

const categoriasLimitacao = () => [
    ['', tr('Selecione a categoria...', 'Select a category...')],
    ['complicacao-biologica', tr('Complicação Biológica (gera 1 Ponto de Herói quando ativada)', 'Biological Complication (grants 1 Hero Point when triggered)')],
    ['falha-arquetipo', tr('Falha / Código de Arquétipo (restrição tática ou narrativa)', 'Archetype Flaw / Code (tactical or narrative restriction)')],
    ['vulnerabilidade', tr('Vulnerabilidade Ambiental / Elemental', 'Environmental / Elemental Vulnerability')],
    ['divida-inimigo', tr('Dívida, Inimigo ou Segredo Galáctico', 'Debt, Enemy, or Galactic Secret')]
];

/**
 * MÓDULO 04 — DETALHES FINAIS
 * Os campos seguem a Hero Sheet oficial (Hero Identity, Weapons & Gear,
 * Background & Contact), então tudo aparece na ficha e no PDF.
 */
export default function ModuloDetalhes({ aoTrocar }) {
    const router = useRouter();
    const { rascunho, resumo, definirDetalhe, concluirFicha } = useFicha();
    const equipGratis = resumo.bonus.equipamentosGratis;
    const paxEquip = resumo.pax.equipamentos;

    const concluir = () => {
        const ficha = concluirFicha();
        if (ficha) router.push(`/fichas/?ficha=${encodeURIComponent(ficha.id)}`);
    };

    return (
        <>
            <header className="secao-cabecalho">
                <span className="secao-etiqueta">{tr('MÓDULO 04 // PROTOCOLO DE IDENTIDADE & ARSENAL', 'MODULE 04 // IDENTITY & ARSENAL PROTOCOL')}</span>
                <h2>{tr('Detalhes Finais', 'Final Details')}</h2>
                <p>{tr('Defina o nome do herói, o arsenal dos Encanadores, complicações extras e a história que vai para a ficha.', 'Set your hero name, Plumber arsenal, extra complications, and the story that goes on your sheet.')}</p>
            </header>

            <div className="painel-detalhes-grid">
                <div className="card-detalhe-form">
                    <h3>{tr('Identidade & Alma', 'Identity & Soul')}</h3>
                    <CampoTexto campo="heroName" rotulo={tr('Nome do Herói (Hero Name)', 'Hero Name')} placeholder={tr('Ex.: Zyp “Skip” Fexx / Chama Estelar', 'E.g. Zyp “Skip” Fexx / Star Flare')} obrigatorio maxLength={60} />
                    <CampoTexto campo="player" rotulo={tr('Jogador (Player)', 'Player')} placeholder={tr('Seu nome', 'Your name')} maxLength={60} />
                    <CampoTexto campo="bordao" rotulo={tr('Bordão (Catchphrase)', 'Catchphrase')} placeholder={tr('Ex.: É hora do herói!', "E.g. It's Hero Time!")} maxLength={120} />
                    <CampoTexto
                        campo="motivacao"
                        rotulo={tr('Motivação — por que você está aqui?', 'Motivation — why are you here?')}
                        placeholder={tr('“Estou procurando minha irmã.” “Meus pais acham que estou na escola.” “Eu fiz uma promessa.”', '“I\'m looking for my sister.” “My parents think I\'m at school.” “I made a promise.”')}
                        multilinha
                    />
                </div>

                <div className="card-detalhe-form">
                    <h3>{tr('Antecedentes & Contatos', 'Background & Contacts')}</h3>
                    <CampoTexto campo="organizacao" rotulo={tr('Campanha / Organização', 'Campaign / Organization')} placeholder={tr('Ex.: Encanadores — Esquadrão de Bellwood', 'E.g. Plumbers — Bellwood Squad')} maxLength={120} />
                    <CampoTexto
                        campo="relacionamentos"
                        rotulo={tr('Relacionamentos-chave (família, mentores, rivais)', 'Key Relationships (family, mentors, rivals)')}
                        placeholder={tr('“Meu avô me ensinou tudo.” “Ela me odeia. Não a culpo.”', '“My grandpa taught me everything.” “She hates me. I don\'t blame her.”')}
                        multilinha
                    />

                    <h3 className="card-detalhe-form__sub">{tr('Complicação & Falha Extra', 'Extra Complication & Flaw')}</h3>
                    <p className="texto-apoio">
                        {tr('A espécie e o arquétipo já trazem uma Complicação e uma Falha. Se quiser, registre um gatilho pessoal', 'Your species and archetype already come with a Complication and a Flaw. If you like, add a personal trigger')}
                        {resumo.planeta ? tr(` além de “${resumo.bio.complicacoes[0].titulo}”`, ` besides “${resumo.bio.complicacoes[0].titulo}”`) : ''}.
                    </p>
                    <div className="campo-grupo">
                        <label htmlFor="campo-limitacaoTipo">{tr('Categoria de Consequência', 'Consequence Category')}</label>
                        <select id="campo-limitacaoTipo" value={rascunho.detalhes.limitacaoTipo} onChange={e => definirDetalhe('limitacaoTipo', e.target.value)}>
                            {categoriasLimitacao().map(([valor, rotulo]) => (
                                <option key={valor} value={valor}>
                                    {rotulo}
                                </option>
                            ))}
                        </select>
                    </div>
                    <CampoTexto campo="limitacaoNome" rotulo={tr('Nome da Complicação / Limitação', 'Complication / Limitation Name')} placeholder={tr('Ex.: Devo dinheiro a um Appoplexiano', 'E.g. I owe money to an Appoplexian')} maxLength={90} />
                    <CampoTexto campo="limitacaoDesc" rotulo={tr('Gatilho & Efeito em Jogo', 'Trigger & In-Game Effect')} placeholder={tr('Quando essa complicação entra em cena e o que acontece.', 'When this complication comes into play and what happens.')} multilinha />
                </div>
            </div>

            <div className="bloco-subsecao">
                <div className="subsecao-titulo-linha">
                    <h3>{tr('Armas & Equipamentos (0 a 2 PAX)', 'Weapons & Gear (0 to 2 PAX)')}</h3>
                    <span className="badge-omnitrix">
                        {rascunho.equipamentos.length} {tr('itens', 'items')} ({paxEquip} PAX)
                    </span>
                </div>
                <AvisosBonus modulo="detalhes" />
                {tr(
                    <p className="texto-apoio">
                        Gadgets têm <strong>3 cargas por Episódio</strong> (1 Ação para usar). O <strong>Distintivo de Encanador</strong> custa <strong>0 PAX</strong> — você é um Encanador.
                    </p>,
                    <p className="texto-apoio">
                        Gadgets have <strong>3 charges per Episode</strong> (1 Action to use). The <strong>Plumber Badge</strong> costs <strong>0 PAX</strong> — you&apos;re a Plumber.
                    </p>
                )}
                <GradeSelecionavel
                    categoria="equipamentos"
                    itens={EQUIPAMENTOS}
                    gratis={equipGratis}
                    rotuloPesquisa={tr('armas e equipamentos', 'weapons and gear')}
                    className="grid-equipamentos-compacto"
                    mapear={e => ({ tag: e.tipo, resumo: e.desc, categoria: e.tipo.toUpperCase() })}
                />

                <div className="painel-detalhes-grid painel-detalhes-grid--arsenal">
                    <CampoTexto campo="armaPrimaria" rotulo={tr('Proto-Ferramenta / Arma Primária (texto livre)', 'Proto-Tool / Primary Weapon (free text)')} placeholder={tr('Ex.: Ataques cinéticos em alta velocidade (1d6)', 'E.g. High-speed kinetic strikes (1d6)')} maxLength={140} />
                    <CampoTexto campo="armadura" rotulo={tr('Armadura / Traje (texto livre)', 'Armor / Suit (free text)')} placeholder={tr('Ex.: Jaqueta tática reforçada', 'E.g. Reinforced tactical jacket')} maxLength={140} />
                </div>
            </div>

            <div className="painel-resumo-final">
                <div className="resumo-cabecalho">
                    <h3>{tr('Síntese do Dossiê do Personagem', 'Character Dossier Summary')}</h3>
                    <button type="button" className="tier-botao-selecionar" style={{ '--tier-cor': 'var(--verde-claro)' }} onClick={concluir}>
                        {tr('CONCLUIR & GERAR FICHA', 'FINISH & GENERATE SHEET')}
                    </button>
                </div>

                {resumo.pendencias.length > 0 && (
                    <div className="checklist-final" role="status">
                        <strong>{tr('Antes de concluir, confira:', 'Before finishing, check:')}</strong>
                        <ul>
                            {resumo.pendencias.map(p => (
                                <li key={p.texto}>
                                    <span>{p.texto}</span>
                                    {p.modulo !== 'detalhes' && (
                                        <button type="button" onClick={() => aoTrocar(p.modulo)}>
                                            {tr('IR PARA', 'GO TO')} {obterModulo(p.modulo).titulo.toUpperCase()} →
                                        </button>
                                    )}
                                </li>
                            ))}
                        </ul>
                        <small>{tr('Só o nome do herói e o orçamento de PAX são obrigatórios — o resto pode ser preenchido depois na própria ficha.', 'Only the hero name and the PAX budget are required — the rest can be filled in later on the sheet itself.')}</small>
                    </div>
                )}

                <ResumoFicha />
            </div>
        </>
    );
}
