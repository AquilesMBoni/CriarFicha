'use client';

import Paragrafos from '@/components/ui/Paragrafos';
import { tr } from '@/lib/idioma';

/* Tabela de parâmetros. Cada célula leva o rótulo (data-rotulo) para,
   no celular, a tabela virar uma lista vertical (ver 55-celular.css). */
function TabelaParametros({ colunas, className = 'tier-tabela' }) {
    return (
        <div className="tier-tabela-wrap">
            <table className={className}>
                <thead>
                    <tr>
                        {colunas.map(([rotulo]) => (
                            <th key={rotulo}>{rotulo}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        {colunas.map(([rotulo, valor]) => (
                            <td key={rotulo} data-rotulo={rotulo}>
                                {valor}
                            </td>
                        ))}
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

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
                        <TabelaParametros
                            className="tier-tabela tier-tabela--referencia"
                            colunas={[
                                ['PAX', referencia.paxTotal],
                                [tr('Energia', 'Energy'), referencia.energiaBase],
                                [tr('Defesa', 'Defense'), referencia.defesaBase],
                                [tr('Bônus Ataque', 'Attack Bonus'), referencia.bonusAtaque],
                                [tr('Dado de Dano', 'Damage Die'), referencia.dadoDano],
                                [tr('Aptidão Máx.', 'Max Aptitude'), `${tr('Grau', 'Grade')} ${referencia.grauMax}`]
                            ]}
                        />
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

            <TabelaParametros
                colunas={[
                    ['PAX', s.pax],
                    [tr('Energia', 'Energy'), s.energia],
                    [tr('Defesa', 'Defense'), s.defesa],
                    [tr('Bônus Ataque', 'Attack Bonus'), s.bonusAtaque],
                    [tr('Dado de Tier', 'Tier Die'), s.dadoTier],
                    ['Tier Bonus', s.tierBonus],
                    [tr('Limite Atributo', 'Attribute Cap'), s.limiteAtributo],
                    [tr('Limite Aptidão', 'Aptitude Cap'), s.limiteAptidao]
                ]}
            />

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
