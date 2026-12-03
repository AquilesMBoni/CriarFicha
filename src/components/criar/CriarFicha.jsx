'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useFicha } from '@/context/FichaContext';
import { useInterface } from '@/context/InterfaceContext';
import { iniciarFundoTech } from '@/lib/efeitos/circuitosTech';
import { DADOS_TIERS } from '@/data/tiers';
import { MODULOS, obterModulo } from './modulos';
import CartaoEtapa from './CartaoEtapa';
import PaxHud from './PaxHud';
import StepperModulos from './StepperModulos';
import NavegacaoModulo from './NavegacaoModulo';
import { useViagemEspacial } from './ViagemEspacial';
import ModuloTier from './tier/ModuloTier';
import ModuloOrigem from './origem/ModuloOrigem';
import ModuloConhecimento from './conhecimento/ModuloConhecimento';
import ModuloDetalhes from './detalhes/ModuloDetalhes';
import { tr } from '@/lib/idioma';

const COMPONENTES = {
    tier: ModuloTier,
    origem: ModuloOrigem,
    conhecimento: ModuloConhecimento,
    detalhes: ModuloDetalhes
};

/* Texto do selo de cada cartão no hub */
function badgeDoModulo(id, rascunho, resumo) {
    switch (id) {
        case 'tier':
            return rascunho.tier ? `${tr('SELECIONADO', 'SELECTED')}: ${DADOS_TIERS[rascunho.tier].titulo.toUpperCase()} (${resumo.tier.paxTotal} PAX)` : null;
        case 'origem':
            if (!resumo.planeta) return null;
            return `${rascunho.origem.confirmada ? tr('ORIGEM', 'ORIGIN') : tr('EM ANDAMENTO', 'IN PROGRESS')}: ${resumo.planeta.especieCurta} • ${resumo.arquetipo.nome.toUpperCase()}`;
        case 'conhecimento': {
            const c = rascunho.conhecimentos.length;
            const t = rascunho.tracos.length;
            return c || t ? tr(`${c} CONHECIMENTO${c === 1 ? '' : 'S'} • ${t} TRAÇO${t === 1 ? '' : 'S'}`, `${c} SKILL${c === 1 ? '' : 'S'} • ${t} TRAIT${t === 1 ? '' : 'S'}`) : null;
        }
        case 'detalhes':
            return rascunho.detalhes.heroName.trim() ? `${tr('HERÓI', 'HERO')}: ${rascunho.detalhes.heroName.trim().toUpperCase()}` : null;
        default:
            return null;
    }
}

/**
 * HUB DO CRIAR FICHA
 * Quatro cartões → cada um abre seu módulo num painel expandido.
 * O rascunho fica salvo na sessão: dá para fechar, trocar de página e voltar.
 */
