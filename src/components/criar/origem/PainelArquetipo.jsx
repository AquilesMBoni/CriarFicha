'use client';

import { useState } from 'react';
import { useFicha } from '@/context/FichaContext';
import { ARQUETIPOS } from '@/data/arquetipos';
import { HABILIDADES_POR_ARQUETIPO } from '@/lib/calculos';
import { useTooltip } from './TooltipFlutuante';

/** Perfil tático: arquétipo, bônus, falha e 2 de 4 habilidades. */
export default function PainelArquetipo() {
    const { rascunho, resumo, definirArquetipo, alternarHabilidade } = useFicha();
    const { mostrar, ocultar } = useTooltip();
    const [previa, setPrevia] = useState(null);

    const arquetipo = resumo.arquetipo;
    const escolhidas = rascunho.origem.habilidadesArquetipo;
    const ultima = arquetipo.habilidades.find(h => h.textoCompleto === escolhidas[escolhidas.length - 1]);
    const emFoco = previa || ultima;

    return (
        <section className="raca-info-box">
            <span className="hud-micro-tag">PERFIL TÁTICO // ARQUÉTIPO (QUICKSTART)</span>
            <p className="arquetipo-intro">
                Escolha seu Arquétipo oficial, receba seu Bônus e Falha/Código, e selecione <strong>2 de 4 Habilidades de Arquétipo</strong>.
            </p>

            {/* Botões em vez de <select>: dá para comparar os 5 de uma vez */}
            <div className="arquetipo-opcoes" role="radiogroup" aria-label="Arquétipo tático de herói">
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
                        <small>{a.label.match(/\((.+)\)/)?.[1]}</small>
                    </button>
                ))}
            </div>

            <div className="raca-info-texto">
                <span className="arquetipo-linha">
                    <strong className="arquetipo-linha__bonus">Bônus de Arquétipo:</strong> {arquetipo.bonus}
                </span>
                <span className="arquetipo-linha">
                    <strong className="arquetipo-linha__falha">Falha / Código:</strong> {arquetipo.falha}
                </span>
                <span className="arquetipo-linha">
                    <strong className="arquetipo-linha__bonus">
                        4 Habilidades de Arquétipo (Escolha {HABILIDADES_POR_ARQUETIPO} — {escolhidas.length}/{HABILIDADES_POR_ARQUETIPO}):
                    </strong>
                </span>

                {arquetipo.habilidades.map(hab => {
                    const ativa = escolhidas.includes(hab.textoCompleto);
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
                            key={hab.textoCompleto}
                            type="button"
                            className={`arq-habilidade-btn${ativa ? ' ativo' : ''}${bloqueada ? ' bloqueada' : ''}`}
                            aria-pressed={ativa}
                            onPointerEnter={entrar}
                            onFocus={entrar}
                            onPointerLeave={sair}
                            onBlur={sair}
                            onClick={() => alternarHabilidade(hab.textoCompleto)}
                        >
                            <span>{hab.textoCompleto}</span>
                            <strong>{ativa ? '✓ ESCOLHIDA' : bloqueada ? 'LIMITE 2/2' : 'SELECIONAR'}</strong>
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
                        <span className="arq-habilidade-preview__vazio">Passe o mouse sobre uma habilidade acima para ler sua descrição completa.</span>
                    )}
                </div>
            </div>
        </section>
    );
}
