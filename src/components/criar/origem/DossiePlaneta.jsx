'use client';

import { useFicha } from '@/context/FichaContext';
import PlanetaVisualizador from './PlanetaVisualizador';
import CartaoEspecie from './CartaoEspecie';
import DivisorCircuito from './DivisorCircuito';
import PainelArquetipo from './PainelArquetipo';
import PainelAtributos from './PainelAtributos';
import SecaoEvolucao from './SecaoEvolucao';
import Paragrafos from '@/components/ui/Paragrafos';
import { tr } from '@/lib/idioma';

/** TELA 2 — dossiê do planeta e da espécie, com as escolhas de build. */
export default function DossiePlaneta({ planeta, aoVoltar, aoModeloCarregado, aoConfirmar }) {
    const { rascunho, resumo } = useFicha();
    const confirmada = rascunho.origem.confirmada;
    const faltam = resumo.pendencias.filter(p => p.modulo === 'origem' && p.id !== 'confirmar');

    return (
        <section className="planeta-tela" style={{ '--planeta-destaque': planeta.cor }} aria-live="polite">
            <div className="planeta-barra-topo">
                <button type="button" className="botao-voltar-galaxia" onClick={aoVoltar}>
                    {tr('✦ VOLTAR À GALÁXIA', '✦ BACK TO THE GALAXY')}
                </button>
                <span className="planeta-setor-tag">{planeta.setor}</span>
            </div>

            {/* SESSÃO 01 — MUNDO NATAL & AMOSTRA GENÉTICA */}
            <div className="dossie-sessao" data-sessao="01">
                <div className="planeta-grade-superior">
                    <section className="planeta-lado-esquerdo">
                        <div className="planeta-titulo-box">
                            <span className="hud-micro-tag">{planeta.tagMundo || `${tr('MUNDO NATAL', 'HOME WORLD')}${planeta.novo ? tr(' // NOVO NO QUICKSTART', ' // NEW IN THE QUICKSTART') : ''}`}</span>
                            <h2>{planeta.planeta}</h2>
                        </div>
                        <PlanetaVisualizador planeta={planeta} aoCarregar={aoModeloCarregado} />
                        <div className="planeta-info-inferior">
                            <span className="hud-micro-tag">{tr('DADOS PLANETÁRIOS & LOCALIZAÇÃO', 'PLANETARY DATA & LOCATION')}</span>
                            <Paragrafos texto={planeta.descricaoPlaneta} />
                        </div>
                    </section>

                    <section className="planeta-lado-direito">
                        <div className="especie-cabecalho">
                            <span className="hud-micro-tag">{tr('AMOSTRA GENÉTICA', 'GENETIC SAMPLE')}</span>
                            <h2>{planeta.especie}</h2>
                            <div className="especie-ben-nome">{planeta.designacao || tr('DESIGNAÇÃO OMNITRIX // FORMA BASE', 'OMNITRIX DESIGNATION // BASE FORM')}</div>
                        </div>
                        <Paragrafos texto={planeta.descricaoEspecie} className="especie-descricao" />
                        <CartaoEspecie planeta={planeta} />
                    </section>
                </div>
            </div>

            <DivisorCircuito texto={tr('MÓDULO 02 // BIOLOGIA, ARQUÉTIPO & ATRIBUTOS', 'MODULE 02 // BIOLOGY, ARCHETYPE & ATTRIBUTES')} semente={0} />

            {/* SESSÃO 02 — ARQUÉTIPO & ATRIBUTOS */}
            <div className="dossie-sessao" data-sessao="02">
                <div className="raca-atributos-grid">
                    <PainelArquetipo />
                    <PainelAtributos />
                </div>
            </div>

            <DivisorCircuito texto={tr('MÓDULO 03 // APTIDÕES EVOLUTIVAS & CAMINHOS', 'MODULE 03 // EVOLUTIONARY APTITUDES & PATHS')} semente={1} />

            {/* SESSÃO 03 — APTIDÕES E CAMINHOS EVOLUTIVOS */}
            <div className="dossie-sessao" data-sessao="03">
                <SecaoEvolucao />
            </div>

            <div className="origem-rodape-acoes">
                <div className="origem-checklist">
                    {faltam.length === 0 ? (
                        <p className="origem-feedback origem-feedback--ok" role="status">
                            {confirmada
                                ? tr(`✓ ${planeta.especie} registrado na ficha. Você pode continuar ajustando — tudo é salvo automaticamente.`, `✓ ${planeta.especie} saved to your sheet. You can keep tweaking — everything is saved automatically.`)
                                : tr('Tudo pronto! Confirme para registrar a origem na ficha.', 'All set! Confirm to save your origin to the sheet.')}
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
                    {confirmada ? tr('✓ ORIGEM REGISTRADA // IR PARA CONHECIMENTO', '✓ ORIGIN SAVED // GO TO SKILLS') : tr('CONFIRMAR ORIGEM & ARQUÉTIPO NA FICHA', 'CONFIRM ORIGIN & ARCHETYPE ON THE SHEET')}
                </button>
            </div>
        </section>
    );
}
