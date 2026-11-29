'use client';

import { useEffect } from 'react';

/** Executa `aoVer` uma única vez quando o elemento entra na tela. */
export function useRevelarAoRolar(ref, aoVer, threshold = 0.28) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        let limpar = null;
        const obs = new IntersectionObserver(
            entradas => {
                if (entradas.some(e => e.isIntersecting)) {
                    limpar = aoVer() || null;
                    obs.disconnect();
                }
            },
            { threshold }
        );
        obs.observe(el);
        return () => {
            obs.disconnect();
            limpar?.();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
}
