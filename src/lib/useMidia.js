'use client';

import { useEffect, useState } from 'react';
import { CONSULTA_CELULAR } from '@/lib/desempenho';

/**
 * true enquanto a media query casar (atualiza ao girar a tela / redimensionar).
 * Devolve null no primeiro render (servidor), antes de saber o tamanho da tela.
 */
export function useMidia(consulta) {
    const [casa, setCasa] = useState(null);

    useEffect(() => {
        const m = window.matchMedia(consulta);
        const atualizar = () => setCasa(m.matches);
        atualizar();
        m.addEventListener('change', atualizar);
        return () => m.removeEventListener('change', atualizar);
    }, [consulta]);

    return casa;
}

/** Layout de celular (mesmo ponto de quebra de 55-celular.css). */
export const useCelular = () => useMidia(CONSULTA_CELULAR);
