'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { aplicarTema, temaAtual } from '@/lib/tema';

/**
 * Estado visual compartilhado entre páginas:
 * - menuVisivel: o Criar Ficha esconde o Omnitrix quando um módulo abre
 * - introConcluida: a tela de carregamento terminou (o título do parallax só materializa depois)
 * - modoAlbedo: modo secreto (combinação no Omnitrix) — troca cores, aliens e o relógio
 */
const InterfaceContext = createContext(null);

export function InterfaceProvider({ children }) {
    const [menuVisivel, setMenuVisivel] = useState(true);
    const [introConcluida, setIntroConcluida] = useState(false);
    const [modoAlbedo, setModoAlbedoEstado] = useState(false);

    /* O script inline do layout já aplicou o tema salvo antes da pintura; aqui só sincroniza o React */
    useEffect(() => {
        setModoAlbedoEstado(temaAtual() === 'albedo');
    }, []);

    const setModoAlbedo = useCallback(ativo => {
        aplicarTema(ativo ? 'albedo' : 'normal');
        setModoAlbedoEstado(ativo);
    }, []);

    const valor = useMemo(
        () => ({ menuVisivel, setMenuVisivel, introConcluida, setIntroConcluida, modoAlbedo, setModoAlbedo }),
        [menuVisivel, introConcluida, modoAlbedo, setModoAlbedo]
    );

    return <InterfaceContext.Provider value={valor}>{children}</InterfaceContext.Provider>;
}

export const useInterface = () => useContext(InterfaceContext);
