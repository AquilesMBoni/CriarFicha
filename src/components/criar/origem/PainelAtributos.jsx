'use client';

import { useFicha } from '@/context/FichaContext';
import { ATRIBUTOS, formatarModificador } from '@/data/atributos';
import { CUSTO_ATRIBUTO, CUSTO_ENERGIA } from '@/lib/calculos';
import { TextoExpansivel } from '@/components/ui/Paragrafos';
import { tr } from '@/lib/idioma';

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
            <button type="button" className="atr-step-btn" disabled={!podeMenos} onClick={aoMenos} aria-label={tr(`Reduzir ${nome}`, `Decrease ${nome}`)}>
                −
            </button>
            <strong className="atr-ctrl-valor" aria-label={rotulo}>
                {valor}
            </strong>
            <button type="button" className="atr-step-btn" disabled={!podeMais} onClick={aoMais} aria-label={tr(`Aumentar ${nome}`, `Increase ${nome}`)}>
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
                    {tr('ATRIBUTOS & ENERGIA', 'ATTRIBUTES & ENERGY')} ({CUSTO_ATRIBUTO} PAX / +1 ATR • {CUSTO_ENERGIA} PAX / +1 EN)
                </span>
                <span className="atributos-limite-tag">
                    TIER {tier.id} • {tr('LIMITE ATR', 'ATR CAP')}: {formatarModificador(tier.limiteAtributo)}
                </span>
            </div>

            <div className="atributos-lista">
                <div className="atr-orcamento-bar">
                    <div className="atr-orcamento-item">
                        <small>{tr('TIER ATIVO', 'ACTIVE TIER')}</small>
                        <strong>{tier.nome}</strong>
                    </div>
                    <div className="atr-orcamento-item">
                        <small>{tr('PAX DISPONÍVEL', 'PAX AVAILABLE')}</small>
                        <strong style={{ color: resumo.paxDisponivel < 0 ? '#ff7c7c' : 'var(--verde-claro)' }}>
                            {resumo.paxDisponivel} / {tier.paxTotal} PAX
                        </strong>
                    </div>
                    <div className="atr-orcamento-item">
                        <small>{tr('PONTO DE PARTIDA', 'STARTING POINT')}</small>
                        <strong style={{ color: '#5ce1e6' }}>{tr('TODOS EM +0', 'ALL AT +0')}</strong>
                    </div>
                </div>

                <div className="atr-derivados-bar">
                    <div className="atr-derivado-pill" title={tr('Energia base do Tier + Energia comprada', 'Tier base Energy + purchased Energy')}>
                        <span className="atr-derivado-label">
                            <IconeEnergia />
                            <span>{tr('ENERGIA MÁX.', 'MAX ENERGY')}</span>
                        </span>
                        <strong>{resumo.energiaMax}</strong>
                    </div>
                    <div className="atr-derivado-pill" title={tr(`Defesa passiva do Tier • Bloqueio ativo ${resumo.bloqueioAtivo} (+RES) • Esquiva ativa ${resumo.esquivaAtiva} (+AGI)`, `Tier passive Defense • Active Block ${resumo.bloqueioAtivo} (+RES) • Active Dodge ${resumo.esquivaAtiva} (+AGI)`)}>
                        <span className="atr-derivado-label">
                            <IconeDefesa />
                            <span>{tr('DEFESA', 'DEFENSE')}</span>
                        </span>
                        <strong>{resumo.defesaPassiva}</strong>
                    </div>
                    <div className="atr-derivado-pill" title={resumo.arquetipo.id === 'o-tecnocerebro' ? tr('10 + AGI − MND (Pensar Demais)', '10 + AGI − MND (Overthinking)') : '10 + AGI'}>
                        <span className="atr-derivado-label">
                            <IconeIniciativa />
                            <span>{tr('INICIATIVA', 'INITIATIVE')}</span>
                        </span>
                        <strong>{resumo.iniciativa}</strong>
                    </div>
                </div>

                <div className="atr-nota-racial-banner">
                    <span className="atr-nota-racial-icone" aria-hidden="true">
                        {planeta?.simbolo || '✦'}
                    </span>
                    <span>
                        {tr('No QuickStart nenhuma espécie tem atributo base: todos começam em ', 'In the QuickStart no species has base attributes: they all start at ')}
                        <span className="atr-nota-destaque">+0</span>
                        {tr(' e sobem com PAX. LIMITE POR ATRIBUTO NO TIER ', ' and go up with PAX. PER-ATTRIBUTE CAP AT TIER ')}
                        {tier.id}: <strong>{formatarModificador(tier.limiteAtributo)}</strong>
                        {tr(' (bônus de Aptidões não contam no limite).', ' (Aptitude bonuses don\'t count toward the cap).')}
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
                                    <span className="atr-ctrl-topo">{tr('COMPRADO', 'BOUGHT')} • {CUSTO_ATRIBUTO} PAX</span>
                                    <Passo
                                        nome={tr(`${atr.nome} com PAX`, `${atr.nome} with PAX`)}
                                        rotulo={tr('Comprado', 'Bought')}
                                        valor={`+${pax}`}
                                        podeMenos={pax > 0}
                                        podeMais={resumo.paxDisponivel >= CUSTO_ATRIBUTO && !noLimite}
                                        aoMenos={() => ajustarAtributo(atr.id, -1)}
                                        aoMais={() => ajustarAtributo(atr.id, 1)}
                                    />
                                </div>
                                <div className="atr-ctrl-coluna atr-ctrl-coluna--apt">
                                    <span className="atr-ctrl-topo">{tr('APTIDÕES', 'APTITUDES')}</span>
                                    <strong className={`atr-apt-valor${apt ? ' ativo' : ''}`} title={tr('Bônus passivos de Aptidões compradas (ex.: Cérebro Maior +3 MND)', 'Passive bonuses from purchased Aptitudes (e.g. Bigger Brain +3 MND)')}>
                                        {apt ? formatarModificador(apt) : '—'}
                                    </strong>
                                </div>
                            </div>
                            <span className="atr-total-badge" title={`${tr('Comprado', 'Bought')} (+${pax})${apt ? ` + ${tr('Aptidões', 'Aptitudes')} (${formatarModificador(apt)})` : ''}`}>
                                {formatarModificador(total)}
                            </span>
                        </div>
                    );
                })}

                <div className="atr-energia-box">
                    <div className="atr-energia-box__titulo">
                        <strong>{tr('RESERVA DE ENERGIA', 'ENERGY POOL')}</strong>
                        <span>
                            TOTAL: <strong>{resumo.energiaMax} EN</strong>
                        </span>
                    </div>
                    <div className="atr-energia-controles-grid">
                        <div className="atr-energia-ctrl-item">
                            <span>{tr('BASE DO TIER', 'TIER BASE')} {tier.id}</span>
                            <strong className="atr-energia-fixo">{tier.energiaBase} EN</strong>
                        </div>
                        <div className="atr-energia-ctrl-item">
                            <span>+1 {tr('ENERGIA', 'ENERGY')} ({CUSTO_ENERGIA} PAX)</span>
                            <Passo
                                nome={tr('Energia com PAX', 'Energy with PAX')}
                                rotulo={tr('Energia comprada', 'Purchased Energy')}
                                valor={`+${energiaPax}`}
                                podeMenos={energiaPax > 0}
                                podeMais={resumo.paxDisponivel >= CUSTO_ENERGIA}
                                aoMenos={() => ajustarEnergia(-1)}
                                aoMais={() => ajustarEnergia(1)}
                            />
                        </div>
                    </div>
                    {energiaExtra > 0 && <p className="atr-energia-nota">+{energiaExtra} {tr('de Traços (Juventude Imprudente).', 'from Traits (Reckless Youth).')}</p>}
                </div>

                <div className="biologia-tracos-box">
                    <div className="biologia-traco-card">
                        <small>{tr('PERCEPÇÃO ÚNICA DA ESPÉCIE', 'SPECIES UNIQUE PERCEPTION')}</small>
                        <strong>{bio.percepcaoUnica.titulo}</strong>
                        <TextoExpansivel texto={bio.percepcaoUnica.descricao} />
                    </div>
                    {bio.complicacoes.map(c => (
                        <div className="biologia-traco-card biologia-traco-card--complicacao" key={c.titulo}>
                            <small>{tr('COMPLICAÇÃO DA ESPÉCIE • ATIVE PARA GANHAR 1 PONTO DE HERÓI', 'SPECIES COMPLICATION • TRIGGER IT TO GAIN 1 HERO POINT')}</small>
                            <strong>{c.titulo}</strong>
                            <TextoExpansivel texto={c.descricao} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
