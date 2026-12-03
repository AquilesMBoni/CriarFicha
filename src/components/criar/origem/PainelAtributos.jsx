'use client';

import { useFicha } from '@/context/FichaContext';
import { ATRIBUTOS, formatarModificador } from '@/data/atributos';
import { CUSTO_ATRIBUTO, CUSTO_ENERGIA } from '@/lib/calculos';
import { TextoExpansivel } from '@/components/ui/Paragrafos';

const IconeEnergia = () => (
    <svg className="atr-derivado-icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" style={{ fill: 'hsl(var(--neon-hsl) / 0.25)' }} />
    </svg>
);
const IconeDefesa = () => (
    <svg className="atr-derivado-icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.5L4.5 5.8v5.7c0 4.9 3.2 9.4 7.5 10.8 4.3-1.4 7.5-5.9 7.5-10.8V5.8L12 2.5z" style={{ fill: 'hsl(var(--neon-hsl) / 0.16)' }} />
        <path d="M12 7v8M8.5 10.5h7" />
    </svg>
);
const IconeIniciativa = () => (
    <svg className="atr-derivado-icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 8h6M2 12h8M4 16h5" />
        <path d="M13 6l7 6-7 6" />
        <path d="M10 12h10" />
    </svg>
);

function Passo({ rotulo, valor, podeMenos, podeMais, aoMenos, aoMais, nome }) {
    return (
        <div className="atr-ctrl-botoes">
            <button type="button" className="atr-step-btn" disabled={!podeMenos} onClick={aoMenos} aria-label={`Reduzir ${nome}`}>
                −
            </button>
            <strong className="atr-ctrl-valor" aria-label={rotulo}>
                {valor}
            </strong>
            <button type="button" className="atr-step-btn" disabled={!podeMais} onClick={aoMais} aria-label={`Aumentar ${nome}`}>
                +
            </button>
        </div>
    );
}

/**
 * Atributos (6, incluindo Precisão), Energia e a biologia da espécie.
 * QuickStart: todo atributo começa em 0 e só sobe com PAX (3 PAX = +1).
 * O limite do Tier vale para o valor comprado; bônus de Aptidões somam por cima.
 * Os valores derivados usam as mesmas fórmulas da ficha final (Hero Record).
 */
