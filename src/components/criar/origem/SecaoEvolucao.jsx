'use client';

import { useState } from 'react';
import { useFicha } from '@/context/FichaContext';
import { useTooltip } from './TooltipFlutuante';
import Paragrafos from '@/components/ui/Paragrafos';
import { tr } from '@/lib/idioma';

/**
 * Módulo 03 do dossiê (QuickStart p. 56):
 * - Usos Criativos (Grau 0) das aptidões da espécie: grátis, já vêm na ficha.
 * - Grau 1: compra com PAX (cada habilidade ativada custa 1 Energia).
 * - Arsenal Omni-Tech: qualquer espécie pode comprar.
 * - 1 dos 3 Caminhos Evolutivos.
 */
export default function SecaoEvolucao() {
    const { rascunho, resumo, alternarAptidao, definirCaminho } = useFicha();
    const { mostrar, ocultar } = useTooltip();
    const [caminhoFoco, setCaminhoFoco] = useState(null);

    const caminhos = resumo.bio.caminhosEvolutivos;
    const caminhoAtual = resumo.caminho || caminhos[0];
    const exibido = caminhoFoco || caminhoAtual;
    const exibidoEscolhido = exibido?.id === rascunho.origem.caminhoId;

    return (
        <section className="evolutivo-secao">
            <div className="evolutivo-cabecalho">
                <span className="hud-micro-tag">{tr('LINHA EVOLUTIVA DA ESPÉCIE', 'SPECIES EVOLUTIONARY LINE')}</span>
                <h3>{tr('Aptidões Evolutivas', 'Evolutionary Aptitudes')}</h3>
                {tr(
                    <p>
                        Os <strong>Usos Criativos (Grau 0)</strong> das aptidões da sua espécie já vêm <strong>de graça</strong>. Para liberar as habilidades de <strong>Grau 1</strong>, gaste o PAX
                        indicado — cada habilidade ativada custa <strong>1 Energia</strong>. O <strong>Arsenal Omni-Tech</strong> pode ser comprado por qualquer espécie. Depois, escolha{' '}
                        <strong>1 dos 3 Caminhos Evolutivos</strong>.
                    </p>,
                    <p>
                        The <strong>Creative Uses (Grade 0)</strong> of your species&apos; Aptitudes come <strong>for free</strong>. To unlock the <strong>Grade 1</strong> abilities, spend the listed
                        PAX — each activated ability costs <strong>1 Energy</strong>. Any species can buy the <strong>Omni-Tech Arsenal</strong>. Then choose{' '}
                        <strong>1 of the 3 Evolutionary Paths</strong>.
                    </p>
                )}
                {resumo.bio.notaAptidoes && <p className="evolutivo-nota-especie">✦ {resumo.bio.notaAptidoes}</p>}
            </div>

            <div className="evolutivo-banners">
                {resumo.aptidoesValidas.map(apt => {
                    const adquirida = resumo.idsAptidoes.includes(apt.id);
                    const podeComprar = adquirida || resumo.paxDisponivel >= apt.custoPax;
                    const linhas = [
                        ...(apt.daEspecie ? apt.criativos.map(c => `${tr('Uso Criativo (grátis)', 'Creative Use (free)')}: ${c}`) : []),
                        ...apt.habilidades
                    ];
                    const entrar = e => mostrar({ titulo: apt.titulo, meta: apt.tag, linhas }, e.currentTarget);
                    const alternar = () => {
                        ocultar();
                        alternarAptidao(apt);
                    };
                    return (
                        <div
                            key={apt.id}
                            role="button"
                            tabIndex={0}
                            aria-pressed={adquirida}
                            aria-disabled={!podeComprar}
                            className={`evo-banner-btn${adquirida ? ' ativo' : ''}${!podeComprar ? ' sem-pax' : ''}`}
                            onPointerEnter={entrar}
                            onFocus={entrar}
                            onPointerLeave={ocultar}
                            onBlur={ocultar}
                            onClick={alternar}
                            onKeyDown={e => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    alternar();
                                }
                            }}
                        >
                            <small>{apt.tag}</small>
                            <strong>{apt.titulo}</strong>
                            <span>{apt.resumo}</span>
                            {apt.daEspecie ? (
                                <em className="aptidao-grau0">{tr(`✓ GRAU 0 GRÁTIS • ${apt.criativos.length} USOS CRIATIVOS`, `✓ FREE GRADE 0 • ${apt.criativos.length} CREATIVE USES`)}</em>
                            ) : (
                                <em className="aptidao-grau0 aptidao-grau0--universal">{tr('SEM GRAU 0 • SÓ A COMPRA DE GRAU 1', 'NO GRADE 0 • GRADE 1 PURCHASE ONLY')}</em>
                            )}
                            {apt.exclusiva && <em className="aptidao-exclusiva">{apt.exclusiva}</em>}
                            <div className="aptidao-card-acoes">
                                <span className="aptidao-card-acoes__estado">{adquirida ? tr('ATIVA NA FICHA', 'ACTIVE ON SHEET') : podeComprar ? `${tr('Custo', 'Cost')}: ${apt.custo}` : tr('PAX INSUFICIENTE', 'NOT ENOUGH PAX')}</span>
                                <span className={`aptidao-comprar-btn${adquirida ? ' adquirida' : ''}`}>
                                    {adquirida ? `✓ ${tr('ADQUIRIDA', 'ACQUIRED')} (${apt.custo})` : `${tr('ADQUIRIR', 'ACQUIRE')} (${apt.custo})`}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="evolutivo-painel-interativo">
                <div className="evolutivo-arvore" onPointerLeave={() => setCaminhoFoco(null)}>
                    {caminhos.map((c, i) => {
                        const escolhido = c.id === rascunho.origem.caminhoId;
                        const n = String(i + 1).padStart(2, '0');
                        return (
                            <button
                                key={c.id}
                                type="button"
                                className={`evo-no-item${escolhido ? ' ativo' : ''}`}
                                aria-pressed={escolhido}
                                onPointerEnter={() => setCaminhoFoco(c)}
                                onFocus={() => setCaminhoFoco(c)}
                                onClick={() => definirCaminho(c.id)}
                            >
                                <span className="evo-no-nivel">{n}</span>
                                <span className="evo-no-info">
                                    <small>
                                        {tr('CAMINHO EVOLUTIVO', 'EVOLUTIONARY PATH')} {n}
                                        {escolhido ? tr(' • ✓ ESCOLHIDO', ' • ✓ CHOSEN') : ''}
                                    </small>
                                    <strong>{c.titulo}</strong>
                                </span>
                            </button>
                        );
                    })}
                </div>

                <aside className="evolutivo-detalhe-direita" aria-live="polite">
                    {exibido && (
                        <>
                            <span className="hud-micro-tag">
                                {exibido.tag} • {exibidoEscolhido ? tr('✓ CAMINHO SELECIONADO', '✓ PATH SELECTED') : tr('CLIQUE À ESQUERDA PARA SELECIONAR', 'CLICK ON THE LEFT TO SELECT')}
                            </span>
                            <h4>{exibido.titulo}</h4>
                            <p>{exibido.descricao}</p>
                            <div className="evo-detalhe-bonus">
                                <Paragrafos texto={exibido.beneficio} />
                            </div>
                        </>
                    )}
                </aside>
            </div>
        </section>
    );
}
