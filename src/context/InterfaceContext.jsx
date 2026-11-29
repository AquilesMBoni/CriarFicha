'use client';

import { createContext, useContext, useMemo, useState } from 'react';

/**
 * Estado visual compartilhado entre páginas:
 * - menuVisivel: o Criar Ficha esconde o Omnitrix quando um módulo abre
 * - introConcluida: a tela de carregamento terminou (o título do parallax só materializa depois)
 */
const InterfaceContext = createContext(null);

export function InterfaceProvider({ children }) {
    const [menuVisivel, setMenuVisivel] = useState(true);
    const [introConcluida, setIntroConcluida] = useState(false);

    const valor = useMemo(
        () => ({ menuVisivel, setMenuVisivel, introConcluida, setIntroConcluida }),
        [menuVisivel, introConcluida]
    );

    return <InterfaceContext.Provider value={valor}>{children}</InterfaceContext.Provider>;
}

export const useInterface = () => useContext(InterfaceContext);
