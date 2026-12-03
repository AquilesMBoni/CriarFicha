'use client';

/* =========================================================
   ESTADO DA FICHA (SÓ NA SESSÃO)
   - O rascunho e as fichas concluídas ficam no sessionStorage:
     sobrevivem à navegação e ao F5, mas somem ao fechar a aba,
     exatamente como na versão anterior do site.
   - Todas as regras de PAX passam por calcularResumo().
========================================================= */

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import { ATRIBUTOS } from '@/data/atributos';
import { DADOS_TIERS } from '@/data/tiers';
import { obterBiologia } from '@/data/especies';
import { fichasProntas } from '@/data/fichasProntas';
import { CONHECIMENTOS } from '@/data/conhecimentos';
import { TRACOS } from '@/data/tracos';
import { EQUIPAMENTOS } from '@/data/equipamentos';
import { chaveDaHabilidade } from '@/data/arquetipos';
import {
    tracoPermitido,
    CONHECIMENTO_TECNOCEREBRO,
    CUSTO_ATRIBUTO,
    CUSTO_ENERGIA,
    HABILIDADES_POR_ARQUETIPO,
    calcularResumo,

    montarFichaFinal,
    rascunhoInicial
} from '@/lib/calculos';
import { useToast } from './ToastContext';
import { useIdioma } from './IdiomaContext';
import { tr } from '@/lib/idioma';

/* v3: regras revisadas pelo QuickStart (sem Determinação / base racial) */
const CHAVE_RASCUNHO = 'ben10_ficha_rascunho_v3';
const CHAVE_FICHAS = 'ben10_fichas_salvas_v3';

const LISTAS = { conhecimentos: CONHECIMENTOS, tracos: TRACOS, equipamentos: EQUIPAMENTOS };

function lerSessao(chave, padrao) {
    try {
        const bruto = sessionStorage.getItem(chave);
        return bruto ? JSON.parse(bruto) : padrao;
    } catch {
        return padrao;
    }
}

/* Garante que rascunhos antigos/incompletos ganhem os campos novos */
function mesclarRascunho(salvo) {
    const base = rascunhoInicial();
    if (!salvo || typeof salvo !== 'object') return base;
    return {
        ...base,
        ...salvo,
        origem: {
            ...base.origem,
            ...(salvo.origem || {}),
            habilidadesArquetipo: (salvo.origem?.habilidadesArquetipo || []).map(chaveDaHabilidade),
            atributosPax: { ...base.origem.atributosPax, ...(salvo.origem?.atributosPax || {}) }
        },
        detalhes: { ...base.detalhes, ...(salvo.detalhes || {}) }
    };
}

function limitarAtributosAoTier(origem, limite) {
    const atributosPax = { ...origem.atributosPax };
    ATRIBUTOS.forEach(({ id }) => (atributosPax[id] = Math.min(atributosPax[id] || 0, limite)));
    return { ...origem, atributosPax };
}

