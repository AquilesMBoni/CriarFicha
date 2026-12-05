'use client';

import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/* Tooltip compartilhado do dossiê (habilidades de arquétipo e aptidões). */
const TooltipContext = createContext({ mostrar() {}, ocultar() {} });

export function TooltipProvider({ children }) {
    const [dados, setDados] = useState(null);
    const ref = useRef(null);

    /* Em telas de toque o tooltip não aparece: o texto fica dentro dos próprios cards
       (prévia do arquétipo, "ver habilidades" das aptidões). No toque ele piscava e sumia. */
    const mostrar = useCallback((conteudo, alvo) => {
        if (window.matchMedia('(hover: none)').matches) return;
        setDados({ ...conteudo, alvo });
    }, []);
    const ocultar = useCallback(() => setDados(null), []);

    /* Posiciona acima do alvo (ou abaixo, se faltar espaço) */
    useLayoutEffect(() => {
        const tip = ref.current;
        if (!dados || !tip) return;
        const ra = dados.alvo.getBoundingClientRect();
        const rt = tip.getBoundingClientRect();
        const m = 12;
        const left = Math.max(m, Math.min(window.innerWidth - rt.width - m, ra.left + (ra.width - rt.width) / 2));
        let top = ra.top - rt.height - 10;
        if (top < m) top = ra.bottom + 10;
        tip.style.left = `${Math.round(left)}px`;
        tip.style.top = `${Math.round(Math.max(m, Math.min(window.innerHeight - rt.height - m, top)))}px`;
    }, [dados]);

    return (
        <TooltipContext.Provider value={{ mostrar, ocultar }}>
            {children}
            {typeof document !== 'undefined' &&
                createPortal(
                    <div id="arq-habilidade-tooltip" ref={ref} role="tooltip" aria-hidden={!dados} className={dados ? 'visivel' : ''}>
                        {dados && (
                            <>
                                <span className="arq-tt-titulo">{dados.titulo}</span>
                                <span className="arq-tt-meta">{dados.meta}</span>
                                {Array.isArray(dados.linhas) ? (
                                    <ul className="arq-tt-lista">
                                        {dados.linhas.map(l => (
                                            <li key={l}>{l}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="arq-tt-desc">{dados.descricao}</p>
                                )}
                            </>
                        )}
                    </div>,
                    document.body
                )}
        </TooltipContext.Provider>
    );
}

export const useTooltip = () => useContext(TooltipContext);
