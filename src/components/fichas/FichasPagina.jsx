'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useFicha } from '@/context/FichaContext';
import { useToast } from '@/context/ToastContext';
import { iniciarFundoTech } from '@/lib/efeitos/circuitosTech';
import CartaSumo from '@/components/ui/CartaSumo';
import CartaoFicha from './CartaoFicha';
import FolhaHeroRecord from './FolhaHeroRecord';

/**
 * PÁGINA FICHAS — fichas concluídas nesta sessão + exemplos do QuickStart.
 * Edite direto na folha e baixe o PDF interativo de 2 páginas.
 */
export default function FichasPagina() {
    const { fichas, hidratado, atualizarFicha, removerFicha, carregarExemplos } = useFicha();
    const { notificar } = useToast();
    const [selecionadaId, setSelecionadaId] = useState(null);
    const [gerando, setGerando] = useState(false);
    const [confirmarRemocao, setConfirmarRemocao] = useState(false);

    const canvasRef = useRef(null);
    const topoRef = useRef(null);
    const folhaRef = useRef(null);

    useEffect(() => iniciarFundoTech(canvasRef.current, () => ({ cabecalho: topoRef.current, simples: true })), []);

    /* /fichas/?ficha=ID abre a ficha recém-criada */
    useEffect(() => {
        if (!hidratado) return;
        const id = new URLSearchParams(window.location.search).get('ficha');
        if (id && fichas.some(f => f.id === id)) {
            setSelecionadaId(id);
            window.history.replaceState(null, '', window.location.pathname);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [hidratado]);

    const ativa = fichas.find(f => f.id === selecionadaId) || fichas[fichas.length - 1] || null;

    useEffect(() => setConfirmarRemocao(false), [ativa?.id]);

    const baixarPdf = async () => {
        if (!ativa || !folhaRef.current) return;
        setGerando(true);
        try {
            const { gerarPdfHeroRecord } = await import('@/lib/pdf/gerarPdfHeroRecord');
            await gerarPdfHeroRecord({ raiz: folhaRef.current, tier: ativa.tier, nomePadrao: ativa.heroName || 'Hero_Record' });
            notificar('PDF editável gerado! Confira seus downloads.', 'sucesso');
        } catch (erro) {
            console.error('Erro ao gerar o PDF editável:', erro);
            notificar('Ocorreu um erro ao gerar o PDF editável.', 'erro');
        } finally {
            setGerando(false);
        }
    };

    const exemplos = () => setSelecionadaId(carregarExemplos());

    return (
        <div className="body-criar body-fichas">
            <canvas id="canvas-tech" ref={canvasRef} aria-hidden="true" />

            <main className="fichas-main">
                <section className="fichas-topo" ref={topoRef}>
                    {/* Carta de sumô presa nos circuitos, quase escondida pela linha do topo */}
                    <CartaSumo id="fichas" className="carta-sumo-escondida--fichas" rotacao={-9} />
                    <div>
                        <span className="fichas-etiqueta">BANCO DE DADOS TEMPORÁRIO // SESSÃO ATUAL</span>
                        <h1>Fichas Registradas</h1>
                        <p>Edite os valores ou marque as caixas diretamente na folha e baixe o PDF interativo de 2 páginas.</p>
                    </div>
                    <div className="fichas-topo__acoes">
                        <Link href="/criar-fichas/" className="botao-hud-secundario">
                            + NOVA FICHA
                        </Link>
                        <button type="button" className="botao-hud-secundario" onClick={exemplos}>
                            CARREGAR EXEMPLO
                        </button>
                    </div>
                </section>

                {hidratado && fichas.length === 0 && (
                    <section className="fichas-vazio">
                        <div className="fichas-vazio__icone">✳</div>
                        <h2>Nenhuma ficha salva nesta sessão</h2>
                        <p>
                            Conclua um personagem no módulo <strong>Criar Fichas</strong> ou carregue um modelo de exemplo para testar a exportação em PDF editável. As fichas ficam
                            guardadas até você fechar esta aba.
                        </p>
                        <div className="fichas-vazio__botoes">
                            <Link href="/criar-fichas/" className="tier-botao-selecionar" style={{ '--tier-cor': 'var(--verde-claro)' }}>
                                IR PARA CRIAR FICHAS
                            </Link>
                            <button type="button" className="botao-hud-secundario" onClick={exemplos}>
                                TESTAR COM FICHA DE EXEMPLO
                            </button>
                        </div>
                    </section>
                )}

                {fichas.length > 0 && (
                    <section className="fichas-lista-sessao" aria-label="Fichas salvas na sessão">
                        {fichas.map(f => (
                            <CartaoFicha key={f.id} ficha={f} ativa={f.id === ativa?.id} aoSelecionar={() => setSelecionadaId(f.id)} />
                        ))}
                    </section>
                )}

                {ativa && (
                    <>
                        <section className="ficha-acoes-barra">
                            <div className="ficha-acoes-barra__info">
                                <span className="ficha-acoes-barra__tag">PDF INTERATIVO (ACROFORM) // PRONTO PARA DOWNLOAD</span>
                                <strong>
                                    {ativa.heroName || 'Personagem'} (Tier {ativa.tier || 'D'})
                                </strong>
                                <small>Os campos continuam editáveis aqui e dentro do PDF baixado. Suas edições ficam salvas nesta sessão.</small>
                            </div>
                            <div className="ficha-acoes-barra__botoes">
                                <button type="button" className="tier-botao-selecionar" style={{ '--tier-cor': 'var(--verde-claro)' }} onClick={baixarPdf} disabled={gerando}>
                                    {gerando ? 'GERANDO PDF EDITÁVEL...' : '⬇ BAIXAR PDF EDITÁVEL (2 PÁGINAS)'}
                                </button>
                                <button
                                    type="button"
                                    className="botao-hud-perigo"
                                    onClick={() => {
                                        if (!confirmarRemocao) {
                                            setConfirmarRemocao(true);
                                            return;
                                        }
                                        removerFicha(ativa.id);
                                        setSelecionadaId(null);
                                    }}
                                >
                                    {confirmarRemocao ? 'CONFIRMAR REMOÇÃO?' : 'REMOVER DA SESSÃO'}
                                </button>
                            </div>
                        </section>

                        <section className="folha-ficha-wrapper" aria-label="Pré-visualização editável da ficha">
                            <FolhaHeroRecord key={ativa.id} ref={folhaRef} ficha={ativa} aoEditar={patch => atualizarFicha(ativa.id, patch)} />
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}