function reducer(estado, acao) {
    const r = estado.rascunho;
    const comRascunho = rascunho => ({ ...estado, rascunho });
    const comOrigem = origem => comRascunho({ ...r, origem });

    switch (acao.tipo) {
        case 'HIDRATAR':
            return { ...estado, ...acao.dados, hidratado: true };

        case 'MARCAR_VISITADO':
            return r.visitados.includes(acao.modulo) ? estado : comRascunho({ ...r, visitados: [...r.visitados, acao.modulo] });

        case 'DEFINIR_TIER':
            return comRascunho({ ...r, tier: acao.tier });

        case 'SELECIONAR_PLANETA': {
            if (r.origem.planetaId === acao.planetaId) return estado;
            const bio = obterBiologia(acao.planetaId);
            const origem = limitarAtributosAoTier(
                {
                    ...r.origem,
                    planetaId: acao.planetaId,
                    aptidoes: r.origem.aptidoes.filter(id => id === 'arsenal-omni-tech-universal' || bio.aptidoes.includes(id)),
                    caminhoId: bio.caminhosEvolutivos[0]?.id || null,
                    confirmada: false
                },
                acao.limite
            );
            /* Traços restritos a outras espécies (ex.: Escala Minúscula) saem da ficha */
            const tracos = r.tracos.filter(id => tracoPermitido(TRACOS.find(t => t.id === id) || {}, acao.planetaId));
            return comRascunho({ ...r, origem, tracos });
        }

        case 'DEFINIR_ARQUETIPO':
        {
            const origem = { ...r.origem, arquetipoId: acao.arquetipoId, habilidadesArquetipo: [] };
            /* Tecnocérebro já vem com o Conhecimento Tech (grátis) */
            const conhecimentos =
                acao.arquetipoId === 'o-tecnocerebro' && !r.conhecimentos.includes(CONHECIMENTO_TECNOCEREBRO)
                    ? [...r.conhecimentos, CONHECIMENTO_TECNOCEREBRO]
                    : r.conhecimentos;
            return comRascunho({ ...r, origem, conhecimentos });
        }

        case 'ALTERNAR_HABILIDADE': {
            const atuais = r.origem.habilidadesArquetipo;
            const habilidadesArquetipo = atuais.includes(acao.habilidade)
                ? atuais.filter(h => h !== acao.habilidade)
                : [...atuais, acao.habilidade].slice(-HABILIDADES_POR_ARQUETIPO);
            return comOrigem({ ...r.origem, habilidadesArquetipo });
        }

        case 'AJUSTAR_ATRIBUTO': {
            const valor = Math.max(0, (r.origem.atributosPax[acao.atributo] || 0) + acao.delta);
            return comOrigem({ ...r.origem, atributosPax: { ...r.origem.atributosPax, [acao.atributo]: valor } });
        }

        case 'AJUSTAR_ENERGIA':
            return comOrigem({ ...r.origem, energiaPax: Math.max(0, (r.origem.energiaPax || 0) + acao.delta) });

        case 'ALTERNAR_APTIDAO': {
            const lista = r.origem.aptidoes;
            const aptidoes = lista.includes(acao.id) ? lista.filter(id => id !== acao.id) : [...lista, acao.id];
            return comOrigem({ ...r.origem, aptidoes });
        }

        case 'DEFINIR_CAMINHO':
            return comOrigem({ ...r.origem, caminhoId: acao.id });

        case 'CONFIRMAR_ORIGEM':
            return comOrigem({ ...r.origem, confirmada: true });

        case 'ALTERNAR_ITEM': {
            const lista = r[acao.categoria];
            const nova = lista.includes(acao.id) ? lista.filter(id => id !== acao.id) : [...lista, acao.id];
            return comRascunho({ ...r, [acao.categoria]: nova });
        }

        case 'DEFINIR_DETALHE':
            return comRascunho({ ...r, detalhes: { ...r.detalhes, [acao.campo]: acao.valor } });

        case 'RESETAR_RASCUNHO':
            return comRascunho(rascunhoInicial());

        case 'ADICIONAR_FICHAS': {
            const ids = new Set(estado.fichas.map(f => f.id));
            return { ...estado, fichas: [...estado.fichas, ...acao.fichas.filter(f => !ids.has(f.id))] };
        }

        case 'ATUALIZAR_FICHA':
            return { ...estado, fichas: estado.fichas.map(f => (f.id === acao.id ? { ...f, ...acao.patch } : f)) };

        case 'REMOVER_FICHA':
            return { ...estado, fichas: estado.fichas.filter(f => f.id !== acao.id) };

        default:
            return estado;
    }
}

const FichaContext = createContext(null);