export default function CriarFicha() {
    const { rascunho, resumo, hidratado, marcarVisitado, resetarRascunho } = useFicha();
    const { setMenuVisivel } = useInterface();
    const viagem = useViagemEspacial();

    const [ativo, setAtivo] = useState(null);
    const [confirmarReset, setConfirmarReset] = useState(false);
    const [abrindo, setAbrindo] = useState(false);

    const canvasRef = useRef(null);
    const cabecalhoRef = useRef(null);
    const cartoesRef = useRef([]);
    const painelRef = useRef(null);
    const estadoFundo = useRef({ cartaoHover: null, foco: false });

    /* Fundo de circuitos */
    useEffect(
        () =>
            iniciarFundoTech(canvasRef.current, () => ({
                cabecalho: cabecalhoRef.current,
                cartoes: cartoesRef.current.filter(Boolean),
                cartaoHover: estadoFundo.current.cartaoHover,
                foco: estadoFundo.current.foco
            })),
        []
    );

    useEffect(() => {
        estadoFundo.current.foco = Boolean(ativo);
        setMenuVisivel(!ativo);
        if (ativo) marcarVisitado(ativo);
    }, [ativo, setMenuVisivel, marcarVisitado]);

    /* Ao sair da página, o Omnitrix volta a aparecer */
    useEffect(() => () => setMenuVisivel(true), [setMenuVisivel]);

    /* Link direto: /criar-fichas/#origem abre o módulo (lido antes de qualquer efeito mexer na URL) */
    const hashInicial = useRef(typeof window !== 'undefined' ? window.location.hash.replace('#', '') : '');
    useEffect(() => {
        if (!hidratado) return;
        if (COMPONENTES[hashInicial.current]) setAtivo(hashInicial.current);
        hashInicial.current = '';
        const aoMudarHash = () => {
            const id = window.location.hash.replace('#', '');
            if (COMPONENTES[id]) setAtivo(id);
        };
        window.addEventListener('hashchange', aoMudarHash);
        return () => window.removeEventListener('hashchange', aoMudarHash);
    }, [hidratado]);

    useEffect(() => {
        if (hashInicial.current) return;
        const url = `${window.location.pathname}${window.location.search}${ativo ? `#${ativo}` : ''}`;
        window.history.replaceState(null, '', url);
    }, [ativo]);

    const fechar = useCallback(() => {
        setAtivo(null);
        estadoFundo.current.cartaoHover = null;
        cartoesRef.current.forEach(c => c && (c.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)'));
    }, []);

    useEffect(() => {
        const aoTecla = e => {
            if (e.key === 'Escape' && ativo && !document.querySelector('.especie-modal-fullscreen:not(.oculto)')) fechar();
        };
        document.addEventListener('keydown', aoTecla);
        return () => document.removeEventListener('keydown', aoTecla);
    }, [ativo, fechar]);

    /** Abre a partir do hub, com a animação do cartão voando (ou viagem espacial na Origem) */
    const abrir = useCallback(
        (id, cartao) => {
            if (abrindo) return;
            setAbrindo(true);

            if (id === 'origem') {
                viagem.iniciar({ aoRevelar: () => setAtivo('origem'), aoFinalizar: () => setAbrindo(false) });
                return;
            }

            const rect = cartao.getBoundingClientRect();
            const clone = cartao.cloneNode(true);
            clone.classList.add('cartao-clone-voando');
            Object.assign(clone.style, { top: `${rect.top}px`, left: `${rect.left}px`, width: `${rect.width}px`, height: `${rect.height}px`, transform: 'none' });
            document.body.appendChild(clone);

            requestAnimationFrame(() => {
                const w = Math.min(460, window.innerWidth * 0.88);
                Object.assign(clone.style, {
                    top: `${(window.innerHeight - 340) / 2}px`,
                    left: `${(window.innerWidth - w) / 2}px`,
                    width: `${w}px`,
                    height: '340px',
                    borderColor: 'var(--verde-claro)',
                    boxShadow: '0 0 60px hsl(var(--neon-hsl) / 0.65)'
                });
            });
            setTimeout(() => {
                const w = Math.min(1380, window.innerWidth * 0.89);
                const h = window.innerHeight * 0.75;
                Object.assign(clone.style, { top: `${Math.max(105, (window.innerHeight - h) / 2)}px`, left: `${(window.innerWidth - w) / 2}px`, width: `${w}px`, height: `${h}px` });
            }, 340);
            setTimeout(() => {
                setAtivo(id);
                clone.remove();
                setAbrindo(false);
            }, 720);
        },
        [abrindo, viagem]
    );

    /** Troca de módulo com o painel já aberto (stepper / botões próximo-anterior) */
    const trocar = useCallback(
        id => {
            const subir = () => painelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (id === 'origem') {
                viagem.iniciar({
                    aoRevelar: () => {
                        setAtivo('origem');
                        window.scrollTo(0, 0);
                    }
                });
                return;
            }
            setAtivo(id);
            requestAnimationFrame(subir);
        },
        [viagem]
    );

    const Modulo = ativo ? COMPONENTES[ativo] : null;
    const concluidos = MODULOS.filter(m => resumo.status[m.id]).length;

    return (
        <div className="body-criar">
            <canvas id="canvas-tech" ref={canvasRef} aria-hidden="true" />

            <main className="criar-main">
                <div className={`criar-cabecalho${ativo ? ' oculto' : ''}`} ref={cabecalhoRef}>
                    <h1>{tr('Criar Ficha', 'Create Sheet')}</h1>
                    <p>{tr('ESCOLHA AS ETAPAS ABAIXO PARA CONSTRUIR SEU PERSONAGEM', 'CHOOSE THE STEPS BELOW TO BUILD YOUR CHARACTER')}</p>

                    {hidratado && (
                        <div className="criar-progresso">
                            <div className="criar-progresso__trilho" aria-hidden="true">
                                <span style={{ width: `${(concluidos / MODULOS.length) * 100}%` }} />
                            </div>
                            <span className="criar-progresso__texto">
                                {tr(`${concluidos}/${MODULOS.length} MÓDULOS • ${resumo.paxDisponivel} DE ${resumo.tier.paxTotal} PAX DISPONÍVEIS`, `${concluidos}/${MODULOS.length} MODULES • ${resumo.paxDisponivel} OF ${resumo.tier.paxTotal} PAX AVAILABLE`)}
                            </span>
                            {(concluidos > 0 || resumo.planeta) && (
                                <button
                                    type="button"
                                    className={`criar-progresso__reset${confirmarReset ? ' confirmar' : ''}`}
                                    onClick={() => {
                                        if (!confirmarReset) {
                                            setConfirmarReset(true);
                                            setTimeout(() => setConfirmarReset(false), 4000);
                                            return;
                                        }
                                        setConfirmarReset(false);
                                        resetarRascunho();
                                    }}
                                >
                                    {confirmarReset ? tr('CLIQUE DE NOVO PARA APAGAR', 'CLICK AGAIN TO ERASE') : tr('↺ RECOMEÇAR FICHA', '↺ RESTART SHEET')}
                                </button>
                            )}
                        </div>
                    )}
                </div>

                <section className={`cartoes-grade${ativo ? ' oculto' : ''}`} aria-label={tr('Etapas da ficha', 'Sheet steps')}>
                    {MODULOS.map((m, i) => (
                        <CartaoEtapa
                            key={m.id}
                            ref={el => (cartoesRef.current[i] = el)}
                            modulo={m}
                            concluido={hidratado && resumo.status[m.id]}
                            badge={hidratado ? badgeDoModulo(m.id, rascunho, resumo) : null}
                            aoAbrir={abrir}
                            aoHover={el => (estadoFundo.current.cartaoHover = el)}
                        />
                    ))}
                </section>

                <section ref={painelRef} className={`aba-expandida${ativo ? ' ativa' : ''}`} aria-hidden={!ativo}>
                    {ativo && (
                        <>
                            <div className="aba-expandida__topo">
                                <button type="button" className="botao-voltar-hub" onClick={fechar}>
                                    {tr('← VOLTAR AOS MÓDULOS', '← BACK TO MODULES')}
                                </button>
                                <StepperModulos ativo={ativo} aoTrocar={trocar} />
                                {ativo !== 'tier' ? <PaxHud /> : <span className="aba-expandida__status">{tr('MÓDULO ATIVO', 'ACTIVE MODULE')} // {obterModulo(ativo).titulo.toUpperCase()}</span>}
                            </div>

                            <div className="aba-conteudo ativo" data-conteudo={ativo} key={ativo}>
                                <Modulo aoTrocar={trocar} aoFechar={fechar} />
                            </div>

                            <NavegacaoModulo atual={ativo} aoTrocar={trocar} />
                        </>
                    )}
                </section>
            </main>
        </div>
    );
}
