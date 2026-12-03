'use client';

import Paragrafos from '@/components/ui/Paragrafos';
import { tr } from '@/lib/idioma';

/** Painel da direita: descrição, tabela de parâmetros e botão de escolha. */
export default function PainelTier({ dados, referencia, escolhido, aoSelecionar }) {
    if (!dados.disponivel) {
        return (
            <>
                <div className="tier-painel__cabecalho">
                    <div>
                        <span className="tier-painel__tag">{tr('ESCALA DE CAMPANHA', 'CAMPAIGN SCALE')} // {dados.subtitulo}</span>
                        <h3>{dados.titulo}</h3>
                    </div>
                </div>
                <Paragrafos texto={dados.descricao} className="tier-painel__descricao" />

                {referencia && (
                    <>
                        <div className="tier-painel__subtitulo">{tr('REFERÊNCIA DA HERO SHEET (AINDA NÃO JOGÁVEL)', 'HERO SHEET REFERENCE (NOT PLAYABLE YET)')}</div>
                        <div className="tier-tabela-wrap">
                            <table className="tier-tabela tier-tabela--referencia">
                                <thead>
                                    <tr>
                                        <th>PAX</th>
                                        <th>{tr('Energia', 'Energy')}</th>
                                        <th>{tr('Defesa', 'Defense')}</th>
                                        <th>{tr('Bônus Ataque', 'Attack Bonus')}</th>
                                        <th>{tr('Dado de Dano', 'Damage Die')}</th>
                                        <th>{tr('Aptidão Máx.', 'Max Aptitude')}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>{referencia.paxTotal}</td>
                                        <td>{referencia.energiaBase}</td>
                                        <td>{referencia.defesaBase}</td>
                                        <td>{referencia.bonusAtaque}</td>
                                        <td>{referencia.dadoDano}</td>
                                        <td>{tr('Grau', 'Grade')} {referencia.grauMax}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                <div className="tier-em-breve-box">
                    <strong>{tr('EM BREVE', 'COMING SOON')}</strong>
                    <span>{tr('As regras completas deste Tier chegam com o Core Rulebook oficial.', 'Full rules for this Tier arrive with the official Core Rulebook.')}</span>
                </div>
            </>
        );
    }

    const s = dados.stats;
    return (
        <>
            <div className="tier-painel__cabecalho">
                <div>
                    <span className="tier-painel__tag">{tr('ESCALA DISPONÍVEL', 'AVAILABLE SCALE')} // {dados.subtitulo}</span>
                    <h3>{dados.titulo}</h3>
                </div>
            </div>

            <Paragrafos texto={dados.descricao} className="tier-painel__descricao" />
            <div className="tier-painel__subtitulo">{tr('PARÂMETROS OFICIAIS (QUICKSTART)', 'OFFICIAL PARAMETERS (QUICKSTART)')}</div>

            <div className="tier-tabela-wrap">
                <table className="tier-tabela">
                    <thead>
                        <tr>
                            <th>PAX</th>
                            <th>{tr('Energia', 'Energy')}</th>
                            <th>{tr('Defesa', 'Defense')}</th>
                            <th>{tr('Bônus Ataque', 'Attack Bonus')}</th>
                            <th>{tr('Dado de Tier', 'Tier Die')}</th>
                            <th>Tier Bonus</th>
                            <th>{tr('Limite Atributo', 'Attribute Cap')}</th>
                            <th>{tr('Limite Aptidão', 'Aptitude Cap')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>{s.pax}</td>
                            <td>{s.energia}</td>
                            <td>{s.defesa}</td>
                            <td>{s.bonusAtaque}</td>
                            <td>{s.dadoTier}</td>
                            <td>{s.tierBonus}</td>
                            <td>{s.limiteAtributo}</td>
                            <td>{s.limiteAptidao}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {dados.regrasExtras?.length > 0 && (
                <ul className="tier-regras-extras">
                    {dados.regrasExtras.map(regra => (
                        <li key={regra}>{regra}</li>
                    ))}
                </ul>
            )}

            <button type="button" className={`tier-botao-selecionar${escolhido ? ' ja-selecionado' : ''}`} onClick={aoSelecionar}>
                {escolhido ? tr('✓ TIER SELECIONADO PARA A FICHA', '✓ TIER SELECTED FOR YOUR SHEET') : `${tr('SELECIONAR', 'SELECT')} ${dados.titulo.toUpperCase()}`}
            </button>
        </>
    );
}