export function FichaProvider({ children }) {
    const { notificar } = useToast();
    const [estado, dispatch] = useReducer(reducer, { rascunho: rascunhoInicial(), fichas: [], hidratado: false });
    const estadoRef = useRef(estado);
    estadoRef.current = estado;

    /* Lê a sessão só no navegador (o HTML estático é gerado sem dados) */
    useEffect(() => {
        dispatch({
            tipo: 'HIDRATAR',
            dados: {
                rascunho: mesclarRascunho(lerSessao(CHAVE_RASCUNHO, null)),
                fichas: lerSessao(CHAVE_FICHAS, [])
            }
        });
    }, []);

    useEffect(() => {
        if (!estado.hidratado) return;
        try {
            sessionStorage.setItem(CHAVE_RASCUNHO, JSON.stringify(estado.rascunho));
            sessionStorage.setItem(CHAVE_FICHAS, JSON.stringify(estado.fichas));
        } catch {
            /* modo privado / cota cheia: segue só em memória */
        }
    }, [estado]);

    const { idioma } = useIdioma();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- os textos do resumo mudam com o idioma
    const resumo = useMemo(() => calcularResumo(estado.rascunho), [estado.rascunho, idioma]);

    /* ---------- Ações com validação de regra + aviso ---------- */
    const acoes = useMemo(() => {
        const atual = () => {
            const r = estadoRef.current.rascunho;
            return { r, res: calcularResumo(r) };
        };

        const podeGastar = (custo, res) => {
            if (custo <= 0) return true;
            if (res.paxDisponivel - custo < 0) {
                notificar(tr(`PAX insuficiente! Custo: ${custo} PAX • Disponível: ${Math.max(0, res.paxDisponivel)} PAX.`, `Not enough PAX! Cost: ${custo} PAX • Available: ${Math.max(0, res.paxDisponivel)} PAX.`), 'erro');
                return false;
            }
            return true;
        };

        return {
            marcarVisitado: modulo => dispatch({ tipo: 'MARCAR_VISITADO', modulo }),

            definirTier(tierId) {
                if (!DADOS_TIERS[tierId]?.disponivel) return;
                dispatch({ tipo: 'DEFINIR_TIER', tier: tierId });
            },

            selecionarPlaneta(planetaId) {
                const { res } = atual();
                dispatch({ tipo: 'SELECIONAR_PLANETA', planetaId, limite: res.tier.limiteAtributo });
            },

            definirArquetipo: arquetipoId => dispatch({ tipo: 'DEFINIR_ARQUETIPO', arquetipoId }),

            alternarHabilidade(habilidade) {
                const { r } = atual();
                const lista = r.origem.habilidadesArquetipo;
                if (!lista.includes(habilidade) && lista.length >= HABILIDADES_POR_ARQUETIPO) {
                    notificar(tr(`Você já escolheu ${HABILIDADES_POR_ARQUETIPO} habilidades. Desmarque uma para trocar.`, `You already picked ${HABILIDADES_POR_ARQUETIPO} abilities. Unselect one to swap.`), 'erro');
                    return;
                }
                dispatch({ tipo: 'ALTERNAR_HABILIDADE', habilidade });
            },

            ajustarAtributo(atributo, delta) {
                const { res } = atual();
                if (delta > 0) {
                    if (res.atributosComprados[atributo] >= res.tier.limiteAtributo) {
                        notificar(tr(`Limite do Tier ${res.tier.id}: nenhum atributo passa de +${res.tier.limiteAtributo} (sem contar bônus de Aptidões).`, `Tier ${res.tier.id} cap: no Attribute can go above +${res.tier.limiteAtributo} (not counting Aptitude bonuses).`), 'erro');
                        return;
                    }
                    if (!podeGastar(CUSTO_ATRIBUTO, res)) return;
                }
                dispatch({ tipo: 'AJUSTAR_ATRIBUTO', atributo, delta });
            },

            ajustarEnergia(delta) {
                const { res } = atual();
                if (delta > 0 && !podeGastar(CUSTO_ENERGIA, res)) return;
                dispatch({ tipo: 'AJUSTAR_ENERGIA', delta });
            },

            alternarAptidao(aptidao) {
                const { r, res } = atual();
                if (!r.origem.aptidoes.includes(aptidao.id) && !podeGastar(aptidao.custoPax, res)) return;
                dispatch({ tipo: 'ALTERNAR_APTIDAO', id: aptidao.id });
            },

            definirCaminho: id => dispatch({ tipo: 'DEFINIR_CAMINHO', id }),

            confirmarOrigem() {
                const { r } = atual();
                if (!r.origem.planetaId) {
                    notificar(tr('Selecione um sistema na galáxia antes de confirmar.', 'Select a system in the galaxy before confirming.'), 'erro');
                    return false;
                }
                dispatch({ tipo: 'CONFIRMAR_ORIGEM' });
                return true;
            },

            /** Conhecimentos, traços e equipamentos */
            alternarItem(categoria, id) {
                const { r, res } = atual();
                if (!r[categoria].includes(id)) {
                    const item = LISTAS[categoria].find(i => i.id === id);
                    if (categoria === 'tracos' && item && !tracoPermitido(item, r.origem.planetaId)) {
                        notificar(tr(`${item.nome} é só para Galvanianos ou outra espécie pequena.`, `${item.nome} is only for Galvans or another small species.`), 'erro');
                        return;
                    }
                    /* Calcula o custo real considerando os bônus gratuitos */
                    const simulado = { ...r, [categoria]: [...r[categoria], id] };
                    const custoReal = calcularResumo(simulado).paxGasto - res.paxGasto;
                    if (!item || !podeGastar(custoReal, res)) return;
                }
                dispatch({ tipo: 'ALTERNAR_ITEM', categoria, id });
            },

            definirDetalhe: (campo, valor) => dispatch({ tipo: 'DEFINIR_DETALHE', campo, valor }),

            /** Salva a ficha concluída e limpa o rascunho. Retorna a ficha ou null. */
            concluirFicha() {
                const { r, res } = atual();
                const bloqueantes = res.pendencias.filter(p => p.bloqueia);
                if (bloqueantes.length) {
                    notificar(bloqueantes[0].texto, 'erro');
                    return null;
                }
                const ficha = montarFichaFinal(r, res);
                dispatch({ tipo: 'ADICIONAR_FICHAS', fichas: [ficha] });
                dispatch({ tipo: 'RESETAR_RASCUNHO' });
                notificar(tr(`Ficha "${ficha.heroName}" salva na aba FICHAS!`, `"${ficha.heroName}" saved to the SHEETS tab!`), 'sucesso');
                return ficha;
            },

            resetarRascunho() {
                dispatch({ tipo: 'RESETAR_RASCUNHO' });
                notificar(tr('Rascunho apagado. Comece uma nova ficha!', 'Draft cleared. Start a new sheet!'), 'info');
            },

            carregarExemplos() {
                dispatch({ tipo: 'ADICIONAR_FICHAS', fichas: fichasProntas() });
                return 'pregen_skip';
            },

            atualizarFicha: (id, patch) => dispatch({ tipo: 'ATUALIZAR_FICHA', id, patch }),
            removerFicha: id => dispatch({ tipo: 'REMOVER_FICHA', id })
        };
    }, [notificar]);

    const valor = useMemo(
        () => ({ rascunho: estado.rascunho, fichas: estado.fichas, hidratado: estado.hidratado, resumo, ...acoes }),
        [estado, resumo, acoes]
    );

    return <FichaContext.Provider value={valor}>{children}</FichaContext.Provider>;
}

export function useFicha() {
    const ctx = useContext(FichaContext);
    if (!ctx) throw new Error('useFicha precisa estar dentro de <FichaProvider>.');
    return ctx;
}

