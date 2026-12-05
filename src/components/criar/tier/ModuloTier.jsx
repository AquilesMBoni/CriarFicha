'use client';

import { useRef, useState } from 'react';
import { useFicha } from '@/context/FichaContext';
import { DADOS_TIERS, TABELA_TIERS, TIERS_TIMELINE } from '@/data/tiers';
import PainelTier from './PainelTier';
import { tr } from '@/lib/idioma';
import { useMidia } from '@/lib/useMidia';

const subtitulos = () => {
    const breve = tr('EM BREVE', 'COMING SOON');
    return { E: breve, D: tr('ANO UM', 'YEAR ONE'), C: tr('HERÓI LOCAL', 'LOCAL HERO'), B: breve, A: breve, S: breve };
};

/**
 * MÓDULO 01 — TIER
 * Linha do tempo vertical (E, C, A à esquerda • D, B, S à direita).
 * Passar o mouse mostra o painel; clicar escolhe o Tier (só D e C estão liberados).
 */
/* Telas largas: linha do tempo e painel lado a lado, o painel acompanha o mouse.
   Telas estreitas (empilhado, ver 11-criar-tier.css): mostra só a linha do tempo;
   tocar num Tier abre só o painel dele, com um botão para voltar à lista. */
export default function ModuloTier() {
    const { rascunho, definirTier } = useFicha();
    const empilhado = useMidia('(max-width: 1200px)');
    const [foco, setFoco] = useState(null);
    const [detalhe, setDetalhe] = useState(null);
    const palcoRef = useRef(null);
    const exibido = empilhado ? detalhe : foco || rascunho.tier;
    const SUBTITULOS = subtitulos();

    const irParaTopo = () => {
        const topo = palcoRef.current?.closest('.aba-expandida') || palcoRef.current;
        if (topo && topo.getBoundingClientRect().top < 0) topo.scrollIntoView({ block: 'start' });
    };

    return (
        <div
            ref={palcoRef}
            className={`tier-palco${exibido ? ' painel-aberto' : ''}${empilhado ? ' tier-palco--empilhado' : ''}`}
            id="tier-palco"
            onMouseLeave={() => !empilhado && setFoco(null)}
        >
            {!(empilhado && detalhe) && (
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
                                onMouseEnter={() => !empilhado && setFoco(id)}
                                onFocus={() => !empilhado && setFoco(id)}
                                onClick={() => {
                                    setFoco(id);
                                    if (dados.disponivel) definirTier(id);
                                    if (empilhado) {
                                        setDetalhe(id);
                                        requestAnimationFrame(irParaTopo);
                                    }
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
            )}

            <aside className="tier-painel" aria-live="polite" style={{ '--tier-cor': exibido ? DADOS_TIERS[exibido].cor : undefined }}>
                {empilhado && detalhe && (
                    <button
                        type="button"
                        className="tier-voltar-lista"
                        onClick={() => {
                            setDetalhe(null);
                            requestAnimationFrame(irParaTopo);
                        }}
                    >
                        ← {tr('VER TODOS OS TIERS', 'SEE ALL TIERS')}
                    </button>
                )}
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
