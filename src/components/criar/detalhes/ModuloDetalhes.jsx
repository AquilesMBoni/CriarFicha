'use client';

import { useRouter } from 'next/navigation';
import { useFicha } from '@/context/FichaContext';
import { EQUIPAMENTOS } from '@/data/equipamentos';
import GradeSelecionavel from '../comum/GradeSelecionavel';
import AvisosBonus from '../comum/AvisosBonus';
import { obterModulo } from '../modulos';
import CampoTexto from './CampoTexto';
import ResumoFicha from './ResumoFicha';

const CATEGORIAS_LIMITACAO = [
    ['', 'Selecione a categoria...'],
    ['complicacao-biologica', 'Complicação Biológica (gera 1 Ponto de Herói quando ativada)'],
    ['falha-arquetipo', 'Falha / Código de Arquétipo (restrição tática ou narrativa)'],
    ['vulnerabilidade', 'Vulnerabilidade Ambiental / Elemental'],
    ['divida-inimigo', 'Dívida, Inimigo ou Segredo Galáctico']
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
                <span className="secao-etiqueta">MÓDULO 04 // PROTOCOLO DE IDENTIDADE &amp; ARSENAL</span>
                <h2>Detalhes Finais</h2>
                <p>Defina o nome do herói, o arsenal dos Encanadores, complicações extras e a história que vai para a ficha.</p>
            </header>

            <div className="painel-detalhes-grid">
                <div className="card-detalhe-form">
                    <h3>Identidade &amp; Alma</h3>
                    <CampoTexto campo="heroName" rotulo="Nome do Herói (Hero Name)" placeholder="Ex.: Zyp “Skip” Fexx / Chama Estelar" obrigatorio maxLength={60} />
                    <CampoTexto campo="player" rotulo="Jogador (Player)" placeholder="Seu nome" maxLength={60} />
                    <CampoTexto campo="bordao" rotulo="Bordão (Catchphrase)" placeholder="Ex.: Tá na hora de virar herói!" maxLength={120} />
                    <CampoTexto
                        campo="motivacao"
                        rotulo="Motivação — por que você está aqui?"
                        placeholder="“Estou procurando minha irmã.” “Meus pais acham que estou na escola.” “Eu fiz uma promessa.”"
                        multilinha
                    />
                </div>

                <div className="card-detalhe-form">
                    <h3>Antecedentes &amp; Contatos</h3>
                    <CampoTexto campo="organizacao" rotulo="Campanha / Organização" placeholder="Ex.: Encanadores — Esquadrão de Bellwood" maxLength={120} />
                    <CampoTexto
                        campo="relacionamentos"
                        rotulo="Relacionamentos-chave (família, mentores, rivais)"
                        placeholder="“Meu avô me ensinou tudo.” “Ela me odeia. Não a culpo.”"
                        multilinha
                    />

                    <h3 className="card-detalhe-form__sub">Complicação &amp; Falha Extra</h3>
                    <p className="texto-apoio">
                        A espécie e o arquétipo já trazem uma Complicação e uma Falha. Se quiser, registre um gatilho pessoal{resumo.planeta ? ` além de “${resumo.bio.complicacoes[0].titulo}”` : ''}.
                    </p>
                    <div className="campo-grupo">
                        <label htmlFor="campo-limitacaoTipo">Categoria de Consequência</label>
                        <select id="campo-limitacaoTipo" value={rascunho.detalhes.limitacaoTipo} onChange={e => definirDetalhe('limitacaoTipo', e.target.value)}>
                            {CATEGORIAS_LIMITACAO.map(([valor, rotulo]) => (
                                <option key={valor} value={valor}>
                                    {rotulo}
                                </option>
                            ))}
                        </select>
                    </div>
                    <CampoTexto campo="limitacaoNome" rotulo="Nome da Complicação / Limitação" placeholder="Ex.: Devo dinheiro a um Appoplexiano" maxLength={90} />
                    <CampoTexto campo="limitacaoDesc" rotulo="Gatilho & Efeito em Jogo" placeholder="Quando essa complicação entra em cena e o que acontece." multilinha />
                </div>
            </div>

            <div className="bloco-subsecao">
                <div className="subsecao-titulo-linha">
                    <h3>Armas &amp; Equipamentos (0 a 2 PAX)</h3>
                    <span className="badge-omnitrix">
                        {rascunho.equipamentos.length} itens ({paxEquip} PAX)
                    </span>
                </div>
                <AvisosBonus modulo="detalhes" />
                <p className="texto-apoio">
                    Gadgets têm <strong>3 cargas por Edição</strong> (1 Ação para usar). O <strong>Distintivo de Encanador</strong> custa <strong>0 PAX</strong> — você é um Encanador.
                </p>
                <GradeSelecionavel
                    categoria="equipamentos"
                    itens={EQUIPAMENTOS}
                    gratis={equipGratis}
                    rotuloPesquisa="armas e equipamentos"
                    className="grid-equipamentos-compacto"
                    mapear={e => ({ tag: e.tipo, resumo: e.desc, categoria: e.tipo.toUpperCase() })}
                />

                <div className="painel-detalhes-grid painel-detalhes-grid--arsenal">
                    <CampoTexto campo="armaPrimaria" rotulo="Proto-Tool / Arma Primária (texto livre)" placeholder="Ex.: Ataques cinéticos em alta velocidade (1d6)" maxLength={140} />
                    <CampoTexto campo="armadura" rotulo="Armadura / Traje (texto livre)" placeholder="Ex.: Jaqueta tática reforçada" maxLength={140} />
                </div>
            </div>

            <div className="painel-resumo-final">
                <div className="resumo-cabecalho">
                    <h3>Síntese do Dossiê do Personagem</h3>
                    <button type="button" className="tier-botao-selecionar" style={{ '--tier-cor': 'var(--verde-claro)' }} onClick={concluir}>
                        CONCLUIR &amp; GERAR FICHA
                    </button>
                </div>

                {resumo.pendencias.length > 0 && (
                    <div className="checklist-final" role="status">
                        <strong>Antes de concluir, confira:</strong>
                        <ul>
                            {resumo.pendencias.map(p => (
                                <li key={p.texto}>
                                    <span>{p.texto}</span>
                                    {p.modulo !== 'detalhes' && (
                                        <button type="button" onClick={() => aoTrocar(p.modulo)}>
                                            IR PARA {obterModulo(p.modulo).titulo.toUpperCase()} →
                                        </button>
                                    )}
                                </li>
                            ))}
                        </ul>
                        <small>Só o nome do herói e o orçamento de PAX são obrigatórios — o resto pode ser preenchido depois na própria ficha.</small>
                    </div>
                )}

                <ResumoFicha />
            </div>
        </>
    );
}
