'use client';

import { useState } from 'react';
import { useFicha } from '@/context/FichaContext';
import { ARQUETIPOS } from '@/data/arquetipos';
import { HABILIDADES_POR_ARQUETIPO } from '@/lib/calculos';
import { useTooltip } from './TooltipFlutuante';
import { tr } from '@/lib/idioma';

/** Perfil tático: arquétipo, bônus, falha e 2 de 4 habilidades. */
export default function PainelArquetipo() {
    const { rascunho, resumo, definirArquetipo, alternarHabilidade } = useFicha();
    const { mostrar, ocultar } = useTooltip();
    const [previa, setPrevia] = useState(null);

    const arquetipo = resumo.arquetipo;
    const escolhidas = rascunho.origem.habilidadesArquetipo;
    const ultima = arquetipo.habilidades.find(h => h.chave === escolhidas[escolhidas.length - 1]);
    const emFoco = previa || ultima;

    return (
        <section className="raca-info-box">
            <span className="hud-micro-tag">{tr('PERFIL TÁTICO // ARQUÉTIPO (QUICKSTART)', 'TACTICAL PROFILE // ARCHETYPE (QUICKSTART)')}</span>
            <p className="arquetipo-intro">
                {tr('Escolha seu Arquétipo oficial, receba seu Bônus e Falha/Código, e selecione ', 'Choose your official Archetype, get its Bonus and Flaw/Code, and pick ')}
                <strong>{tr('2 de 4 Habilidades de Arquétipo', '2 of 4 Archetype Abilities')}</strong>.
            </p>

            {/* Botões em vez de <select>: dá para comparar os 5 de uma vez */}
            <div className="arquetipo-opcoes" role="radiogroup" aria-label={tr('Arquétipo tático de herói', 'Hero tactical archetype')}>
                {ARQUETIPOS.map(a => (
                    <button
                        key={a.id}
                        type="button"
                        role="radio"
                        aria-checked={a.id === arquetipo.id}
                        className={`arquetipo-opcao${a.id === arquetipo.id ? ' ativo' : ''}`}
                        onClick={() => a.id !== arquetipo.id && definirArquetipo(a.id)}
                    >
                        <strong>{a.nome}</strong>
                        {a.label !== a.nome && <small>{a.label.match(/\((.+)\)/)?.[1]}</small>}
                    </button>
                ))}
            </div>

            <div className="raca-info-texto">
                <span className="arquetipo-linha">
                    <strong className="arquetipo-linha__bonus">{tr('Bônus de Arquétipo:', 'Archetype Bonus:')}</strong> {arquetipo.bonus}
                </span>
                <span className="arquetipo-linha">
                    <strong className="arquetipo-linha__falha">{tr('Falha / Código:', 'Flaw / Code:')}</strong> {arquetipo.falha}
                </span>
                <span className="arquetipo-linha">
                    <strong className="arquetipo-linha__bonus">
                        {tr('4 Habilidades de Arquétipo (Escolha', '4 Archetype Abilities (Choose')} {HABILIDADES_POR_ARQUETIPO} — {escolhidas.length}/{HABILIDADES_POR_ARQUETIPO}):
                    </strong>
                </span>

                {arquetipo.habilidades.map(hab => {
                    const ativa = escolhidas.includes(hab.chave);
                    const bloqueada = !ativa && escolhidas.length >= HABILIDADES_POR_ARQUETIPO;
                    const entrar = e => {
                        mostrar({ titulo: hab.nome, meta: hab.meta, descricao: hab.descricao }, e.currentTarget);
                        setPrevia(hab);
                    };
                    const sair = () => {
                        ocultar();
                        setPrevia(null);
                    };
                    return (
                        <button
                            key={hab.chave}
                            type="button"
                            className={`arq-habilidade-btn${ativa ? ' ativo' : ''}${bloqueada ? ' bloqueada' : ''}`}
                            aria-pressed={ativa}
                            onPointerEnter={entrar}
                            onFocus={entrar}
                            onPointerLeave={sair}
                            onBlur={sair}
                            onClick={() => alternarHabilidade(hab.chave)}
                        >
                            <span>{hab.textoCompleto}</span>
                            <strong>{ativa ? tr('✓ ESCOLHIDA', '✓ CHOSEN') : bloqueada ? tr('LIMITE 2/2', 'LIMIT 2/2') : tr('SELECIONAR', 'SELECT')}</strong>
                        </button>
                    );
                })}

                <div className="arq-habilidade-preview">
                    {emFoco ? (
                        <>
                            <div className="arq-habilidade-preview__cabecalho">
                                <strong>{emFoco.nome}</strong>
                                <span>{emFoco.meta}</span>
                            </div>
                            <div>{emFoco.descricao}</div>
                        </>
                    ) : (
                        <span className="arq-habilidade-preview__vazio">{tr('Passe o mouse sobre uma habilidade acima para ler sua descrição completa.', 'Hover over an ability above to read its full description.')}</span>
                    )}
                </div>
            </div>
        </section>
    );
}