export default function PainelAtributos() {
    const { rascunho, resumo, ajustarAtributo, ajustarEnergia } = useFicha();
    const { bio, tier, planeta, totaisAtributos, bonusApt } = resumo;
    const { atributosPax, energiaPax } = rascunho.origem;
    const energiaExtra = resumo.energiaMax - tier.energiaBase - energiaPax;

    return (
        <section className="atributos-box">
            <div className="atributos-topo">
                <span className="hud-micro-tag">
                    ATRIBUTOS &amp; ENERGIA ({CUSTO_ATRIBUTO} PAX / +1 ATR • {CUSTO_ENERGIA} PAX / +1 EN)
                </span>
                <span className="atributos-limite-tag">
                    TIER {tier.id} • LIMITE ATR: {formatarModificador(tier.limiteAtributo)}
                </span>
            </div>

            <div className="atributos-lista">
                <div className="atr-orcamento-bar">
                    <div className="atr-orcamento-item">
                        <small>TIER ATIVO</small>
                        <strong>{tier.nome}</strong>
                    </div>
                    <div className="atr-orcamento-item">
                        <small>PAX DISPONÍVEL</small>
                        <strong style={{ color: resumo.paxDisponivel < 0 ? '#ff7c7c' : 'var(--verde-claro)' }}>
                            {resumo.paxDisponivel} / {tier.paxTotal} PAX
                        </strong>
                    </div>
                    <div className="atr-orcamento-item">
                        <small>PONTO DE PARTIDA</small>
                        <strong style={{ color: '#5ce1e6' }}>TODOS EM +0</strong>
                    </div>
                </div>

                <div className="atr-derivados-bar">
                    <div className="atr-derivado-pill" title="Energia base do Tier + Energia comprada">
                        <span className="atr-derivado-label">
                            <IconeEnergia />
                            <span>ENERGIA MÁX.</span>
                        </span>
                        <strong>{resumo.energiaMax}</strong>
                    </div>
                    <div className="atr-derivado-pill" title={`Defesa passiva do Tier • Bloqueio ativo ${resumo.bloqueioAtivo} (+RES) • Esquiva ativa ${resumo.esquivaAtiva} (+AGI)`}>
                        <span className="atr-derivado-label">
                            <IconeDefesa />
                            <span>DEFESA</span>
                        </span>
                        <strong>{resumo.defesaPassiva}</strong>
                    </div>
                    <div className="atr-derivado-pill" title={resumo.arquetipo.id === 'o-tecnocerebro' ? '10 + AGI − MND (Pensar Demais)' : '10 + AGI'}>
                        <span className="atr-derivado-label">
                            <IconeIniciativa />
                            <span>INICIATIVA</span>
                        </span>
                        <strong>{resumo.iniciativa}</strong>
                    </div>
                </div>

                <div className="atr-nota-racial-banner">
                    <span className="atr-nota-racial-icone" aria-hidden="true">
                        {planeta?.simbolo || '✦'}
                    </span>
                    <span>
                        No QuickStart nenhuma espécie tem atributo base: todos começam em <span className="atr-nota-destaque">+0</span> e sobem com PAX. LIMITE POR ATRIBUTO NO TIER {tier.id}: <strong>{formatarModificador(tier.limiteAtributo)}</strong> (bônus de Aptidões não contam no limite).
                    </span>
                </div>

                {ATRIBUTOS.map(atr => {
                    const pax = atributosPax[atr.id] || 0;
                    const apt = bonusApt.atributos[atr.id] || 0;
                    const total = totaisAtributos[atr.id];
                    const noLimite = pax >= tier.limiteAtributo;
                    return (
                        <div className={`atr-row-card${noLimite ? ' no-limite' : ''}`} key={atr.id}>
                            <span className="atr-sigla-badge">{atr.sigla}</span>
                            <div className="atr-nome-bloco">
                                <strong>{atr.nome}</strong>
                                <small>{atr.desc}</small>
                            </div>
                            <div className="atr-controles-inline">
                                <div className="atr-ctrl-coluna">
                                    <span className="atr-ctrl-topo">COMPRADO • {CUSTO_ATRIBUTO} PAX</span>
                                    <Passo
                                        nome={`${atr.nome} com PAX`}
                                        rotulo="Comprado"
                                        valor={`+${pax}`}
                                        podeMenos={pax > 0}
                                        podeMais={resumo.paxDisponivel >= CUSTO_ATRIBUTO && !noLimite}
                                        aoMenos={() => ajustarAtributo(atr.id, -1)}
                                        aoMais={() => ajustarAtributo(atr.id, 1)}
                                    />
                                </div>
                                <div className="atr-ctrl-coluna atr-ctrl-coluna--apt">
                                    <span className="atr-ctrl-topo">APTIDÕES</span>
                                    <strong className={`atr-apt-valor${apt ? ' ativo' : ''}`} title="Bônus passivos de Aptidões compradas (ex.: Cérebro Maior +1 MND)">
                                        {apt ? formatarModificador(apt) : '—'}
                                    </strong>
                                </div>
                            </div>
                            <span className="atr-total-badge" title={`Comprado (+${pax})${apt ? ` + Aptidões (${formatarModificador(apt)})` : ''}`}>
                                {formatarModificador(total)}
                            </span>
                        </div>
                    );
                })}

                <div className="atr-energia-box">
                    <div className="atr-energia-box__titulo">
                        <strong>RESERVA DE ENERGIA</strong>
                        <span>
                            TOTAL: <strong>{resumo.energiaMax} EN</strong>
                        </span>
                    </div>
                    <div className="atr-energia-controles-grid">
                        <div className="atr-energia-ctrl-item">
                            <span>BASE DO TIER {tier.id}</span>
                            <strong className="atr-energia-fixo">{tier.energiaBase} EN</strong>
                        </div>
                        <div className="atr-energia-ctrl-item">
                            <span>+1 ENERGIA ({CUSTO_ENERGIA} PAX)</span>
                            <Passo
                                nome="Energia com PAX"
                                rotulo="Energia comprada"
                                valor={`+${energiaPax}`}
                                podeMenos={energiaPax > 0}
                                podeMais={resumo.paxDisponivel >= CUSTO_ENERGIA}
                                aoMenos={() => ajustarEnergia(-1)}
                                aoMais={() => ajustarEnergia(1)}
                            />
                        </div>
                    </div>
                    {energiaExtra > 0 && <p className="atr-energia-nota">+{energiaExtra} de Traços (Juventude Imprudente).</p>}
                </div>

                <div className="biologia-tracos-box">
                    <div className="biologia-traco-card">
                        <small>PERCEPÇÃO ÚNICA DA ESPÉCIE</small>
                        <strong>{bio.percepcaoUnica.titulo}</strong>
                        <TextoExpansivel texto={bio.percepcaoUnica.descricao} />
                    </div>
                    {bio.complicacoes.map(c => (
                        <div className="biologia-traco-card biologia-traco-card--complicacao" key={c.titulo}>
                            <small>COMPLICAÇÃO DA ESPÉCIE • ATIVE PARA GANHAR 1 PONTO DE HERÓI</small>
                            <strong>{c.titulo}</strong>
                            <TextoExpansivel texto={c.descricao} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
