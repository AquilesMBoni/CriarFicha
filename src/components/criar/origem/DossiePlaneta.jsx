'use client';

import { useFicha } from '@/context/FichaContext';
import PlanetaVisualizador from './PlanetaVisualizador';
import CartaoEspecie from './CartaoEspecie';
import DivisorCircuito from './DivisorCircuito';
import PainelArquetipo from './PainelArquetipo';
import PainelAtributos from './PainelAtributos';
import SecaoEvolucao from './SecaoEvolucao';
import Paragrafos from '@/components/ui/Paragrafos';

/** TELA 2 — dossiê do planeta e da espécie, com as escolhas de build. */
export default function DossiePlaneta({ planeta, aoVoltar, aoModeloCarregado, aoConfirmar }) {
    const { rascunho, resumo } = useFicha();
    const confirmada = rascunho.origem.confirmada;
    const faltam = resumo.pendencias.filter(p => p.modulo === 'origem' && !p.texto.startsWith('Confirme'));

    return (
        <section className="planeta-tela" style={{ '--planeta-destaque': planeta.cor }} aria-live="polite">
            <div className="planeta-barra-topo">
                <button type="button" className="botao-voltar-galaxia" onClick={aoVoltar}>
                    ✦ VOLTAR À GALÁXIA
                </button>
                <span className="planeta-setor-tag">{planeta.setor}</span>
            </div>

            {/* SESSÃO 01 — MUNDO NATAL & AMOSTRA GENÉTICA */}
            <div className="dossie-sessao" data-sessao="01">
                <div className="planeta-grade-superior">
                    <section className="planeta-lado-esquerdo">
                        <div className="planeta-titulo-box">
                            <span className="hud-micro-tag">{planeta.tagMundo || `MUNDO NATAL${planeta.novo ? ' // NOVO NO QUICKSTART' : ''}`}</span>
                            <h2>{planeta.planeta}</h2>
                        </div>
                        <PlanetaVisualizador planeta={planeta} aoCarregar={aoModeloCarregado} />
                        <div className="planeta-info-inferior">
                            <span className="hud-micro-tag">DADOS PLANETÁRIOS &amp; LOCALIZAÇÃO</span>
                            <Paragrafos texto={planeta.descricaoPlaneta} />
                        </div>
                    </section>

                    <section className="planeta-lado-direito">
                        <div className="especie-cabecalho">
                            <span className="hud-micro-tag">AMOSTRA GENÉTICA</span>
                            <h2>{planeta.especie}</h2>
                            <div className="especie-ben-nome">{planeta.designacao || 'DESIGNAÇÃO OMNITRIX // FORMA BASE'}</div>
                        </div>
                        <Paragrafos texto={planeta.descricaoEspecie} className="especie-descricao" />
                        <CartaoEspecie planeta={planeta} />
                    </section>
                </div>
            </div>

            <DivisorCircuito texto="MÓDULO 02 // BIOLOGIA, ARQUÉTIPO & ATRIBUTOS" semente={0} />

            {/* SESSÃO 02 — ARQUÉTIPO & ATRIBUTOS */}
            <div className="dossie-sessao" data-sessao="02">
                <div className="raca-atributos-grid">
                    <PainelArquetipo />
                    <PainelAtributos />
                </div>
            </div>

            <DivisorCircuito texto="MÓDULO 03 // APTIDÕES EVOLUTIVAS & CAMINHOS" semente={1} />

            {/* SESSÃO 03 — APTIDÕES E CAMINHOS EVOLUTIVOS */}
            <div className="dossie-sessao" data-sessao="03">
                <SecaoEvolucao />
            </div>

            <div className="origem-rodape-acoes">
                <div className="origem-checklist">
                    {faltam.length === 0 ? (
                        <p className="origem-feedback origem-feedback--ok" role="status">
                            {confirmada
                                ? `✓ ${planeta.especie} registrado na ficha. Você pode continuar ajustando — tudo é salvo automaticamente.`
                                : 'Tudo pronto! Confirme para registrar a origem na ficha.'}
                        </p>
                    ) : (
                        <ul className="origem-checklist__lista">
                            {faltam.map(p => (
                                <li key={p.texto}>{p.texto}</li>
                            ))}
                        </ul>
                    )}
                </div>
                <button
                    type="button"
                    className={`tier-botao-selecionar${confirmada ? ' ja-selecionado' : ''}`}
                    style={{ '--tier-cor': 'var(--verde-claro)' }}
                    onClick={aoConfirmar}
                >
                    {confirmada ? '✓ ORIGEM REGISTRADA // IR PARA CONHECIMENTO' : 'CONFIRMAR ORIGEM & ARQUÉTIPO NA FICHA'}
                </button>
            </div>
        </section>
    );
}
