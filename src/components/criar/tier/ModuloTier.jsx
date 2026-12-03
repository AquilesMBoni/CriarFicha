'use client';

import { useState } from 'react';
import { useFicha } from '@/context/FichaContext';
import { DADOS_TIERS, TABELA_TIERS, TIERS_TIMELINE } from '@/data/tiers';
import PainelTier from './PainelTier';
import { tr } from '@/lib/idioma';

const subtitulos = () => {
    const breve = tr('EM BREVE', 'COMING SOON');
    return { E: breve, D: tr('ANO UM', 'YEAR ONE'), C: tr('HERÓI LOCAL', 'LOCAL HERO'), B: breve, A: breve, S: breve };
};

/**
 * MÓDULO 01 — TIER
 * Linha do tempo vertical (E, C, A à esquerda • D, B, S à direita).
 * Passar o mouse mostra o painel; clicar escolhe o Tier (só D e C estão liberados).
 */
/* Lado a lado (telas largas) o painel acompanha o mouse; empilhado (painel embaixo da
   linha do tempo, ver 11-criar-tier.css) só troca no clique — senão, ao descer o mouse até
   o painel, ele passaria por cima dos outros Tiers e trocaria o conteúdo. */
const ladoALado = () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1201px)').matches;

export default function ModuloTier() {
    const { rascunho, definirTier } = useFicha();
    const [foco, setFoco] = useState(null);
    const exibido = foco || rascunho.tier;
    const SUBTITULOS = subtitulos();

    return (
        <div className={`tier-palco${exibido ? ' painel-aberto' : ''}`} id="tier-palco" onMouseLeave={() => ladoALado() && setFoco(null)}>
            <div className="tier-timeline-wrapper">
                <div className="tier-topo-titulo">
                    <span className="tier-topo-anel" aria-hidden="true" />
                    <h2>TIER</h2>
                </div>

                <div className="tier-eixo" role="radiogroup" aria-label={tr('Escolha o Tier', 'Choose your Tier')}>
                    <div className="tier-eixo__pulso" aria-hidden="true" />
                    {TIERS_TIMELINE.map((id, i) => {
                        const dados = DADOS_TIERS[id];
                        const lado = i % 2 === 0 ? 'esquerda' : 'direita';
                        const texto = (
                            <span className="tier-item__texto">
                                <strong>TIER {id}</strong>
                                <small>{SUBTITULOS[id]}</small>
                            </span>
                        );
                        const ramo = (
                            <span className="tier-item__ramo">
                                <i className="tier-item__no" />
                            </span>
                        );
                        return (
                            <button
                                key={id}
                                type="button"
                                data-tier={id}
                                role="radio"
                                aria-checked={rascunho.tier === id}
                                aria-disabled={!dados.disponivel}
                                className={`tier-item tier-item--${lado}${exibido === id ? ' ativo' : ''}${rascunho.tier === id ? ' selecionado' : ''}`}
                                style={{ '--tier-cor': dados.cor }}
                                onMouseEnter={() => ladoALado() && setFoco(id)}
                                onFocus={() => setFoco(id)}
                                onClick={() => {
                                    setFoco(id);
                                    if (dados.disponivel) definirTier(id);
                                }}
                            >
                                {lado === 'esquerda' ? (
                                    <>
                                        {texto}
                                        {ramo}
                                    </>
                                ) : (
                                    <>
                                        {ramo}
                                        {texto}
                                    </>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            <aside className="tier-painel" aria-live="polite" style={{ '--tier-cor': exibido ? DADOS_TIERS[exibido].cor : undefined }}>
                {exibido && (
                    <PainelTier
                        dados={DADOS_TIERS[exibido]}
                        referencia={TABELA_TIERS[exibido]}
                        escolhido={rascunho.tier === exibido}
                        aoSelecionar={() => definirTier(exibido)}
                    />
                )}
            </aside>
        </div>
    );
}
