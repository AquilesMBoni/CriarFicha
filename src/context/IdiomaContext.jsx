'use client';

import { Fragment, createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { aplicarIdioma, idiomaSalvo } from '@/lib/idioma';

/**
 * Idioma escolhido (pt/en). O HTML estático sai em português; se o visitante
 * já escolheu inglês, a troca acontece logo depois de carregar, por trás da
 * tela de carregamento.
 */
const IdiomaContext = createContext({ idioma: 'pt', salvo: null, trocarIdioma: () => {} });

export function IdiomaProvider({ children }) {
    const [idioma, setIdioma] = useState('pt');
    const [salvo, setSalvo] = useState(null);

    useEffect(() => {
        const inicial = idiomaSalvo();
        setSalvo(inicial);
        if (inicial && inicial !== 'pt') {
            aplicarIdioma(inicial, { salvar: false });
            setIdioma(inicial);
        }
    }, []);

    const trocarIdioma = useCallback(novo => {
        aplicarIdioma(novo);
        setSalvo(novo);
        setIdioma(novo);
    }, []);

    const valor = useMemo(() => ({ idioma, salvo, trocarIdioma }), [idioma, salvo, trocarIdioma]);
    return <IdiomaContext.Provider value={valor}>{children}</IdiomaContext.Provider>;
}

export const useIdioma = () => useContext(IdiomaContext);

/* Título da aba em inglês (o metadata estático do Next sai em português) */
const TITULOS_EN = {
    '/': 'Ben 10 Beyond — Character Sheet Builder',
    '/criar-fichas': 'Create Sheet — Ben 10 Beyond',
    '/fichas': 'Sheets — Ben 10 Beyond',
    '/sobre': 'About — Ben 10 Beyond'
};
const TITULOS_PT = {
    '/': 'Ben 10 Beyond — Criador de Fichas',
    '/criar-fichas': 'Criar Ficha — Ben 10 Beyond',
    '/fichas': 'Fichas — Ben 10 Beyond',
    '/sobre': 'Sobre — Ben 10 Beyond'
};

function TituloDocumento({ idioma }) {
    const pathname = usePathname();
    useEffect(() => {
        const rota = (pathname || '/').replace(/\/+$/, '') || '/';
        const titulo = (idioma === 'en' ? TITULOS_EN : TITULOS_PT)[rota];
        if (!titulo) return;
        /* depois do Next aplicar o metadata da rota */
        const t = setTimeout(() => (document.title = titulo), 60);
        return () => clearTimeout(t);
    }, [pathname, idioma]);
    return null;
}

/** Remonta o conteúdo quando o idioma muda (textos, dados e efeitos desenhados de novo). */
export function ConteudoIdioma({ children }) {
    const { idioma } = useIdioma();
    return (
        <>
            <TituloDocumento idioma={idioma} />
            <Fragment key={idioma}>{children}</Fragment>
        </>
    );
}
