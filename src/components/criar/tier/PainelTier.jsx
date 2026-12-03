'use client';

import Paragrafos from '@/components/ui/Paragrafos';

/** Painel da direita: descrição, tabela de parâmetros e botão de escolha. */
export default function PainelTier({ dados, referencia, escolhido, aoSelecionar }) {
    if (!dados.disponivel) {
        return (
            <>
                <div className="tier-painel__cabecalho">
                    <div>
                        <span className="tier-painel__tag">ESCALA DE CAMPANHA // {dados.subtitulo}</span>
                        <h3>{dados.titulo}</h3>
                    </div>
                </div>
                <Paragrafos texto={dados.descricao} className="tier-painel__descricao" />

                {referencia && (
                    <>
                        <div className="tier-painel__subtitulo">REFERÊNCIA DA HERO SHEET (AINDA NÃO JOGÁVEL)</div>
                        <div className="tier-tabela-wrap">
                            <table className="tier-tabela tier-tabela--referencia">
                                <thead>
                                    <tr>
                                        <th>PAX</th>
                                        <th>Energia</th>
                                        <th>Defesa</th>
                                        <th>Bônus Ataque</th>
                                        <th>Dado de Dano</th>
                                        <th>Aptidão Máx.</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>{referencia.paxTotal}</td>
                                        <td>{referencia.energiaBase}</td>
                                        <td>{referencia.defesaBase}</td>
                                        <td>{referencia.bonusAtaque}</td>
                                        <td>{referencia.dadoDano}</td>
                                        <td>Grau {referencia.grauMax}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                <div className="tier-em-breve-box">
                    <strong>EM BREVE</strong>
                    <span>As regras completas deste Tier chegam com o Core Rulebook oficial.</span>
                </div>
            </>
        );
    }

    const s = dados.stats;
    return (
        <>
            <div className="tier-painel__cabecalho">
                <div>
                    <span className="tier-painel__tag">ESCALA DISPONÍVEL // {dados.subtitulo}</span>
                    <h3>{dados.titulo}</h3>
                </div>
            </div>

            <Paragrafos texto={dados.descricao} className="tier-painel__descricao" />
            <div className="tier-painel__subtitulo">PARÂMETROS OFICIAIS (QUICKSTART)</div>

            <div className="tier-tabela-wrap">
                <table className="tier-tabela">
                    <thead>
                        <tr>
                            <th>PAX</th>
                            <th>Energia</th>
                            <th>Defesa</th>
                            <th>Bônus Ataque</th>
                            <th>Dado de Tier</th>
                            <th>Tier Bonus</th>
                            <th>Limite Atributo</th>
                            <th>Limite Aptidão</th>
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
                {escolhido ? '✓ TIER SELECIONADO PARA A FICHA' : `SELECIONAR ${dados.titulo.toUpperCase()}`}
            </button>
        </>
    );
}
